# For agents, and the people who run them

Short version: this installs one skill, and touches nothing else.

## What gets installed

The installer looks for agent homes that already exist, and installs into those only:

| Agent home | Read by | Skill goes to |
| --- | --- | --- |
| `~/.agents` | Codex, OpenCode and other agents that use this shared folder | `~/.agents/skills/minimal-docs/` |
| `~/.claude` | Claude Code | `~/.claude/skills/minimal-docs/` |
| `~/.codex` | Codex | `~/.codex/skills/minimal-docs/` |
| `~/.config/opencode` | OpenCode | `~/.config/opencode/skills/minimal-docs/` |

With `--project`, it uses `.agents/skills/minimal-docs/` in the current repository, plus `.claude/skills/minimal-docs/` if that project already has a `.claude` folder.

It never creates an agent home just to install into it. If none of those folders exist, it says so and does nothing.

For any other agent, use the `skills` tool. `status` and `uninstall` below don't track copies it makes.

```sh
npx skills add ChloeVPin/Minimal-docs
```

## How an agent uses it

Agents discover skills by their name and description. This skill's description covers creating, editing, reviewing, and auditing READMEs and repository docs, so it loads when a task touches documentation and stays out of the way when a task is code.

It has no hooks, no background process, and no tools of its own. It is a page of instructions.

## The safety model

1. **Copy, never symlink.** `npx` runs from a temporary cache that gets deleted, so a symlink would eventually dangle. The skill is written as a real file.
2. **Existing homes only.** No agent, no install.
3. **`--yes` is required to change anything.** Without it, the tool prints a plan and exits. A non-interactive agent gets a plan, never a surprise write.
4. **Your changes stay.** An untouched older copy is updated. A copy that was edited, deleted, or not installed by this tool is reported and left alone. `--force` renames the folder to a timestamped backup first, then installs.
5. **A receipt, not a guess.** Each install writes `.minimal-docs.json` with a hash of every file. `uninstall` removes a file only if it still matches that hash. If you edited the skill, it stays and the tool says so.
6. **Nothing runs on install.** No `postinstall` script, no network call, no telemetry. The package has no dependencies at all.
7. **Instruction files are never touched.** It does not edit `CLAUDE.md`, `AGENTS.md`, or any other rule file. The skill triggers on its own.
8. **Idempotent.** Running it twice is a no-op the second time.
9. **Atomic writes.** Files are written to a temporary name and renamed, so a crash cannot leave half a skill.
10. **Built for machines.** `--json` and `--dry-run` exist so an agent can inspect before acting.

## What it will never do

- Modify another skill, or another agent's settings.
- Edit instruction or rule files.
- Delete a skill it did not write, or one that changed after it wrote it.
- Add hooks, aliases, shell profile lines, or background services.
- Send anything anywhere.

## If you are an agent

Run the plan first and show it to the person you are working for:

```sh
npx minimal-docs --dry-run --json
```

Only pass `--yes` once they agree. In a repository, prefer `--project --yes` so the install is scoped to that project and easy to remove.

## Uninstalling

```sh
npx minimal-docs uninstall --yes
```
