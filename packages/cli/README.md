# create-loop

**Reusable AI coding loop templates — skills, MCPs, and tooling pre-configured for autonomous coding agents.**

```bash
npm create loop-env
```

[createloop.dev](https://createloop.dev) · [npm](https://www.npmjs.com/package/create-loop-env) · MIT

---

## What is this?

`create-loop` sets up complete **"AI coding loop"** environments for autonomous
coding agents like [Claude Code](https://claude.com/claude-code). Instead of hand-assembling
the scaffolding an agent needs to work productively in a repo, you start from a
reusable, battle-tested stack template that already wires up:

- **Skills** — reusable agent skills for the stack
- **MCP servers** — the right Model Context Protocol servers, pre-configured
- **CLI tooling** — the commands an agent needs to build, test, and run the project
- **`CLAUDE.md`** — project instructions tuned for the stack
- **Permissions** — a sensible allowlist so the agent moves fast without footguns

The goal: `npm create loop-env`, pick a stack, and hand an agent a repo it can
actually loop in — from the first prompt.

> **A note on the name:** the bare `create-loop` package name is blocked on npm
> (too similar to an unrelated existing package), so the launcher ships as
> **`create-loop-env`** → `npm create loop-env`. The logic lives in
> [`@createloop/cli`](https://www.npmjs.com/package/@createloop/cli).

## Quick start

```bash
# Scaffold a loop environment (interactive — template registry launching soon)
npm create loop-env

# Check that your machine is ready to run an AI coding loop
npm create loop-env@latest -- doctor

# See the planned stack templates
npm create loop-env@latest -- list
```

Or use the CLI directly:

```bash
npx @createloop/cli doctor
```

## Commands (v0.0.1)

| Command                    | What it does                                                                  |
| -------------------------- | ----------------------------------------------------------------------------- |
| `create-loop-env`          | Show the project pitch + help.                                                |
| `create-loop-env doctor`   | Check your environment (node, npm, git, Claude Code, gh auth) with fix hints. |
| `create-loop-env list`     | List available and planned stack templates.                                   |

## Planned templates

| Template            | Stack                                    |
| ------------------- | ---------------------------------------- |
| `react-native-expo` | Cross-platform mobile app (Expo)         |
| `nextjs-landing`    | Marketing / landing page (Next.js)       |
| `nuxt4-app`         | Full-stack Vue application (Nuxt 4)      |
| `shopify-app`       | Embedded Shopify app                     |

The template **registry is launching soon** — follow along at
[createloop.dev](https://createloop.dev).

## Contributing templates

`create-loop` is meant to grow through community stack templates. A template is a
self-contained recipe for a loop environment: the skills, MCP servers, tooling,
`CLAUDE.md`, and permissions that make an agent productive in that stack.

Template authoring docs are coming with the registry launch. Want to bring your
stack? Watch the repo and [createloop.dev](https://createloop.dev) for the
authoring spec, or open an issue with the stack you'd like to see.

## Packages

This repo is a pnpm monorepo:

| Package                                                                     | Description                                       |
| --------------------------------------------------------------------------- | ------------------------------------------------- |
| [`create-loop-env`](./packages/create-loop-env)                             | Thin launcher — what `npm create loop-env` runs.  |
| [`@createloop/cli`](./packages/cli)                                         | The CLI logic (`doctor`, `list`, and beyond).     |

## Development

```bash
pnpm install
pnpm build          # builds @createloop/cli
node packages/cli/dist/bin.js doctor
```

## License

[MIT](./LICENSE) © createloop.dev
