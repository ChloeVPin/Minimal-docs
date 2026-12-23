<img src="assets/mark.svg" alt="Minimal Docs" width="64">

# Minimal Docs

A README standard, and a skill that teaches coding agents to follow it.

## Install

```sh
npx minimal-docs install --yes
```

This copies the skill into the folders of Claude Code, Codex and OpenCode, and into the shared `~/.agents` folder, where they exist. Run it again to update. It never edits your instruction files. [Other agents](docs/agents.md#what-gets-installed)

## Use

An agent with the skill follows the standard when it writes or reviews docs. You can also ask: "make the README for this repo minimal".

To see where the skill is installed:

```sh
npx minimal-docs status
```

```text
minimal-docs 0.1.2

  = ~/.claude/skills/minimal-docs  installed
  = ~/.codex/skills/minimal-docs  installed
```

## Documentation

[The standard](docs/standard.md) · [Why it works](docs/science.md) · [For agents](docs/agents.md) · [Skill](skills/minimal-docs/SKILL.md)

## License

[MIT](LICENSE)
