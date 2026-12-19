# How the DevilutionX edition was built

<!-- merlon-paths: illustrative -->

> **Status: in progress.** The DevilutionX edition is still under way: the work lives on the [`claude/project-thread-0ecfhv`](https://github.com/betsalel-williamson/DevilutionX/tree/claude%2Fproject-thread-0ecfhv) branch, 20 commits ahead of `master`, and its pull request [#1](https://github.com/betsalel-williamson/DevilutionX/pull/1) is open, not merged. Every figure here is an interim reading, taken on 2026-12-19 from that branch at commit `c0b14a88`, and will change as the work goes on. The published site is the edition's rendered preview. Nothing on this page is a final result.

The edition runs on the [`claude/project-thread-0ecfhv`](https://github.com/betsalel-williamson/DevilutionX/tree/claude%2Fproject-thread-0ecfhv) branch of the fork, under open pull request [#1](https://github.com/betsalel-williamson/DevilutionX/pull/1), and started from the docs at upstream commit [`080011e`](https://github.com/diasurgical/devilutionX/tree/080011e4c8ae82d07c943fa92561e26d920cae28/docs) — 22 Markdown files, 9,659 words — in a fork of [diasurgical/devilutionX](https://github.com/diasurgical/devilutionX). A coding agent using the Merlon Docs Agent Skill did the writing and checking against the code.

## Split the old files into shards

The 22 files went to 164 shards, one subject each, in six guides: a features guide, a player guide, a contributor guide, a new modder guide, a glossary, and this work log. The fork's [Doc stats](https://betsalel-williamson.github.io/DevilutionX/work-log/doc-stats/) table records which old file each guide started from, and its file and word counts before and after. 10 commits on the branch changed shards; the first wrote the guides and glossary as shards in one pass (144 files), and later commits split the modder guide from the player guide, added the code's architecture as Mermaid diagrams, and linked code names in the prose to the code. `docs/merlon.config.json` lists the guides and names a root for each, so `merlon check` reads the whole shard tree as one set. The old docs were then marked ready to archive after review.

## Generate the reference pages from the code

23 reference pages are generated from the C++ source rather than written by hand, so they can't drift from it: 82 settings with each key's menu label, default and values; 64 keyboard and 68 controller actions with their default bindings; and 232 Lua API members. The site's checks fail when a generated page is out of date with the code. 8 of the Lua API members have no description in the code yet, so their rows stand empty.

## Record every change, and every finding

Mistakes found in the old docs get a row in `docs/appendix/errata.csv` with the [evidence check](../../glossary/evidence-check.md): the claim as printed, the files and lines opened to check it, a quote of what they say, a verdict with its confidence, and what would have been concluded one step earlier. So far there are 5 rows, all `original-error`, each naming the commit that made the change and the pull request that reviewed it. Problems in the code that aren't documentation errors go to [Code findings](https://betsalel-williamson.github.io/DevilutionX/work-log/code-findings/) instead — 6 so far — and the pages describe the code as it behaves, not as the findings say it should. None has been reported upstream; that waits for the owner's go-ahead. Every unit of the old docs has a row in `site/data/migration-units.csv` naming the shards it became and the pull request that reviewed it; 26 units are recorded.

## Keep the figures recomputable

The token and word counts on the site come from `site/scripts/doc-sizes.py`, which reads every Markdown file whole in four tokenizers (OpenAI o200k, Llama 3, Gemma 3, Claude legacy), with each tokenizer's version or SHA-256 published so anyone can run `python3 -I site/scripts/doc-sizes.py TOKDIR` and reproduce them. The agent session's usage figures are kept in `site/data/session/`, nothing personal. [Token costs in detail](https://betsalel-williamson.github.io/DevilutionX/work-log/token-costs/) says how each figure is made.

## Build the site

The site is Astro Starlight, generated from the shards, deployed from the working branch as a preview and from `master` once pull request [#1](https://github.com/betsalel-williamson/DevilutionX/pull/1) merges, so a reviewer can read each change before it lands. Diagrams are Mermaid, drawn in the browser from `mermaid` blocks in the shards. It is an unofficial edition: no game art, no Blizzard logos, and a standing note that it is not the Diasurgical project's own site.
