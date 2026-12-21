# Scout

A small multi-agent research CLI. Scout answers a research question against a
local folder of Markdown files (`corpus/`) seeded with deliberate traps:
contradictions, hidden leads and out-of-scope material. Each milestone builds
one piece, then breaks it on purpose.

Stack: Bun, TypeScript, the Claude Agent SDK (and the Messages API directly for
M1), Biome.

## Commands

```sh
bun install
bun run scout "your question"   # run the CLI
bun test                        # tests
bun run typecheck               # tsc --noEmit
bun run lint                    # biome check
bun run check                   # all three
```

## Build path

- [ ] M0: Repo and Claude Code layer, seed `corpus/`
- [ ] M1: One agent, raw tool loop (parallel tool calls)
- [ ] M2: First subagent (procedural vs. goal-oriented prompts)
- [ ] M3: Adaptive coordinator (leads become subtasks, with caps)
- [ ] M4: Three topologies (coordinator, parallel, pipeline)
- [ ] M5: Synthesis and scope (claim statuses, inclusion/exclusion criteria)
- [ ] M6: Long runs (ledger, scratchpads, `--resume`)
- [ ] M7: Execution modes (direct, plan, phased)
- [ ] M8: Review in CI, `/audit-ledger` skill with `context: fork`

Each milestone ends with a break-it experiment and a note in `notes/`.
