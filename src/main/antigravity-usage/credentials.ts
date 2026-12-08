import fs from 'fs';
import path from 'path';
import os from 'os';

export interface CredentialsResult {
  ok: true;
  token: string;
  port: number;
}

export interface CredentialsError {
  ok: false;
  reason: 'missing' | 'malformed' | 'error';
  detail: string;
}

export type CredentialsRead = CredentialsResult | CredentialsError;

// Whitespace boundary in front of `--csrf_token` is what stops
// `--extension_server_csrf_token` from matching.
const TOKEN_RE =
  /(?:^|\s)--csrf_token\s+([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})/g;

// Matches the language-server URL the IDE logs on launch / port change.
// Anchored to the loopback host so unrelated https URLs can't match.
const PORT_RE = /https:\/\/127\.0\.0\.1:(\d{2,5})\//g;

function antigravityLogDir(): string {
  switch (process.platform) {
    case 'win32':
      return path.join(
        process.env.APPDATA ?? path.join(os.homedir(), 'AppData', 'Roaming'),
        'Antigravity',
        'logs',
      );
    case 'darwin':
      return path.join(os.homedir(), 'Library', 'Application Support', 'Antigravity', 'logs');
    default:
      return path.join(process.env.XDG_CONFIG_HOME ?? path.join(os.homedir(), '.config'), 'Antigravity', 'logs');
  }
}

/** Extract every `--csrf_token <UUID>` match; return the last one. */
export function extractLatestToken(content: string): string | null {
  let last: string | null = null;
  let match: RegExpExecArray | null;
  TOKEN_RE.lastIndex = 0;
  while ((match = TOKEN_RE.exec(content)) !== null) {
    last = match[1];
  }
  return last;
}

/**
 * Extract the most recent `https://127.0.0.1:<port>/` the IDE logged.
 * Returns null if no loopback URL is present, or if the captured number is
 * outside the valid TCP port range.
 */
export function extractLatestPort(content: string): number | null {
  let last: number | null = null;
  let match: RegExpExecArray | null;
  PORT_RE.lastIndex = 0;
  while ((match = PORT_RE.exec(content)) !== null) {
    const port = Number(match[1]);
    if (port >= 1 && port <= 65535) last = port;
  }
  return last;
}

// Read one launch at a time. Recent releases omit --csrf_token entirely.
export function latestLaunch(content: string): { token: string | null; port: number | null } | null {
  let launch: { token: string | null; port: number | null } | null = null;
  for (const line of content.split(/\r?\n/)) {
    if (/\[LS Main\] Args:|^Spawning:|--csrf_token\s/.test(line)) {
      launch = { token: extractLatestToken(line), port: null };
    }
    if (/Local:|Port changed!/.test(line)) {
      const port = extractLatestPort(line);
      if (port === null) continue;
      if (!launch || (launch.port !== null && launch.port !== port)) {
        launch = { token: null, port };
      } else {
        launch.port = port;
      }
    }
  }
  return launch;
}

export async function readCsrfToken(): Promise<CredentialsRead> {
  const logDir = antigravityLogDir();
  if (!fs.existsSync(logDir)) {
    return {
      ok: false,
      reason: 'missing',
      detail: `Antigravity log dir not found: ${logDir}`,
    };
  }

  try {
    const files = fs.readdirSync(logDir)
      .filter(name => /^main(?:[.-].*)?\.log$|^main\.log(?:\..+)?$/.test(name))
      .map(name => ({ name, time: fs.statSync(path.join(logDir, name)).mtimeMs }))
      .sort((a, b) => Number(b.name === 'main.log') - Number(a.name === 'main.log') || b.time - a.time);
    for (const { name } of files) {
      const launch = latestLaunch(fs.readFileSync(path.join(logDir, name), 'utf8'));
      if (!launch) continue;
      if (launch.token && launch.port) return { ok: true, token: launch.token, port: launch.port };
      return { ok: false, reason: 'malformed', detail: 'Current IDE launch has no matching token and port.' };
    }
    return { ok: false, reason: 'missing', detail: 'No Antigravity launch found.' };
  } catch (e: any) {
    return { ok: false, reason: 'error', detail: e?.message ?? String(e) };
  }
}
