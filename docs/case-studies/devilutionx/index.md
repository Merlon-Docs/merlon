# DevilutionX documentation edition

<!-- merlon-paths: illustrative -->

> **Status: in progress.** The DevilutionX edition is still under way: the work lives on the [`claude/project-thread-0ecfhv`](https://github.com/betsalel-williamson/DevilutionX/tree/claude%2Fproject-thread-0ecfhv) branch, 20 commits ahead of `master`, and its pull request [#1](https://github.com/betsalel-williamson/DevilutionX/pull/1) is open, not merged. Every figure here is an interim reading, taken on 2026-12-19 from that branch at commit `c0b14a88`, and will change as the work goes on. The published site is the edition's rendered preview. Nothing on this page is a final result.

Sources: the [`claude/project-thread-0ecfhv`](https://github.com/betsalel-williamson/DevilutionX/tree/claude%2Fproject-thread-0ecfhv) branch of [betsalel-williamson/DevilutionX](https://github.com/betsalel-williamson/DevilutionX) — its [`docs/` shards](https://github.com/betsalel-williamson/DevilutionX/tree/claude%2Fproject-thread-0ecfhv/docs), [work log](https://betsalel-williamson.github.io/DevilutionX/work-log/), errata and `docs/merlon.config.json` — is the source of truth, with [pull request #1](https://github.com/betsalel-williamson/DevilutionX/pull/1) open against `master`; the figures on the published site at <https://betsalel-williamson.github.io/DevilutionX/> are that branch rendered as a preview. This is an unofficial edition, not the Diasurgical project's own site.

[DevilutionX](https://github.com/diasurgical/devilutionX) is the open-source port of Diablo and Hellfire to modern systems; the game, its code and its original documentation are the work of [Diasurgical](https://github.com/diasurgical) and its contributors. A fork is building an unofficial edition of that documentation as Merlon Docs shards on the `claude/project-thread-0ecfhv` branch, with pull request [#1](https://github.com/betsalel-williamson/DevilutionX/pull/1) open, and publishes a preview at <https://betsalel-williamson.github.io/DevilutionX/>. The old docs were a few long Markdown files; this edition splits them into small shards, one subject each, adds what was never written down, and checks the result in CI.

A coding agent did the writing with the Merlon Docs Agent Skill, against the upstream code.

| Measure                                 | So far                                     | Source                                                                                         |
| --------------------------------------- | ------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| Markdown files                          | 22 → 164 (old docs to shards)              | [Doc stats](https://betsalel-williamson.github.io/DevilutionX/work-log/doc-stats/), totals row |
| Median page                             | 333 tokens (o200k), against 506 before     | [Doc stats](https://betsalel-williamson.github.io/DevilutionX/work-log/doc-stats/)             |
| Largest page                            | 2,936 tokens (o200k), against 6,531 before | [Doc stats](https://betsalel-williamson.github.io/DevilutionX/work-log/doc-stats/)             |
| Reference pages generated from the code | 23, checked in CI                          | [Doc stats](https://betsalel-williamson.github.io/DevilutionX/work-log/doc-stats/)             |
| Old-docs units reviewed and moved       | 26                                         | [Work log](https://betsalel-williamson.github.io/DevilutionX/work-log/)                        |
| Mistakes found in the old docs          | 5, each with a file-and-line check         | [Errata](https://betsalel-williamson.github.io/DevilutionX/work-log/errata/)                   |
| Words of documentation                  | 9,659 → 41,687                             | [Doc stats](https://betsalel-williamson.github.io/DevilutionX/work-log/doc-stats/), totals row |

**Caveats:** the work isn't finished, and these figures will change. This is one project — a single agent session on one fork, whose editor also maintains Merlon Docs — so the figures describe this edition only and support at most a [Tier B claim](../../features/system/benefit-claims-and-evidence.md#figures-from-records-and-studies), never a general outcome. Every figure is read from the edition's own work log on the branch, which recomputes it with `site/scripts/doc-sizes.py`, `npm run stats` and `npm run errata`; the agent-session cost figures come from that session's report and can't be recomputed from the repository.

[How the DevilutionX edition was built](./process.md) covers the process and [What the DevilutionX edition produced](./outcomes.md) the outcomes.
