# What the DevilutionX edition produced

<!-- merlon-paths: illustrative -->

> **Status: in progress.** The DevilutionX edition is still under way: the work lives on the [`claude/project-thread-0ecfhv`](https://github.com/betsalel-williamson/DevilutionX/tree/claude%2Fproject-thread-0ecfhv) branch, 20 commits ahead of `master`, and its pull request [#1](https://github.com/betsalel-williamson/DevilutionX/pull/1) is open, not merged. Every figure here is an interim reading, taken on 2026-12-19 from that branch at commit `c0b14a88`, and will change as the work goes on. The published site is the edition's rendered preview. Nothing on this page is a final result.

## The edition so far, sharded

The branch's docs render at <https://betsalel-williamson.github.io/DevilutionX/> as 164 Markdown shards against the 22 files it started from, 41,687 words against 9,659: a features guide (12 files), a player guide (55), a contributor guide (56), a new modder guide (21), a glossary (15) and this work log (5). Of the new pages, 23 — 14,709 o200k tokens — are generated from the code, so they can't drift from it.

## Pages got smaller; the set got bigger

The median page is 333 o200k tokens, against 506 in the old docs; the largest is 2,936, against 6,531. All 164 pages together are 73,563 o200k tokens — more than the 21,286 of the old docs, because the edition documents what the old docs left out — but no one has to load all of it at once. Compiled into one file the set would be 81,067 o200k tokens.

What one question costs to load changed most (o200k tokens, from [Doc stats](https://betsalel-williamson.github.io/DevilutionX/work-log/doc-stats/)):

| Question                                          | Before         | Now |
| ------------------------------------------------- | -------------- | --- |
| How do I build on Linux?                          | 6,531          | 387 |
| How do I install the game on a Nintendo Switch?   | 3,362          | 166 |
| What does each audio setting do?                  | not documented | 626 |
| Which Lua functions can a mod call on the player? | not documented | 551 |
| How do I run the tests?                           | not documented | 794 |

## Reference the code can't drift from

The generated pages cover 82 settings, each with its key, menu label, default and values; 64 keyboard and 68 controller actions with their default bindings; and 232 Lua API members, of which 8 have no description in the code yet.

## Five mistakes in the old docs, each with a check

The [errata](https://betsalel-williamson.github.io/DevilutionX/work-log/errata/) records 5 `original-error` rows, each with a file-and-line check, all with verdict `matches` at high confidence: `-f` and `-n` are parsed outside `#ifdef _DEBUG` in `Source/diablo.cpp` though `docs/debug.md` called them debug-build parameters; the debug-monster hotkeys are V and Shift+V (`Source/diablo.cpp`), not `m` and `M`; debug commands run in the Lua console, not the chat; three 3DS settings in `docs/manual/platforms/3ds.md` no longer exist in `Source/options.cpp`; and `docs/installing.md:193` tells Wii users to copy files to a folder spelled `deviltuionx`.

## Six findings in the code

The docs review turned up 6 problems in the code, recorded as [Code findings](https://betsalel-williamson.github.io/DevilutionX/work-log/code-findings/) with file-and-line links to upstream `080011e`. They aren't documentation errors, so they have no errata rows: a comment in `Source/mods/mod_identity.h:42` says a default save extension is `"msv"` where `Source/pfile.cpp:77` falls back to `"sv"`; `SatisfiesRequiredIdentifier` is never called, so multiplayer doesn't check that players run the same mods; loose mod folders and mod archives win in opposite precedence orders; `--help` prints an empty "Hellfire options:" heading; the Lua functions listed in Doc stats have no description in the code; and `Translations/glossary.md` still describes the old `%s`/`%i` format codes where the code moved to `{}` placeholders. None has been reported upstream yet.

## What the session cost

The single agent session that wrote the edition reported $38.57: 299.8K output tokens and 127.2M input tokens, 99.3% of input served from the prompt cache — about $0.24 per shard across 164 shards, and 7.2 output tokens per word of docs, an upper bound because output also covers code, commands and messages. These figures come from the session's own report and can't be recomputed from the repository; the Claude-legacy tokenizer column in the cost tables is an estimate, since Anthropic publishes an open tokenizer only for older models.

Back in Merlon Docs, the [ncurses case study](../ncurses/outcomes.md#changes-back-in-merlon-docs) records the gaps that trial found and shipped; this edition is the second project run through the same skill.
