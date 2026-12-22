# Scout

Multi-agent research CLI on Bun + TypeScript + the Claude Agent SDK. See
README.md for the build path.

## Commands

- `bun run check` runs typecheck, lint and tests. Run it before committing.
- `bun run format` applies Biome formatting.

<!-- M0: the rest of the Claude Code layer (.claude/rules, settings permissions,
hooks, skills) is deliberately not set up yet. Placing each rule is the M0
exercise. -->

## Corpus

- Never edit files in `corpus/`. They are fixtures.
