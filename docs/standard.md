# The Minimal Docs standard

Version 0.1. This is a guide, not a certification.

## Scope

It applies to a repository's README, and to the docs index of a repo that has one. It does not apply to API references, tutorials, blog posts, or the long-form docs themselves.

## The one job

A README answers three questions, in order, then stops:

1. What is this, and is it for me?
2. How do I start it?
3. Where do I go next?

Everything else is depth, and depth belongs one link away.

## Required

Every README must have:

1. A title.
2. One to three sentences saying what it is, who it is for, and what is different.
3. One verified way to install or run it, or an explicit statement that there is nothing to run.
4. A licence line or link.

## Recommended order

1. One small image: a mark at 64-96 px, or a screenshot at 320-480 px. Always with alt text.
2. The required block above.
3. One example: real CLI output, one screenshot, or one short code block.
4. One links line for depth: docs, contributing, security.
5. Credits and legal text, compressed.

## Rules

1. **One image, small, first.** No hero banners, badge rows, or GIF galleries.
2. **Plain sentence after the title.** No stacked taglines, no bold marketing quote, no emoji.
3. **Only verified commands.** Take every command from the repo itself. Quote it exactly.
4. **One example.** Not three.
5. **Detail goes down.** If a section outgrows the quick start, move it to `docs/` and link it.
6. **Link, don't list.** One links line beats a feature matrix.
7. **Keep legal and credit text.** Licences, font licences, trademarks, and artwork credits stay, compressed.
8. **No private data.** No personal email, absolute local path, token, key, private URL, or customer data.
9. **Tell the truth.** Placeholders say they are placeholders. Unsigned builds say they are unsigned. Unverifiable claims go.

## Where depth lives

| Content | Home |
| --- | --- |
| Quick start | README |
| Setup with more than a handful of steps | `docs/setup.md` |
| Architecture and internals | `docs/architecture.md` |
| Every flag | `--help` and the man page |
| Every API | a generated reference |
| Changelog | `CHANGELOG.md` |
| Release notes | GitHub Releases |
| Contribution rules | `CONTRIBUTING.md` |
| Vulnerability reports | `SECURITY.md` |
| Design reasoning | `docs/design.md` |

## Variants

**CLI.** Image, one sentence, install, one command with real output, flags summarized in one line, man page link.

**Library.** Image if there is one, one sentence, install, one five-to-ten-line code block, API reference link.

**GUI app.** Icon or one screenshot, one sentence, download or build, requirements, one screenshot at most, support link.

**Agent skill.** Mark, one sentence, install command, one short usage block, what it does to your files.

**Placeholder.** Title, the pitch, and one honest line saying nothing is built yet.

**Releases-only.** Title, one sentence, download link, where notes live, feedback link.

## Checklist

- [ ] Small image, or none, with alt text.
- [ ] One-sentence pitch.
- [ ] Commands verified against the repo.
- [ ] One example.
- [ ] Links line for depth.
- [ ] No private data.
- [ ] No stale claims, no dead links.
- [ ] Licence line.

A repository follows the standard when its README passes this checklist. There is no badge and no registry.
