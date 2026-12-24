// Zero-dependency root dev runner: starts the Nest API and the Vite client
// side by side, prefixes their output with [api] / [client], and forwards
// Ctrl+C to both children. Uses the root npm scripts so the client (VITE_)
// and API (.env) both read the shared root config.
import { spawn } from 'node:child_process';
import process from 'node:process';

const children = [];

function start(name, command, args) {
  const child = spawn(command, args, { shell: true });
  child.stdout?.on('data', (d) => {
    for (const line of d.toString().split('\n')) {
      if (line.trim()) {
        console.log(`[${name}] ${line}`);
      }
    }
  });
  child.stderr?.on('data', (d) => {
    for (const line of d.toString().split('\n')) {
      if (line.trim()) {
        console.log(`[${name}] ${line}`);
      }
    }
  });
  child.on('exit', (code) => {
    console.log(`[${name}] exited with code ${code}`);
  });
  children.push({ name, child });
}

start('api', 'npm', ['run', 'api:serve']);
start('client', 'npm', ['run', 'dev', '-w', 'client']);

function shutdown() {
  for (const { name, child } of children) {
    if (!child.killed) {
      try {
        child.kill('SIGINT');
        console.log(`[${name}] stopping...`);
      } catch {
        /* already gone */
      }
    }
  }
  setTimeout(() => process.exit(0), 500);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
