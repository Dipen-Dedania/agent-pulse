import http from 'http';
import assert from 'node:assert/strict';
import { StatusStateManager } from './bridge/state-manager';
import { StatusBridgeServer } from './bridge/server';

async function runTest() {
  console.log('🚀 Starting Status Bridge Smoke Test...');

  const stateManager = new StatusStateManager();
  // Never send smoke events into a user's running bridge.
  const server = new StatusBridgeServer(stateManager, { port: 0 });
  server.start();
  const deadline = Date.now() + 5_000;
  while (!server.isListening() || server.getPort() === 0) {
    if (Date.now() > deadline) throw new Error('Test bridge did not start');
    await new Promise((resolve) => setTimeout(resolve, 20));
  }

  const testEvents = [
    { toolId: 'claude-code', state: 'working', payload: { taskSummary: 'Writing code' } },
    { toolId: 'cursor', state: 'working', payload: { activeAgents: 2 } },
    { toolId: 'claude-code', state: 'idle', payload: {} },
    { toolId: 'vscode-copilot', state: 'error', payload: { errorMessage: 'Rate limit hit' } },
  ];

  for (const event of testEvents) {
    await new Promise<void>((resolve, reject) => {
      const req = http.request({
        hostname: '127.0.0.1',
        port: server.getPort(),
        path: '/event',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      }, (res) => {
        console.log(`Event [${event.toolId} -> ${event.state}]: ${res.statusCode === 200 ? '✅ SUCCESS' : '❌ FAILED'} (${res.statusCode})`);
        res.resume();
        if (res.statusCode !== 200) reject(new Error(`Unexpected HTTP ${res.statusCode}`));
        else resolve();
      });

      req.on('error', (e) => {
        console.log(`Event [${event.toolId}]: ❌ ERROR ${e.message}`);
        reject(e);
      });

      req.write(JSON.stringify(event));
      req.end();
    });
  }

  console.log('\nFinal State Check:');
  console.log(JSON.stringify(stateManager.getAllStatuses(), null, 2));
  assert.equal(stateManager.getAllStatuses().length, 3);
  assert.equal(stateManager.getStatus('claude-code')?.state, 'idle');
  assert.equal(stateManager.getStatus('cursor')?.activeAgents, 2);
  assert.equal(stateManager.getStatus('vscode-copilot')?.state, 'error');

  process.exit(0);
}

runTest().catch(err => {
  console.error('Test failed:', err);
  process.exit(1);
});
