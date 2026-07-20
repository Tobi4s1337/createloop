import { execFileSync } from 'node:child_process';
import process from 'node:process';
import pc from 'picocolors';

interface Check {
  name: string;
  ok: boolean;
  detail: string;
  hint: string;
}

/** Run a command and return trimmed stdout, or `null` if it fails / is missing. */
function tryRun(cmd: string, args: string[]): string | null {
  try {
    return execFileSync(cmd, args, {
      stdio: ['ignore', 'pipe', 'ignore'],
      encoding: 'utf8',
      timeout: 5000,
    }).trim();
  } catch {
    return null;
  }
}

function firstLine(value: string): string {
  return (value.split('\n')[0] ?? '').trim();
}

/** Inspect the local environment and print a ✅/❌ readiness table. */
export function doctor(): void {
  const checks: Check[] = [];

  const nodeVersion = process.versions.node;
  const nodeMajor = Number(nodeVersion.split('.')[0] ?? '0');
  checks.push({
    name: 'Node.js',
    ok: nodeMajor >= 18,
    detail: nodeMajor >= 18 ? `v${nodeVersion}` : `v${nodeVersion} (need >= 18)`,
    hint: 'Install Node.js >= 18 from https://nodejs.org',
  });

  const npmVersion = tryRun('npm', ['--version']);
  checks.push({
    name: 'npm',
    ok: npmVersion !== null,
    detail: npmVersion ? `v${npmVersion}` : 'not found',
    hint: 'npm ships with Node.js — https://nodejs.org',
  });

  const gitVersion = tryRun('git', ['--version']);
  checks.push({
    name: 'git',
    ok: gitVersion !== null,
    detail: gitVersion ? firstLine(gitVersion).replace('git version ', 'v') : 'not found',
    hint: 'Install git from https://git-scm.com',
  });

  const claudeVersion = tryRun('claude', ['--version']);
  checks.push({
    name: 'Claude Code',
    ok: claudeVersion !== null,
    detail: claudeVersion ? firstLine(claudeVersion) : 'not found',
    hint: 'Install with: npm i -g @anthropic-ai/claude-code',
  });

  const ghInstalled = tryRun('gh', ['--version']) !== null;
  const ghAuthed = ghInstalled && tryRun('gh', ['auth', 'status']) !== null;
  checks.push({
    name: 'GitHub CLI',
    ok: ghAuthed,
    detail: ghAuthed ? 'authenticated' : ghInstalled ? 'installed, not logged in' : 'not found',
    hint: ghInstalled
      ? 'Authenticate with: gh auth login'
      : 'Install gh from https://cli.github.com, then: gh auth login',
  });

  const nameWidth = Math.max(...checks.map((c) => c.name.length));

  console.log();
  console.log(
    '  ' + pc.bold('create-loop doctor') + pc.dim('  — environment for an AI coding loop'),
  );
  console.log();

  let allOk = true;
  for (const check of checks) {
    if (!check.ok) allOk = false;
    const icon = check.ok ? pc.green('✅') : pc.red('❌');
    const name = pc.bold(check.name.padEnd(nameWidth));
    const detail = check.ok ? pc.dim(check.detail) : pc.yellow(check.detail);
    console.log(`  ${icon}  ${name}   ${detail}`);
    if (!check.ok) {
      console.log(`       ${pc.dim('↳ ' + check.hint)}`);
    }
  }

  console.log();
  if (allOk) {
    console.log(
      '  ' + pc.green(pc.bold('All systems go.')) + pc.dim(' Your loop environment is ready.'),
    );
  } else {
    console.log(
      '  ' +
        pc.yellow(pc.bold('Some checks need attention.')) +
        pc.dim(' Fix the items above, then re-run `create-loop doctor`.'),
    );
  }
  console.log();

  process.exitCode = allOk ? 0 : 1;
}
