import { Command } from 'commander';
import pc from 'picocolors';
import { VERSION } from './version.js';
import { doctor } from './commands/doctor.js';
import { list } from './commands/list.js';

const PITCH = [
  `${pc.bold(pc.cyan('create-loop'))} sets up complete ${pc.italic('"AI coding loop"')} environments —`,
  `skills, MCP servers, CLI tooling, ${pc.bold('CLAUDE.md')}, and permissions — pre-configured`,
  `for autonomous coding agents like Claude Code, from reusable stack templates`,
  `(react-native app, next.js landing page, shopify app, and more).`,
].join('\n');

/**
 * Build and run the create-loop CLI.
 *
 * @param argv Full process argv (`[node, script, ...args]`).
 */
export function run(argv: string[] = process.argv): void {
  const program = new Command();

  program
    .name('create-loop')
    .description('Reusable AI coding loop templates for autonomous coding agents')
    .version(VERSION, '-v, --version', 'print the create-loop version')
    .showHelpAfterError(pc.dim('(run `create-loop --help` for usage)'));

  program
    .command('doctor')
    .description('check your local environment for an AI coding loop')
    .action(() => doctor());

  program
    .command('list')
    .description('list available (and planned) stack templates')
    .action(() => list());

  // Default action (no subcommand): pitch + help.
  program.action(() => {
    console.log();
    console.log(PITCH);
    console.log();
    program.outputHelp();
    console.log();
    console.log(pc.dim('  Check your setup:  ') + pc.bold('create-loop doctor'));
    console.log(pc.dim('  Browse templates:  ') + pc.bold('create-loop list'));
    console.log(pc.dim('  Learn more:        ') + pc.underline('https://createloop.dev'));
    console.log();
  });

  program.parse(argv);
}
