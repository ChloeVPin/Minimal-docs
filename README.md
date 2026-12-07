<img src="assets/mark.svg" alt="Minimal Docs" width="64">

# Minimal Docs

A minimal README standard, and the skill that teaches every AI agent to follow it. Small image, one plain sentence, real commands, one example, links for depth.

## Install

```sh
npx skills add ChloeVPin/minimal-docs
```

Or use the bundled installer, which finds every agent on your machine:

```sh
npx github:ChloeVPin/minimal-docs             # prints the plan, changes nothing
npx github:ChloeVPin/minimal-docs install --yes
```

Use the GitHub form until `minimal-docs` is published on npm. The installer only copies the skill, never edits your instruction files, and uninstalls only what it wrote.

## Use

An agent with the skill loaded writes and audits docs on its own. You can also ask directly:

```text
make the README for this repo minimal
```

The command:

```sh
minimal-docs status           # where the skill is installed
minimal-docs --dry-run        # what would change
minimal-docs install --yes    # install it
minimal-docs uninstall --yes  # remove only what it installed
```

## Documentation

[The standard](docs/standard.md) · [Why it works](docs/science.md) · [For agents](docs/agents.md) · [Skill](skills/minimal-docs/SKILL.md)

## License

MIT
