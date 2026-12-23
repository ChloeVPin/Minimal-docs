---
name: minimal-docs
description: "Write and restyle repository docs in Chloe's minimal house style: a small image, a title, one plain sentence, only real quick-start commands, one example, and a links line. Use whenever creating, editing, reviewing, or auditing a README, docs index, or any repository documentation; when setting up a new repository; or when docs feel long, stale, marketing-heavy, or inconsistent, even if the user doesn't say \"minimal\" or name this skill."
---

# Minimal docs

Repository docs are a storefront, not a manual. Someone should decide in ten seconds whether the project is for them and how to start it. Depth lives in `docs/` or the source, linked from the README.

## The shape

Every README follows this skeleton, in this order. Drop sections that don't apply. Never add filler to balance it.

````md
<img src="assets/icon.svg" alt="Name" width="64">

# Name

One to three sentences: what it is, who it is for, and the one thing that makes it different.

## Install

```sh
only commands that actually exist
```

## Usage

```sh
name something
```

```
one real example of the output
```

## Documentation

[Docs](docs/) · [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md)

## License

MIT
````

## Rules

1. **One small image, first.** The logo or app icon at 64-96 px, or a single screenshot at 320-480 px. No hero banners, badge rows, or GIF galleries.
2. **Title, then one plain sentence.** No stacked taglines, no bold marketing quote, no emoji. Direct sentences. Prefer a full stop or a spaced hyphen to an em dash.
3. **Only verified commands.** Every command must come from the repository: a previous README, `package.json` scripts, `Package.swift`, a Makefile, a lockfile, a script header. Quote it exactly. Never invent `npm test` because it feels expected.
4. **One example.** A CLI gets one real output block. A GUI app gets one screenshot. A library gets one short code block. Not three.
5. **Details go down, not in.** If a section is longer than the quick start, move it to `docs/<topic>.md` and leave a link.
6. **Link, don't list.** One links line beats a table of every flag, file, or feature.
7. **Keep legal and credit text.** Licences, font licences, trademark notes, and artwork credits stay, compressed.
8. **No private data.** Never include a personal email address, local absolute path, token, key, private URL, or customer data. Point security reports at GitHub's private advisory page.
9. **Tell the truth.** If the repo is a placeholder, say so. If the build is unsigned, say so. Remove claims you cannot verify.

## When auditing an existing README

1. Read the manifests, scripts, and source first, then the current README.
2. Delete stale claims: commands that no longer exist, renamed files, removed features, page maps from an older design.
3. Check that every relative link and image path resolves.
4. Compare line counts before and after. Most READMEs should lose about half; if yours didn't shrink, ask what is still earning its place.
5. Commit docs only, and say what you fixed, not just that you "polished" it.

## Checklist

- [ ] Small image, or none.
- [ ] One-sentence pitch.
- [ ] Commands verified against the repo.
- [ ] One example.
- [ ] Links line for depth.
- [ ] No private data.
- [ ] No stale claims, no dead links.
