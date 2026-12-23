# Why this works

The short version: a README is a first impression, people scan it rather than read it, and the information they need is usually buried. The standard is a small set of choices that follow from those three facts.

This is a design rationale built on published research, not a controlled experiment proving this exact layout. The distinction matters, and it is the first thing in this document.

## 1. The README is the first impression

A study of 393 randomly sampled GitHub repositories and 4,226 annotated README sections found that READMEs "play an essential role in shaping a developer's first impression of a software repository" and that many of them "lack information regarding the purpose and status of a repository" (Prana et al., 2019).

What repositories actually put in a README, by share of files containing that kind of section:

| Content | Files with it |
| --- | --- |
| What it is | 97% |
| How to use it | 88.5% |
| References and further docs | 60.8% |
| Who made it, licence, contact | 52.9% |
| Contributing | 27.8% |
| Why it exists | 25.7% |
| Status, versions, roadmap | 21.4% |

The common case is a README that explains *what* and *how* and skips *why* and *what state it is in*. So the standard leads with what and why in one sentence, keeps how short, and pushes references down. The gaps are exactly where a README earns trust.

## 2. People scan

Web readers do not read top to bottom. They scan in an F-shaped pattern: headings, first words of lines, links. Nielsen Norman Group described this in 2006, and its follow-up study in 2017 found the same pattern on desktop and mobile.

The implication for a README is not "write less" exactly. It is "put something worth scanning at the top": a title, one sentence, one command. A wall of features before the install command is invisible, even when it is good.

## 3. Progressive disclosure

Progressive disclosure is the old interface idea that you show the basic controls first and put the expert ones behind a door (Nielsen, 2006). Google's technical writing course gives the same advice for documents: disclose information progressively, introduce concepts near the instructions that use them, and break up walls of text (Google for Developers).

The evidence has limits. The Casdoc field study, with over 300 participants and 126 documents in a software design course, found that readers liked gradual reveal and small, self-contained fragments, but also that individually they revealed only a minority of the annotations they saw (ACM TOSEM, 2025). Hidden information is often never opened. So the standard keeps what everyone needs visible in the README, and moves only the optional depth behind a link. It does not hide the install command behind a tab.

The same instinct goes back to the "Minimal Manual" in technical writing: slash the verbiage, remove what readers will never need, and let them get to the task (Carroll et al., 1988).

## 4. Examples are the product

Meng et al.'s heuristics for API documentation put clean, working code examples first, argue for a concise overview that is easy to reach, and ask for consistent section structure. They also note that developers expect documentation to be accurate above all.

One verified example does more than three pretty ones. That is why the standard has exactly one, and why every command must be copied from the repository rather than invented.

## 5. Less to process

Cognitive load theory separates useful effort from the effort spent on presentation that gets in the way (Sweller, 1988). Badges, banners, feature matrices, and three stacked taglines are the second kind: a reader has to spend attention deciding what to ignore.

The smallest version of a README is usually the one that communicates the most per word.

## What this standard is not

It is not a controlled experiment. Nobody has measured whether this exact layout beats another one on adoption, issue quality, or time to first run. It is a synthesis of the research above plus what we observed across a couple of dozen real repositories while applying it.

If you run that study, or you have a README that contradicts this, open an issue. The standard should change when the evidence does.

## Sources

1. Prana, G. A. A., Treude, C., Thung, F., Atapattu, T., Lo, D. *Categorizing the Content of GitHub README Files.* Empirical Software Engineering 24, 1293-1327 (2019). [doi:10.1007/s10664-018-9660-3](https://doi.org/10.1007/s10664-018-9660-3) · [arXiv:1802.06997](https://arxiv.org/abs/1802.06997)
2. Nielsen, J. *F-Shaped Pattern For Reading Web Content (Original Study).* Nielsen Norman Group (2006). [nngroup.com](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content-discovered/) · Follow-up: Pernice, K. (2017). [nngroup.com](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/)
3. Nielsen, J. *Progressive Disclosure.* Nielsen Norman Group (2006). [nngroup.com](https://www.nngroup.com/articles/progressive-disclosure/)
4. Google for Developers. *Organizing large documents: disclose information progressively.* Technical Writing course. [developers.google.com](https://developers.google.com/tech-writing/two/large-docs)
5. *Non-Linear Software Documentation with Interactive Code Examples* (the Casdoc study). ACM Transactions on Software Engineering and Methodology (2025). [doi:10.1145/3702976](https://doi.org/10.1145/3702976)
6. Carroll, J. M., Smith-Kerker, P. L., Ford, J. R., Mazur-Rimetz, S. A. *The Minimal Manual.* Human-Computer Interaction 3(2) (1988).
7. Meng, M., Steinhardt, S., Schubert, A. *Optimizing API Documentation.* ACM SIGDOC (2020). [doi:10.1145/3380851.3416759](https://doi.org/10.1145/3380851.3416759)
8. Sweller, J. *Cognitive Load During Problem Solving: Effects on Learning.* Cognitive Science 12(2), 257-285 (1988).
