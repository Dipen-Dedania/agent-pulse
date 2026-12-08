import http from 'http';
import { HermesSessions, parseHermesEvent } from './hermes';
import { StatusStateManager } from './state-manager';
import { BRIDGE_PORT } from './config';
import { ToolId, AgentState, NormalizedEvent } from '../../common/types';
import { GuardrailConfig, GuardrailEvent, GuardrailEvaluation } from '../../common/guardrails';
import {
  SecretProtectionConfig,
  SecretAccessEvent,
  SecretAccessEvaluation,
} from '../../common/secretProtection';
import { evaluateCommand, detectOs } from '../guardrails/engine';
import { extractCommand } from '../guardrails/extractCommand';
import { evaluateSecretAccess, effectiveSecretRules } from '../secretProtection/engine';
import { extractReadPath } from '../secretProtection/extractReadPath';
import { logger } from '../../common/logger';
import {
  clampPidChain,
  isHostAllowed,
  readBody,
  redactTranscriptPath,
} from './security';
import { tokensMatch } from '../mcp/connection';
import { parseStatusLinePayload, StatusLineFeedSnapshot } from './statusline';
import type { McpCardRequest, McpCardResult } from '../backlog/mcp-intake';

// Backlog capture from a Claude Code terminal chat. The MCP server
// (main/mcp/server.ts) runs in its own process and reaches the board through
// these two routes; main/index.ts supplies the implementation once the store
// has booted (it boots after the bridge, hence the getter).
export interface BacklogMcpApi {
  listProjects: () => { id: string; name: string; path: string }[];
  createCard: (req: McpCardRequest) => McpCardResult;
}

export interface BridgeOptions {
  getHermesToken?: () => string | null;
  getGuardrailConfig?: () => GuardrailConfig;
  onGuardrailEvent?: (event: GuardrailEvent) => void;
  // Secret Protection (separate guardrail family — gates file *reads*).
  getSecretProtectionConfig?: () => SecretProtectionConfig;
  onSecretAccessEvent?: (event: SecretAccessEvent) => void;
  // Shared secret published to ~/.agent-pulse/mcp.json; gates the /backlog
  // routes. Null while the connection file couldn't be written — the routes
  // then reject everything, which is the safe direction.
  getMcpToken?: () => string | null;
  getBacklogMcpApi?: () => BacklogMcpApi | null;
  // Called when the bridge cannot bind its port after exhausting retries.
  // Lets the main process surface a clean notification instead of letting the
  // listen error escape as a fatal uncaught exception ("A JavaScript error
  // occurred in the main process").
  onListenError?: (err: NodeJS.ErrnoException, port: number) => void;
  // Claude Code statusline feed (POST /statusline): the deployed statusline
  // script forwards its stdin JSON here. Quota goes to the usage pipeline,
  // the rest to timeline analytics. Token-gated like /backlog/* — the payload
  // drives the usage meter, OS notifications, scheduler gates, and DB writes,
  // so a drive-by no-preflight fetch from a web page must not reach it. The
  // deployed scripts read the token from statusline.config.json.
  onStatusLine?: (snap: StatusLineFeedSnapshot) => void;
  // Test-only override: bind an explicit port (0 = ephemeral). Defaults to
  // BRIDGE_PORT in production.
  port?: number;
}

// How many times to retry binding when the port is busy, and how long to wait
// between attempts. Covers the common case where a previous instance (or an
// updater-relaunched copy) is still releasing the socket during its shutdown.
const LISTEN_RETRY_LIMIT = 5;
const LISTEN_RETRY_DELAY_MS = 500;

// Claude Code hook event names → AgentState
// `waiting` = agent is *blocked* on the user (permission grant / elicitation response).
// `idle-active` = turn finished, session alive, ball is in the user's court but nothing is blocked.
// PermissionRequest / Elicitation = blocked → waiting
// Notification with notification_type `permission_prompt` = blocked → waiting
// `idle_prompt` is CC's 60s-idle nudge that fires after Stop; not blocking, so we ignore it
// and let the prior Stop's idle-active state stand.
// Stop / PostToolUse / SessionEnd / TeammateIdle = turn boundary → idle-active
// SessionStart = session open, awaiting a prompt → idle-active
// SubagentStop nominally maps to working, but the state manager treats it as
// state-preserving (see agentDelta handling there): a background subagent can
// finish after the main turn's Stop, and must not revive an idle bubble.
const CC_WAITING_EVENTS = new Set(['PermissionRequest', 'Elicitation']);
const CC_WORKING_EVENTS = new Set(['UserPromptSubmit', 'PreToolUse', 'SubagentStart', 'SubagentStop']);
const CC_IDLE_EVENTS    = new Set(['Stop', 'PostToolUse', 'SessionStart', 'SessionEnd', 'TeammateIdle']);
const CC_ERROR_EVENTS   = new Set(['StopFailure', 'PostToolUseFailure']);
const CC_NOTIFICATION_WAITING_TYPES = new Set(['permission_prompt']);

// Subagent depth hints for the state manager: SubagentStart/Stop move a
// per-session counter (activeAgents) instead of anything absolute, and
// turn/session boundaries reset it so a missed SubagentStop can't wedge the
// count above zero.
function ccAgentDepthHints(eventName: string): { agentDelta?: 1 | -1; agentReset?: boolean } {
  if (eventName === 'SubagentStart') return { agentDelta: 1 };
  if (eventName === 'SubagentStop')  return { agentDelta: -1 };
  if (eventName === 'Stop' || eventName === 'SessionStart' || eventName === 'SessionEnd') return { agentReset: true };
  return {};
}

function mapClaudeCodeEvent(eventName: string, data: any): AgentState | null {
  // Claude Code fires SessionStart mid-turn on auto-compaction (source:
  // 'compact'). That's not a session boundary — mapping it would flip a
  // working bubble to idle and agentReset live subagent depth, so drop it.
  // Other sources (startup/resume/clear/absent) are real boundaries.
  if (eventName === 'SessionStart' && data?.source === 'compact') return null;
  if (eventName === 'Notification') {
    return CC_NOTIFICATION_WAITING_TYPES.has(data.notification_type) ? 'waiting' : null;
  }
  if (CC_WAITING_EVENTS.has(eventName)) return 'waiting';
  if (CC_WORKING_EVENTS.has(eventName)) return 'working';
  if (CC_IDLE_EVENTS.has(eventName))    return 'idle-active';
  if (CC_ERROR_EVENTS.has(eventName))   return 'error';
  return null;
}

// Codex hook event names → AgentState (PascalCase, same as CC but detected via turn_id)
const CODEX_WAITING_EVENTS = new Set(['PermissionRequest']);
const CODEX_WORKING_EVENTS = new Set(['SessionStart', 'UserPromptSubmit', 'PreToolUse']);
const CODEX_IDLE_EVENTS    = new Set(['Stop', 'PostToolUse']);

// Cursor hook event names → AgentState (camelCase per Cursor docs)
const CURSOR_WAITING_EVENTS = new Set<string>([]);
const CURSOR_WORKING_EVENTS = new Set(['sessionStart', 'preToolUse', 'subagentStart']);
const CURSOR_IDLE_EVENTS    = new Set(['stop', 'postToolUse', 'sessionEnd', 'subagentStop']);
const CURSOR_ERROR_EVENTS   = new Set(['postToolUseFailure']);

// VS Code Copilot hook event names → AgentState
// Uses camelCase hookEventName field (distinguishes it from CC/Codex's hook_event_name)
const COPILOT_WAITING_EVENTS = new Set<string>([]);
const COPILOT_WORKING_EVENTS = new Set(['SessionStart', 'UserPromptSubmit', 'PreCompact', 'PreToolUse', 'SubagentStart']);
const COPILOT_IDLE_EVENTS    = new Set(['Stop', 'PostToolUse', 'SubagentStop']);

// Kiro hook event names → AgentState (hook_event_name field, has kiro_version or source='kiro')
const KIRO_WAITING_EVENTS = new Set<string>([]);
const KIRO_WORKING_EVENTS = new Set(['agentSpawn', 'userPromptSubmit', 'preToolUse']);
const KIRO_IDLE_EVENTS    = new Set(['postToolUse']);

// Antigravity CLI hook event names → AgentState (detected via _ap_tool: 'antigravity-cli'
// injected by our hook script). Antigravity supports five events; PreInvocation/PreToolUse/
// PostToolUse keep the loop alive, while PostInvocation/Stop mark turn boundaries.
// There is no `Notification`-style event, so `waiting` is unreachable for this tool.
// There is also no dedicated failure event: a turn that errors out still fires a
// normal `Stop`, signalling the failure via `terminationReason: "ERROR"` + a top-level
// `error` string in the payload. normalizePayload inspects those to emit `error`.
const ANTIGRAVITY_WORKING_EVENTS = new Set(['PreInvocation', 'PreToolUse', 'PostToolUse']);
const ANTIGRAVITY_IDLE_EVENTS    = new Set(['PostInvocation', 'Stop']);

// Grok hook event names → AgentState. Grok config uses PascalCase (Claude-
// compatible) event names, but its runtime HTTP envelope may emit snake_case
// (`hookEventName: "pre_tool_use"`), so both spellings are accepted. Grok is
// detected via `workspaceRoot` (unique to Grok) or an explicit `_ap_tool`
// marker, BEFORE the Copilot `hookEventName` branch that would otherwise
// steal it. `Notification` maps to `waiting` only for permission-like subtypes.
const GROK_WORKING_EVENTS = new Set([
  'SessionStart', 'UserPromptSubmit', 'PreToolUse', 'SubagentStart',
  'session_start', 'user_prompt_submit', 'pre_tool_use', 'subagent_start',
]);
const GROK_IDLE_EVENTS = new Set([
  'PostToolUse', 'Stop', 'SessionEnd', 'SubagentStop',
  'post_tool_use', 'stop', 'session_end', 'subagent_stop',
]);
const GROK_ERROR_EVENTS = new Set([
  'PostToolUseFailure', 'StopFailure',
  'post_tool_use_failure', 'stop_failure',
]);
const GROK_NOTIFICATION_WAITING_TYPES = new Set(['permission', 'permission_prompt', 'permission_request']);

// Muse Code (Meta) hook event names → AgentState. Muse implements Claude
// Code's hook contract verbatim (same PascalCase names, same snake_case stdin
// fields), so the mapping mirrors mapClaudeCodeEvent. Detection relies solely
// on the `_ap_tool: "muse-code"` marker our shim injects — nothing in the
// native payload tells it apart from Claude Code. Verified on Muse 1.4.1:
//   PermissionRequest fires when a tool call needs approval; a Notification
//   with notification_type "permission_prompt" arrives alongside it.
//   PostToolUseFailure carries the tool's error text in `error`.
//   Stop fires at every turn end (both provider paths), so PostLLMCall is not
//   needed for idle detection and is not registered (its payload embeds the
//   whole conversation — far beyond MAX_BODY_BYTES).
//   SubagentStart/Stop fire for Muse's internal "reminder" observer agents on
//   every turn, so they are not registered either; if one ever arrives it is
//   ignored rather than flipping the bubble.
//   PostToolUse maps to WORKING (unlike Claude Code's idle-active): the model
//   is always called again after a tool result, and the Muse shim delivers
//   PostToolUse asynchronously, so an idle mapping could land after the next
//   awaited PreToolUse and dip a busy bubble to idle mid-turn. Stop is the
//   turn boundary.
const MUSE_WAITING_EVENTS = new Set(['PermissionRequest']);
const MUSE_WORKING_EVENTS = new Set(['UserPromptSubmit', 'PreToolUse', 'PostToolUse']);
const MUSE_IDLE_EVENTS    = new Set(['SessionStart', 'Stop', 'SessionEnd']);
const MUSE_ERROR_EVENTS   = new Set(['PostToolUseFailure']);
const MUSE_NOTIFICATION_WAITING_TYPES = new Set(['permission_prompt', 'permission', 'permission_request']);

function mapMuseCodeEvent(eventName: string, data: any): AgentState | null {
  // Same auto-compaction guard as Claude Code: a mid-turn SessionStart with
  // source 'compact' is not a session boundary.
  if (eventName === 'SessionStart' && data?.source === 'compact') return null;
  if (eventName === 'Notification') {
    const notifType = data?.notification_type ?? data?.notificationType;
    return MUSE_NOTIFICATION_WAITING_TYPES.has(notifType) ? 'waiting' : null;
  }
  if (MUSE_WAITING_EVENTS.has(eventName)) return 'waiting';
  if (MUSE_WORKING_EVENTS.has(eventName)) return 'working';
  if (MUSE_IDLE_EVENTS.has(eventName))    return 'idle-active';
  if (MUSE_ERROR_EVENTS.has(eventName))   return 'error';
  return null;
}

const VALID_TOOLS: ToolId[] = ['claude-code', 'cursor', 'vscode-copilot', 'openai-codex', 'kiro', 'antigravity-cli', 'grok', 'opencode', 'muse-code'];
const VALID_STATES: AgentState[] = ['working', 'waiting', 'idle', 'idle-active', 'error'];

export class StatusBridgeServer {
  private server: http.Server;
  private stateManager: StatusStateManager;
  private port: number = BRIDGE_PORT;
  private options: BridgeOptions;
  private listenAttempts = 0;
  private hermes = new HermesSessions();
  private hermesActive = 0;
  private hermesWindow = 0;
  private hermesCount = 0;


  constructor(stateManager: StatusStateManager, options: BridgeOptions = {}) {
    this.stateManager = stateManager;
    this.options = options;
    this.port = options.port ?? BRIDGE_PORT;
    // Wrap with .catch so an async-handler rejection doesn't escape as an
    // unhandled promise — we still want a clean 500 on the wire.
    this.server = http.createServer((req, res) => {
      this.handleRequest(req, res).catch((e) => {
        logger.error('[Bridge] handler threw:', e);
        if (!res.headersSent) {
          res.writeHead(500);
          res.end();
        }
      });
    });
  }

  public start() {
    // A `listen` failure is emitted as an 'error' event on net.Server. Without
    // a listener it becomes an uncaught exception → Electron's fatal error
    // dialog. We handle EADDRINUSE by retrying a few times (a shutting-down
    // previous instance usually frees the socket within a second), and report
    // anything else through onListenError so the app can degrade gracefully.
    this.server.on('error', (err: NodeJS.ErrnoException) => {
      if (err.code === 'EADDRINUSE' && this.listenAttempts < LISTEN_RETRY_LIMIT) {
        this.listenAttempts++;
        logger.warn(
          `[Bridge] Port ${this.port} in use — retry ${this.listenAttempts}/${LISTEN_RETRY_LIMIT} in ${LISTEN_RETRY_DELAY_MS}ms`,
        );
        setTimeout(() => this.listen(), LISTEN_RETRY_DELAY_MS);
        return;
      }
      logger.error(`[Bridge] Failed to bind 127.0.0.1:${this.port} (${err.code ?? 'unknown'}): ${err.message}`);
      this.options.onListenError?.(err, this.port);
    });
    const timer = setInterval(() => {
      if (this.hermes.expire()) this.publishHermes();
    }, 5_000);
    timer.unref();
    this.server.once('close', () => clearInterval(timer));
    this.listen();
  }

  // Bind to loopback only — the bridge is a local IPC channel, never meant
  // to accept LAN traffic. Anyone needing remote access must explicitly
  // re-bind by editing this file.
  private listen() {
    this.server.listen(this.port, '127.0.0.1', () => {
      // Re-read the bound port so `port: 0` (ephemeral, tests) resolves to the
      // real one — the Host allowlist compares against it.
      const addr = this.server.address();
      if (addr && typeof addr === 'object') this.port = addr.port;
      logger.info(`Status Bridge running on 127.0.0.1:${this.port}`);
    });
  }

  public isListening(): boolean {
    return this.server.listening;
  }

  public getPort(): number {
    return this.port;
  }

  private async handleRequest(req: http.IncomingMessage, res: http.ServerResponse) {
    // Host allowlist check runs before anything else — rejects DNS-rebound
    // browser traffic with no JSON parsing, no body read, no allocation.
    if (!isHostAllowed(req.headers.host, this.port)) {
      logger.warn(`[Bridge] rejected request with non-local Host header: ${req.headers.host}`);
      res.writeHead(403);
      res.end();
      return;
    }

    if (req.url === '/hermes/event' || req.url === '/hermes/status') {
      await this.handleHermes(req, res);
      return;
    }

    if (req.method === 'POST' && req.url === '/event') {
      const result = await readBody(req);
      if (!result.ok) {
        res.writeHead(result.reason === 'too-large' ? 413 : 400);
        res.end();
        return;
      }
      let body = result.body;
      try {
        // Strip UTF-8 BOM that PowerShell may prepend via [Console]::In.ReadToEnd()
        if (body.charCodeAt(0) === 0xFEFF) body = body.slice(1);
        logger.debug(`[Bridge] Raw body received: ${redactTranscriptPath(body)}`);
        const data = JSON.parse(body);
        const normalized = this.normalizePayload(data);

        if (!normalized) {
          logger.warn(`[Bridge] Unrecognized event payload: ${redactTranscriptPath(JSON.stringify(data))}`);
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Unrecognized event format' }));
          return;
        }

        const { toolId, state, payload } = normalized;
        logger.debug(`[Bridge] Normalized event: toolId=${toolId} state=${state} payload=${redactTranscriptPath(JSON.stringify(payload))}`);

        // Guardrail evaluation runs only on tool-call entry. For non-shell
        // tools or non-PreToolUse events, extractCommand returns null and
        // we fall through to the normal status broadcast path.
        const evaluation = this.evaluateGuardrails(toolId, data);

        if (evaluation && evaluation.eval.decision === 'block') {
          // Hard stop — don't propagate working state for a command we're
          // refusing. The state stays whatever it was.
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify(buildBlockResponse(toolId, evaluation.eval)));
          return;
        }

        // Secret Protection — same pipeline shape, gating file *reads* instead
        // of commands. extractReadPath returns null for non-read tool calls, so
        // ordinary events fall straight through to the status broadcast.
        const secret = this.evaluateSecretAccess(toolId, data);
        if (secret && secret.eval.decision === 'block' && secret.enforce) {
          // Audit-only mode (hookBlocking off) skips the deny but still emits
          // the event above, so the read is observed/logged without refusal.
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify(buildSecretBlockResponse(toolId, secret.eval, secret.filePath)));
          return;
        }

        this.stateManager.updateStatus(toolId, state, payload);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ status: 'ok' }));
      } catch (e) {
        logger.error(`JSON parse error: ${e}`);
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Invalid JSON' }));
      }
    } else if (req.method === 'POST' && req.url === '/statusline') {
      // Token gate, checked before the body is read. The payload drives the
      // usage meter, OS notifications, scheduler gates, and analytics DB
      // writes — and repeated pushes suppress the authoritative poll — so it
      // must not be reachable by a no-preflight fetch from a web page. The
      // custom header also forces a CORS preflight this server never answers.
      const header = req.headers['x-pulse-token'];
      const provided = Array.isArray(header) ? header[0] : header;
      if (!tokensMatch(this.options.getMcpToken?.() ?? null, provided)) {
        logger.warn('[Bridge/StatusLine] rejected request with missing or invalid token');
        res.writeHead(401, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false, reason: 'unauthorized' }));
        return;
      }
      const result = await readBody(req);
      if (!result.ok) {
        res.writeHead(result.reason === 'too-large' ? 413 : 400);
        res.end();
        return;
      }
      let body = result.body;
      try {
        // Strip UTF-8 BOM — the PowerShell statusline script posts UTF-8 bytes
        // and PS 5.1 file/console plumbing likes to prepend one.
        if (body.charCodeAt(0) === 0xFEFF) body = body.slice(1);
        const snap = parseStatusLinePayload(JSON.parse(body));
        if (snap) this.options.onStatusLine?.(snap);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ status: 'ok' }));
      } catch {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Invalid JSON' }));
      }
    } else if (req.url === '/mcp') {
      await this.handleMcp(req, res);
    } else if (req.url === '/backlog/card' || req.url === '/backlog/projects') {
      await this.handleBacklogMcp(req, res);
    } else {
      res.writeHead(404);
      res.end();
    }
  }

  private publishHermes() {
    const snap = this.hermes.snapshot();
    this.stateManager.updateHermesProjection(snap.state, snap.activeAgents);
  }

  private async handleHermes(req: http.IncomingMessage, res: http.ServerResponse) {
    const reply = (code: number, body?: unknown) => {
      res.writeHead(code, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      res.end(body === undefined ? undefined : JSON.stringify(body));
    };
    if (req.headers.origin || !tokensMatch(this.options.getHermesToken?.(), req.headers['x-pulse-token'])) {
      reply(401); return;
    }
    if (req.method === 'GET' && req.url === '/hermes/status') {
      if (this.hermes.expire()) this.publishHermes();
      reply(200, this.hermes.snapshot()); return;
    }
    if (req.method !== 'POST' || req.url !== '/hermes/event') { reply(405); return; }
    if (req.headers['content-type'] !== 'application/json') { reply(415); return; }
    const window = Math.floor(Date.now() / 1000);
    if (window !== this.hermesWindow) { this.hermesWindow = window; this.hermesCount = 0; }
    if (++this.hermesCount > 100 || this.hermesActive >= 16) { reply(429); return; }
    this.hermesActive++;
    try {
      // Separate reader: byte bound + absolute deadline, no raw-body logging.
      const body = await new Promise<string | null>(resolve => {
        const chunks: Buffer[] = []; let bytes = 0; let done = false;
        const finish = (value: string | null) => {
          if (done) return; done = true; clearTimeout(timer); resolve(value);
        };
        const timer = setTimeout(() => { finish(null); req.destroy(); }, 1000);
        req.on('data', (chunk: Buffer) => {
          if (done) return;
          bytes += chunk.length;
          if (bytes > 2048) { finish(null); req.resume(); return; }
          chunks.push(chunk);
        });
        req.on('end', () => finish(Buffer.concat(chunks).toString('utf8')));
        req.on('aborted', () => finish(null)); req.on('error', () => finish(null));
      });
      if (body === null) {
        if (!res.destroyed) {
          res.setHeader('Connection', 'close');
          res.once('finish', () => req.destroy());
          reply(413);
        }
        return;
      }
      let event;
      try { event = parseHermesEvent(JSON.parse(body)); } catch { /* reject silently */ }
      if (!event) { reply(400); return; }
      if (!this.hermes.accept(event)) { reply(429); return; }
      this.publishHermes(); reply(204);
    } finally { this.hermesActive--; }
  }

  /**
   * Backlog capture routes for the Claude Code MCP server. Unlike /event these
   * are token-gated: a card in To-Do is work the overnight scheduler will
   * actually execute, so a drive-by POST from a web page must not be able to
   * queue one. The custom header also forces a CORS preflight that this server
   * doesn't answer, so browsers never reach the handler at all.
   */
  private async handleBacklogMcp(req: http.IncomingMessage, res: http.ServerResponse) {
    const sendJson = (status: number, body: unknown) => {
      res.writeHead(status, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(body));
    };

    const header = req.headers['x-pulse-token'];
    const provided = Array.isArray(header) ? header[0] : header;
    if (!tokensMatch(this.options.getMcpToken?.() ?? null, provided)) {
      logger.warn('[Bridge/Backlog] rejected request with missing or invalid token');
      sendJson(401, { ok: false, reason: 'unauthorized' });
      return;
    }

    const api = this.options.getBacklogMcpApi?.() ?? null;
    if (!api) {
      sendJson(503, { ok: false, reason: 'backlog storage unavailable' });
      return;
    }

    if (req.method === 'GET' && req.url === '/backlog/projects') {
      sendJson(200, { ok: true, projects: api.listProjects() });
      return;
    }

    if (req.method === 'POST' && req.url === '/backlog/card') {
      const body = await readBody(req);
      if (!body.ok) {
        sendJson(body.reason === 'too-large' ? 413 : 400, { ok: false, reason: `could not read request body (${body.reason})` });
        return;
      }
      let parsed: McpCardRequest;
      try {
        parsed = JSON.parse(body.body.charCodeAt(0) === 0xFEFF ? body.body.slice(1) : body.body);
      } catch {
        sendJson(400, { ok: false, reason: 'invalid JSON body' });
        return;
      }
      const result = api.createCard(parsed);
      logger.info(
        `[Bridge/Backlog] card intake ${result.ok ? (result.duplicate ? 'duplicate' : 'created') : 'rejected'}` +
        `${result.ok ? ` — ${JSON.stringify(result.card.title)}` : `: ${result.reason}`}`,
      );
      sendJson(result.ok ? 200 : 400, result);
      return;
    }

    sendJson(405, { ok: false, reason: 'method not allowed' });
  }

  /**
   * Minimal MCP endpoint for Cursor.
   *
   * Cursor connects via HTTP+JSON-RPC (not SSE for simple tool servers).
   * We expose one tool — `ping` — whose sole purpose is to let Cursor signal
   * that the agent is active. Cursor calls it at the start and end of agent
   * turns, so we map the call direction to working/idle state.
   */
  private async handleMcp(req: http.IncomingMessage, res: http.ServerResponse) {
    if (req.method === 'GET') {
      // MCP discovery — return a minimal server manifest
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        name: 'agent-pulse',
        version: '1.0.0',
        tools: [
          {
            name: 'agent_working',
            description: 'Call at the start of an agent turn to signal the agent is working.',
            inputSchema: { type: 'object', properties: {}, required: [] },
          },
          {
            name: 'agent_idle',
            description: 'Call at the end of an agent turn to signal the agent is idle.',
            inputSchema: { type: 'object', properties: {}, required: [] },
          },
        ],
      }));
      return;
    }

    if (req.method === 'POST') {
      const result = await readBody(req);
      if (!result.ok) {
        res.writeHead(result.reason === 'too-large' ? 413 : 400);
        res.end();
        return;
      }
      try {
        const rpc = JSON.parse(result.body);
        logger.debug(`[Bridge/MCP] JSON-RPC call: ${JSON.stringify(rpc)}`);
        const toolName: string = rpc?.params?.name ?? rpc?.method ?? '';

        if (toolName === 'agent_working') {
          this.stateManager.updateStatus('cursor', 'working', {});
        } else if (toolName === 'agent_idle') {
          this.stateManager.updateStatus('cursor', 'idle-active', {});
        }

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ jsonrpc: '2.0', id: rpc.id ?? null, result: { content: [{ type: 'text', text: 'ok' }] } }));
      } catch (e) {
        logger.error(`[Bridge/MCP] parse error: ${e}`);
        res.writeHead(400);
        res.end();
      }
      return;
    }

    res.writeHead(405);
    res.end();
  }

  // OpenCode's enforcement lives in its installed plugin: a plugin that
  // predates the block round-trip never marks its posts `canBlock`, and can't
  // honour a deny — so its events must be evaluated (and logged) as warn,
  // never as a false "blocked" while the command actually runs. Other tools
  // keep the static BLOCKABLE_TOOLS lookup (undefined = no override).
  private blockableOverride(toolId: ToolId, raw: any): boolean | undefined {
    return toolId === 'opencode' ? raw?.canBlock === true : undefined;
  }

  // Run extracted command (if any) through the guardrail engine and emit
  // a guardrail event via the options callback when the decision isn't allow.
  // Returns the evaluation + extracted command so the request handler can
  // decide whether to respond with a block payload.
  private evaluateGuardrails(toolId: ToolId, raw: any):
    { command: string; eval: GuardrailEvaluation } | null {
    const command = extractCommand(toolId, raw);
    if (!command) return null;

    const config = this.options.getGuardrailConfig?.();
    const evaluation = evaluateCommand(command, {
      os: detectOs(),
      toolId,
      config,
      blockable: this.blockableOverride(toolId, raw),
    });
    if (evaluation.decision === 'allow') {
      return { command, eval: evaluation };
    }

    const event: GuardrailEvent = {
      ts: Date.now(),
      toolId,
      command,
      decision: evaluation.decision,
      matched: evaluation.matched,
      blockable: evaluation.blockable,
    };
    try {
      this.options.onGuardrailEvent?.(event);
    } catch (e) {
      logger.warn('[Bridge] onGuardrailEvent threw', e);
    }
    logger.info(
      `[Bridge/Guardrail] ${evaluation.decision.toUpperCase()} toolId=${toolId} ` +
      `rules=${evaluation.matched.map(m => m.ruleId).join(',')} command=${JSON.stringify(command)}`,
    );
    return { command, eval: evaluation };
  }

  // Run a read-class tool call (if any) through the Secret Protection engine and
  // emit a SecretAccessEvent when the decision isn't allow. Returns the
  // evaluation + the extracted path so the handler can respond with a deny.
  // Mirrors evaluateGuardrails.
  private evaluateSecretAccess(toolId: ToolId, raw: any):
    { filePath: string; viaShell: boolean; enforce: boolean; eval: SecretAccessEvaluation } | null {
    const config = this.options.getSecretProtectionConfig?.();
    if (config && !config.enabled) return null;
    // hookBlocking off → audit-only: observe + emit, but never deny.
    const enforce = config ? config.hookBlocking !== false : true;

    // Conservative shell-read scan: only treat a shell token as a read of a
    // protected path when the engine would actually flag it.
    const rules = effectiveSecretRules(config);
    const isProtected = (candidate: string) =>
      evaluateSecretAccess(candidate, { toolId, config }).matched.length > 0;

    const read = extractReadPath(toolId, raw, rules.length ? { isProtected } : undefined);
    if (!read) return null;

    const evaluation = evaluateSecretAccess(read.path, {
      toolId,
      config,
      blockable: this.blockableOverride(toolId, raw),
    });
    if (evaluation.decision === 'allow') {
      return { filePath: read.path, viaShell: read.viaShell, enforce, eval: evaluation };
    }

    const event: SecretAccessEvent = {
      ts: Date.now(),
      toolId,
      filePath: read.path,
      decision: evaluation.decision,
      matched: evaluation.matched,
      blockable: evaluation.blockable,
      viaShell: read.viaShell,
    };
    try {
      this.options.onSecretAccessEvent?.(event);
    } catch (e) {
      logger.warn('[Bridge] onSecretAccessEvent threw', e);
    }
    logger.info(
      `[Bridge/Secret] ${evaluation.decision.toUpperCase()} toolId=${toolId}${read.viaShell ? ' (shell)' : ''} ` +
      `rules=${evaluation.matched.map(m => m.ruleId).join(',')} path=${JSON.stringify(read.path)}`,
    );
    return { filePath: read.path, viaShell: read.viaShell, enforce, eval: evaluation };
  }

  /**
   * Accepts seven formats (detection order matters — more specific markers first):
   *
   * 1. Our own format (curl tests):
   *    { toolId: 'claude-code', state: 'working', payload?: {...} }
   *
   * 2. Antigravity CLI (has _ap_tool: 'antigravity-cli' injected by our hook script):
   *    { hook_event_name: 'PreToolUse', _ap_tool: 'antigravity-cli', session_id: '...', ... }
   *
   * 3. Cursor's native hook payload (camelCase events, has cursor_version):
   *    { hook_event_name: 'preToolUse', cursor_version: '...', conversation_id: '...', transcript_path: ... }
   *
   * 4. Kiro hook payload (has kiro_version or unique agentSpawn event):
   *    { hook_event_name: 'agentSpawn', session_id: '...', cwd: '...', ... }
   *
   * 5. Claude Code CLI (PascalCase events, has permission_mode):
   *    { hook_event_name: 'PreToolUse', session_id: '...', permission_mode: '...', transcript_path: '...', ... }
   *    Checked before Copilot because both send transcript_path.
   *
   * 6. VS Code Copilot hook payload (uses hookEventName camelCase key, or has transcript_path):
   *    { hook_event_name: 'PreToolUse', session_id: '...', transcript_path: '...', ... }
   *
   * 7. Codex native hook payload (PascalCase events, has turn_id):
   *    { hook_event_name: 'PreToolUse', session_id: '...', turn_id: '...', cwd: '...', ... }
   *
   * 8. Claude Code fallback (PascalCase events, no specific markers):
   *    { hook_event_name: 'PreToolUse', session_id: '...', tool_name: '...', ... }
   */
  private normalizePayload(data: any): { toolId: ToolId; state: AgentState; payload: any } | null {
    return normalizePayload(data);
  }
}

// Build a hook-response body that asks the originating tool to deny the
// pending tool call. The exact shape is tool-specific — see buildDenyResponse.
// The response always returns 200 OK so the hook script doesn't error out.
export function buildBlockResponse(toolId: ToolId, evaluation: GuardrailEvaluation): any {
  const detail = evaluation.matched
    .map(m => m.message + (m.suggestedFix ? ` ${m.suggestedFix}` : ''))
    .join(' | ') || 'guardrail tripped';
  const ruleIds = evaluation.matched.map(m => m.ruleId).join(',');
  const reason = `[Agent Pulse] Blocked by ${ruleIds || 'guardrail'}: ${detail}`;
  return buildDenyResponse(toolId, reason, ruleIds);
}

// Secret Protection deny — same wire shape as buildBlockResponse, with a
// file-oriented reason. Reuses buildDenyResponse so the two families never
// drift in how they signal a deny to each tool.
export function buildSecretBlockResponse(
  toolId: ToolId,
  evaluation: SecretAccessEvaluation,
  filePath: string,
): any {
  const ruleIds = evaluation.matched.map(m => m.ruleId).join(',');
  const detail = evaluation.matched
    .map(m => m.message ?? m.glob)
    .join(' | ') || 'protected file';
  const reason = `[Agent Pulse] Blocked by ${ruleIds || 'secret protection'}: read of protected file ${filePath} — ${detail}`;
  return buildDenyResponse(toolId, reason, ruleIds);
}

// The shared deny payload. The wire shape differs per tool because each one
// reads a different field:
//   - Antigravity: top-level `decision` must be the literal "deny" (its hook
//     protocol is allow/deny). Our hook script forwards this body to stdout.
//   - Codex: prefers `hookSpecificOutput.permissionDecision = "deny"`; its
//     legacy `decision` field only accepts "block" (it rejects "deny"/"allow"),
//     so we must NOT send "deny" at the top level for Codex.
//   - Claude Code: native http hook reads `hookSpecificOutput.permissionDecision`.
// `status: "blocked"` + `continue: false` are stable markers every block body
// carries so the shell hook scripts can detect a block without a JSON parser.
function buildDenyResponse(toolId: ToolId, reason: string, matchedRules: string): any {
  // Muse Code validates hook output against Claude Code's contract and FAILS
  // the hook on any unknown top-level key — `status`, `continue` and
  // `matchedRules` each produced "unsupported <key> in output of PreToolUse
  // hook output" on 1.4.1 — and a failed hook fails OPEN, so the command
  // would run. Send only Claude-documented fields; the Muse shim detects a
  // block via the literal "permissionDecision":"deny" instead of
  // "status":"blocked".
  if (toolId === 'muse-code') {
    return {
      decision: 'block',
      reason,
      hookSpecificOutput: {
        hookEventName: 'PreToolUse',
        permissionDecision: 'deny',
        permissionDecisionReason: reason,
      },
    };
  }
  // Antigravity's allow/deny protocol uses "deny"; Codex/Claude Code use the
  // legacy "block" plus hookSpecificOutput.
  const decision = toolId === 'antigravity-cli' ? 'deny' : 'block';
  return {
    status: 'blocked',
    decision,
    reason,
    matchedRules,
    hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: 'deny',
      permissionDecisionReason: reason,
    },
    continue: false,
  };
}

// Pulls fields we forward to the timeline subscribers off the raw hook payload.
// These are shared across every tool format (each hook script injects what it
// can; null is fine for tools that don't expose a field).
function extractCommonFields(data: any): {
  cwd?: string;
  agentPid?: number;
  agentPidChain?: number[];
  transcriptPath?: string;
} {
  const cwd = typeof data.cwd === 'string' ? data.cwd : undefined;
  const pidRaw = data.agent_pid ?? data.agentPid ?? data.ap_pid;
  const agentPid =
    typeof pidRaw === 'number'
      ? pidRaw
      : typeof pidRaw === 'string' && /^\d+$/.test(pidRaw)
        ? parseInt(pidRaw, 10)
        : undefined;
  // Hook scripts also report an ancestor PID chain (immediate parent through
  // ~8 levels up). Lets the focus path try every entry — survives short-lived
  // shim processes (cmd.exe /C, transient launchers) that die between the
  // hook firing and the user clicking the bubble. clampPidChain bounds the
  // array before .map/.filter so a hostile payload can't burn CPU here.
  const chainRaw = clampPidChain(data.agent_pid_chain ?? data.agentPidChain ?? data.ap_pid_chain);
  let agentPidChain: number[] | undefined;
  if (chainRaw) {
    const parsed = chainRaw
      .map((v: unknown) =>
        typeof v === 'number'
          ? v
          : typeof v === 'string' && /^\d+$/.test(v)
            ? parseInt(v, 10)
            : undefined,
      )
      .filter((v): v is number => typeof v === 'number' && v > 0);
    if (parsed.length > 0) agentPidChain = parsed;
  }
  const transcriptPath =
    typeof data.transcript_path === 'string'
      ? data.transcript_path
      : typeof data.transcriptPath === 'string'
        ? data.transcriptPath
        : undefined;
  return { cwd, agentPid, agentPidChain, transcriptPath };
}

// Coerces a hook-supplied inline token delta into the shape the timeline
// stages. Counts must be finite, non-negative and integral; anything else is
// dropped. Returns null when nothing usable survives, so callers can omit the
// field entirely rather than write a row of zeroes.
const MAX_INLINE_TOKENS = 100_000_000; // absurd-value guard, ~100x any real turn

export function sanitizeInlineTokens(raw: any): NormalizedEvent['payload']['tokens'] | null {
  if (!raw || typeof raw !== 'object') return null;
  const count = (v: unknown): number | undefined => {
    const n = typeof v === 'number' ? v : typeof v === 'string' ? Number(v) : NaN;
    if (!Number.isFinite(n) || n < 0 || n > MAX_INLINE_TOKENS) return undefined;
    return Math.floor(n);
  };
  const out: NonNullable<NormalizedEvent['payload']['tokens']> = {
    tokensIn:   count(raw.tokensIn),
    tokensOut:  count(raw.tokensOut),
    cacheRead:  count(raw.cacheRead),
    cacheWrite: count(raw.cacheWrite),
  };
  if (typeof raw.model === 'string' && raw.model.length > 0) {
    out.model = raw.model.slice(0, 200);
  }
  const hasCount =
    out.tokensIn !== undefined || out.tokensOut !== undefined ||
    out.cacheRead !== undefined || out.cacheWrite !== undefined;
  if (!hasCount) return null;
  // Zero-only deltas carry no information and would still create a usage row.
  const total = (out.tokensIn ?? 0) + (out.tokensOut ?? 0) + (out.cacheRead ?? 0) + (out.cacheWrite ?? 0);
  if (total === 0) return null;
  return out;
}

// Exported for unit testing
export function normalizePayload(data: any): { toolId: ToolId; state: AgentState; payload: any } | null {
    // Format 1 — explicit toolId + state. Used by tools that can normalize on
    // their own side (OpenCode's in-process plugin) and by manual/test posts.
    if (data.toolId && data.state) {
      if (VALID_TOOLS.includes(data.toolId) && VALID_STATES.includes(data.state)) {
        const payload = { ...(data.payload ?? {}) };
        // `tokens` reaches the timeline DB, so coerce it rather than trusting
        // whatever arrived on the socket. Dropping it entirely is the safe
        // direction — a missing delta just means "no usage recorded".
        if (payload.tokens !== undefined) {
          const tokens = sanitizeInlineTokens(payload.tokens);
          if (tokens) payload.tokens = tokens;
          else delete payload.tokens;
        }
        return { toolId: data.toolId, state: data.state, payload };
      }
      return null;
    }

    if (data.hook_event_name || data.hookEventName) {
      // Copilot may use either hookEventName (docs) or hook_event_name (actual).
      const eventName: string = data.hook_event_name ?? data.hookEventName;
      const common = extractCommonFields(data);

      // Format 2a — Codex (injected _ap_tool field from our hook script).
      // Definitive marker — needed because Codex's SessionStart event has no
      // `turn_id`, so the turn_id-based fallback below wouldn't catch it.
      if (data._ap_tool === 'openai-codex') {
        let state: AgentState;
        if (CODEX_WAITING_EVENTS.has(eventName))      state = 'waiting';
        else if (CODEX_WORKING_EVENTS.has(eventName)) state = 'working';
        else if (CODEX_IDLE_EVENTS.has(eventName))    state = 'idle-active';
        else {
          logger.debug(`Ignoring unmapped Codex event: ${eventName}`);
          return null;
        }
        return {
          toolId: 'openai-codex',
          state,
          payload: {
            sessionId:   data.session_id,
            taskSummary: data.tool_name ? `Tool: ${data.tool_name}` : undefined,
            // Fallback model id; the rollout transcript parser supplies a more
            // precise one (turn_context.model) when it reads token usage.
            model:       typeof data.model === 'string' ? data.model : undefined,
            ...common,
          },
        };
      }

      // Format 2b — Antigravity CLI (injected _ap_tool field from our hook script).
      // Checked first among hook formats since `_ap_tool` is definitive and avoids
      // PascalCase ambiguity with CC/Codex events. Antigravity uses Pre/Post Tool/Invocation
      // plus Stop — no Notification-style event, so `waiting` is never produced here.
      if (data._ap_tool === 'antigravity-cli') {
        // Antigravity has no dedicated failure event — a turn that dies (e.g.
        // a 503 "high traffic"/no-capacity error) still fires a normal `Stop`,
        // but the payload carries `terminationReason: "ERROR"` plus a non-empty
        // top-level `error` string. Detect that first so a failed turn lands on
        // `error` (red) instead of being mapped to idle by the event name below.
        const errorMessage: string | undefined =
          typeof data.error === 'string' && data.error.trim() ? data.error : undefined;
        const isErrorTermination =
          (typeof data.terminationReason === 'string' &&
            data.terminationReason.toUpperCase() === 'ERROR') ||
          errorMessage !== undefined;

        let state: AgentState;
        if (isErrorTermination)                          state = 'error';
        else if (ANTIGRAVITY_WORKING_EVENTS.has(eventName)) state = 'working';
        else if (ANTIGRAVITY_IDLE_EVENTS.has(eventName))   state = 'idle-active';
        else {
          logger.debug(`Ignoring unmapped Antigravity CLI event: ${eventName}`);
          return null;
        }
        // Antigravity uses camelCase fields and nests tool info under toolCall.
        // Keep snake_case fallbacks for resilience if Google ever flips the
        // naming, but prefer the documented camelCase shape.
        const toolName: string | undefined =
          data.toolCall?.name ?? data.tool_name;
        return {
          toolId: 'antigravity-cli',
          state,
          payload: {
            sessionId:   data.conversationId ?? data.session_id,
            taskSummary: toolName ? `Tool: ${toolName}` : undefined,
            model:       typeof data.model === 'string' ? data.model : undefined,
            errorMessage,
            ...common,
          },
        };
      }

      // Format 2d — Muse Code (Meta). Its stdin payload is byte-for-byte Claude
      // Code's hook schema, so the ONLY thing that tells it apart is the
      // `_ap_tool` marker injected by our shim. It must therefore sit ahead of
      // every field-sniffing branch below (Cursor, Kiro, the Claude Code
      // transcript/permission_mode branch, Copilot) — any of those would
      // happily claim a Muse payload.
      if (data._ap_tool === 'muse-code') {
        const state = mapMuseCodeEvent(eventName, data);
        if (state === null) {
          logger.debug(`Ignoring unmapped Muse Code event: ${eventName}`);
          return null;
        }
        const toolName: string | undefined =
          typeof data.tool_name === 'string' ? data.tool_name : undefined;
        // Muse reports "unknown" as the model on its echo provider — drop it
        // so analytics don't grow a synthetic "unknown" model row.
        const model: string | undefined =
          typeof data.model === 'string' && data.model !== 'unknown' ? data.model : undefined;
        // PostToolUseFailure carries the tool's failure detail as a (JSON)
        // string in `error`; keep a bounded excerpt for the bubble/timeline.
        const errorMessage: string | undefined =
          eventName === 'PostToolUseFailure' && typeof data.error === 'string'
            ? data.error.slice(0, 500)
            : undefined;
        return {
          toolId: 'muse-code',
          state,
          payload: {
            sessionId:   data.session_id ?? data.sessionId,
            taskSummary: toolName ? `Tool: ${toolName}` : undefined,
            model,
            errorMessage,
            ...common,
          },
        };
      }

      // Format 2c — Grok (native HTTP hook). MUST be checked before the Copilot
      // branch: Grok's runtime envelope uses camelCase `hookEventName`, which
      // the Copilot branch keys on and would otherwise steal. It also must beat
      // the Claude fallback (PascalCase + session_id) since Grok emits the same
      // shape. Detected via the definitive `_ap_tool` marker (if a command
      // wrapper is ever used) or `workspaceRoot`, a field unique to Grok.
      if (data._ap_tool === 'grok' || data.workspaceRoot !== undefined || data.grok_version !== undefined) {
        let state: AgentState;
        if (eventName === 'Notification' || eventName === 'notification') {
          const notifType = data.notification_type ?? data.notificationType;
          if (!GROK_NOTIFICATION_WAITING_TYPES.has(notifType)) {
            logger.debug(`Ignoring non-blocking Grok notification: ${notifType}`);
            return null;
          }
          state = 'waiting';
        } else if (GROK_ERROR_EVENTS.has(eventName))   state = 'error';
        else if (GROK_WORKING_EVENTS.has(eventName))   state = 'working';
        else if (GROK_IDLE_EVENTS.has(eventName))      state = 'idle-active';
        else {
          logger.debug(`Ignoring unmapped Grok event: ${eventName}`);
          return null;
        }
        // Grok uses camelCase fields (sessionId, workspaceRoot, toolName). Keep
        // snake_case fallbacks in case the runtime envelope differs. The token
        // reader resolves updates.jsonl from the sessionId (gated on
        // toolId === 'grok' in timeline/index.ts), so no transcriptPath here.
        const toolName: string | undefined = data.toolName ?? data.tool_name;
        return {
          toolId: 'grok',
          state,
          payload: {
            sessionId:   data.sessionId ?? data.session_id,
            taskSummary: toolName ? `Tool: ${toolName}` : undefined,
            model:       typeof data.model === 'string' ? data.model : undefined,
            ...common,
            // cwd may only arrive as workspaceRoot on Grok hooks.
            cwd: common.cwd ?? (typeof data.workspaceRoot === 'string' ? data.workspaceRoot : undefined),
          },
        };
      }

      // Format 3 — Cursor native hook (has cursor_version or conversation_id without session_id).
      // MUST be checked before Copilot because Cursor also sends transcript_path.
      if (data.cursor_version !== undefined || (data.conversation_id && data.session_id === undefined)) {
        let state: AgentState;
        if (CURSOR_WAITING_EVENTS.has(eventName))      state = 'waiting';
        else if (CURSOR_WORKING_EVENTS.has(eventName)) state = 'working';
        else if (CURSOR_IDLE_EVENTS.has(eventName))    state = 'idle-active';
        else if (CURSOR_ERROR_EVENTS.has(eventName))   state = 'error';
        else {
          logger.debug(`Ignoring unmapped Cursor event: ${eventName}`);
          return null;
        }
        return {
          toolId: 'cursor',
          state,
          payload: {
            sessionId:    data.conversation_id,
            taskSummary:  data.tool_name ? `Tool: ${data.tool_name}` : undefined,
            errorMessage: data.error_message,
            // Cursor's base hook payload carries `model` (a model-ID string like
            // "claude-sonnet-4-20250514"). It's the ONLY model source for Cursor —
            // there's no token transcript to read — so capturing it here feeds the
            // session model-usage analytics. Tokens/cost still come from the
            // usage-summary API; this is attribution only.
            model:        typeof data.model === 'string' ? data.model : undefined,
            ...common,
          },
        };
      }

      // Format 6 — Kiro native hook (has kiro_version, or camelCase event unique to Kiro like agentSpawn)
      if (data.kiro_version !== undefined || eventName === 'agentSpawn') {
        let state: AgentState;
        if (KIRO_WAITING_EVENTS.has(eventName))      state = 'waiting';
        else if (KIRO_WORKING_EVENTS.has(eventName)) state = 'working';
        else if (KIRO_IDLE_EVENTS.has(eventName))    state = 'idle-active';
        else {
          logger.debug(`Ignoring unmapped Kiro event: ${eventName}`);
          return null;
        }
        return {
          toolId: 'kiro',
          state,
          payload: {
            sessionId:   data.session_id,
            taskSummary: data.tool_name ? `Tool: ${data.tool_name}` : undefined,
            ...common,
          },
        };
      }

      // Format 5a — Claude Code CLI (has permission_mode, a CLI-specific field,
      // or a transcript_path under a `.claude/` directory). MUST be checked
      // before Copilot because both send transcript_path; several CC events
      // (Notification, and the lifecycle events like SessionStart/SubagentStop)
      // can omit permission_mode, so the path pattern is the fallback. The
      // pattern is any `.claude` dir (not just `.claude/projects/`) so custom
      // config layouts don't leak CC events into Copilot's transcript_path
      // catch-all below.
      const isClaudeCodeTranscript =
        typeof data.transcript_path === 'string' &&
        /[\\/]\.claude[\\/]/.test(data.transcript_path);
      if (data.permission_mode !== undefined || isClaudeCodeTranscript) {
        const state = mapClaudeCodeEvent(eventName, data);
        if (state === null) {
          logger.debug(`Ignoring unmapped Claude Code event: ${eventName}${eventName === 'Notification' ? ` (notification_type=${data.notification_type})` : ''}`);
          return null;
        }
        return {
          toolId: 'claude-code',
          state,
          payload: {
            sessionId:    data.session_id,
            taskSummary:  data.tool_name ? `Tool: ${data.tool_name}` : undefined,
            errorMessage: data.error,
            ...ccAgentDepthHints(eventName),
            ...common,
          },
        };
      }

      // Format 5b — VS Code Copilot (uses hookEventName camelCase key, or transcript_path).
      // Checked after Claude Code CLI / Cursor / Kiro since those also send transcript_path.
      if (data.hookEventName !== undefined || (data.transcript_path !== undefined && data.cursor_version === undefined)) {
        let state: AgentState;
        if (COPILOT_WAITING_EVENTS.has(eventName))      state = 'waiting';
        else if (COPILOT_WORKING_EVENTS.has(eventName)) state = 'working';
        else if (COPILOT_IDLE_EVENTS.has(eventName))    state = 'idle-active';
        else {
          logger.debug(`Ignoring unmapped Copilot event: ${eventName}`);
          return null;
        }
        return {
          toolId: 'vscode-copilot',
          state,
          payload: {
            sessionId:   data.session_id ?? data.sessionId,
            taskSummary: data.tool_name ? `Tool: ${data.tool_name}` : undefined,
            ...common,
          },
        };
      }

      // Format 3 — Codex native hook (has turn_id)
      if (data.turn_id !== undefined) {
        let state: AgentState;
        if (CODEX_WAITING_EVENTS.has(eventName))      state = 'waiting';
        else if (CODEX_WORKING_EVENTS.has(eventName)) state = 'working';
        else if (CODEX_IDLE_EVENTS.has(eventName))    state = 'idle-active';
        else {
          logger.debug(`Ignoring unmapped Codex event: ${eventName}`);
          return null;
        }
        return {
          toolId: 'openai-codex',
          state,
          payload: {
            sessionId:   data.session_id,
            taskSummary: data.tool_name ? `Tool: ${data.tool_name}` : undefined,
            // Fallback model id; the rollout transcript parser supplies a more
            // precise one (turn_context.model) when it reads token usage.
            model:       typeof data.model === 'string' ? data.model : undefined,
            ...common,
          },
        };
      }

      // Format 7 — Claude Code native hook payload (has session_id, no turn_id)
      const state = mapClaudeCodeEvent(eventName, data);
      if (state === null) {
        logger.debug(`Ignoring unmapped Claude Code event: ${eventName}${eventName === 'Notification' ? ` (notification_type=${data.notification_type})` : ''}`);
        return null;
      }

      return {
        toolId: 'claude-code',
        state,
        payload: {
          sessionId:    data.session_id,
          taskSummary:  data.tool_name ? `Tool: ${data.tool_name}` : undefined,
          errorMessage: data.error,
          ...ccAgentDepthHints(eventName),
          ...common,
        },
      };
    }

    return null;
}
