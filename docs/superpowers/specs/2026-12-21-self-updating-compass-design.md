# Self-updating AI Governance Compass: design

Date: 21 December 2026. Status: awaiting approval.

## Why

The tool is a public piece of work that carries its author's name. It should build a reputation for accurate, current work on EU and UK AI governance. Its legal content was last updated in June 2026 and several self-assessment results are wrong.

## Goals

1. Every legal statement and assessment result is correct and traceable to a source.
2. News and deadline statuses stay current with no work from the maintainer.
3. A change in a watched official source produces a note on GitHub within a week.
4. Acting on a note is short: open the repo in Claude Code, say "handle the open update note", review, approve.
5. Running it costs nothing.

## Not in scope

Payments, accounts, a backend, AI in the scheduled job, a visual redesign, and saving or exporting assessment results.

## Must not happen

- Legal content changes on the live site without the maintainer approving it.
- The watcher stops working and the silence looks like "nothing changed".
- The site claims something is verified when it was only watched.

## Constraints

- React 18, Vite 5 and CSS Modules stay. Hosting stays on GitHub Pages; the repo stays public. No new runtime dependencies.
- EUR-Lex web pages return an empty bot-check response to scripts. The EU Publications Office data service (SPARQL and `publications.europa.eu/resource/...`) works.
- ICO and Ofcom pages return 403 to scripts.
- GitHub disables scheduled workflows in a public repo after 60 days without repository activity.
- These access results were measured from the maintainer's computer. GitHub's servers may be treated differently.

## Approaches

| Approach | Trade-off | Decision |
|---|---|---|
| 1. Job watches and reminds; maintainer edits, with Claude Code's help | Nothing wrong can publish itself; edits take a session | **Chosen** |
| 2. Job also drafts edits with a free AI model | Less work; free limits can change and drafts can be wrong | Not now. Can be added on top of 1 |
| 3. AI edits publish without review | No work; one wrong deadline damages trust | Rejected |

## Part 1: correct the content (ships first, on its own)

### Facts live in data

All dates, obligations, penalties, legal summaries and timeline entries move out of components into `src/data/`. Each has a source URL and a `lastChecked` date. Timeline status ("in force", "next deadline", "future") and "Where we are now" are computed from ISO dates in the browser. The site shows no hand-typed "as of" month.

Before entry, each fact is checked against the official text. Anything that cannot be checked is labelled unverified. The maintainer sees a list of every changed legal statement before it is deployed.

Known items to correct:

- Digital Omnibus is law (Regulation (EU) 2026/1744, in force 27 July 2026), with its new high-risk dates, its new Article 5 bans (apply from 2 December 2026) and its other amendments.
- The four corrigenda to Regulation 2024/1689 are reviewed for anything the site states.
- UK: GDPR Article 22 was replaced by Articles 22A–22D; the AI Bill status; the Data (Use and Access) Act commencement; any change of regulator for data protection.
- The DUAA link points to `ukpga/2025/9` (a Church of Scotland Act). The correct Act is `ukpga/2025/18`.
- The empty "Annex I Products" tab gets its data.
- Ofcom is listed twice.
- Claims that no data goes to third parties and that there are no external calls are made true by Part 2, or removed until then.
- The About page says each comparison row is labelled by isomorphism type. It is not; the sentence is corrected.
- README counts and "as of" date.

### Self-assessment

The rules move into a plain function, separate from the screen, with tests using Node's built-in `node:test`.

- "Unsure" never counts as "No". The result says the obligation may apply and names the question to resolve.
- Obligations are cumulative: transparency duties show alongside high-risk ones.
- "Minimal risk" shows only when nothing else applies, including Annex I, and nothing is unsure.
- Answers to locked questions are ignored.
- The role answer decides which duties show: provider, deployer, or both. Researchers see both.
- EU-only results, including prohibited practices, show only when the EU is selected.
- Questions are added for the two new bans.
- Dates in results come from the same data as the timeline.

### Smaller changes

- Each tab gets its own link (`#/assess`, `#/timeline`), and the browser's back button works.
- Licence: add a `LICENSE` file. From this change on, new code is all rights reserved and new written content is CC BY-NC 4.0. It states that earlier versions remain MIT and CC BY 4.0. The photo is excluded from both.

## Part 2: keep it current

One GitHub Actions workflow runs every Monday and can be started by hand. It:

1. Fetches news from the Commission's RSS feed (filtered to AI) and GOV.UK, and saves it as a data file. This replaces the browser proxy and the hand-curated news list.
2. Checks the watched sources against what it saw last time:
   - EU Publications Office: new amendments or corrigenda to the AI Act and to the Omnibus.
   - Commission AI Act page and AI Act Service Desk.
   - legislation.gov.uk: the Data (Use and Access) Act, the Online Safety Act, and new legislation mentioning AI.
   - GOV.UK: AI regulation publications.
3. Opens an issue labelled `update` for each changed source, with the link and what changed. It adds to an open issue instead of opening a duplicate. Cosmetic page changes should not raise one.
4. Commits the news and watch state, which should also count as repository activity against the 60-day limit. The builder confirms this.
5. Builds, tests and deploys. If tests fail, the live site stays as it was.

Failure handling:

- A source that fails two runs in a row raises an issue naming it. A failed fetch never overwrites the last good data.
- ICO and Ofcom cannot be watched. Once a quarter the job opens an issue listing them, plus every fact not checked for six months.

### What visitors see

- The Updates tab has two parts: **What changed** (one entry for each approved legal edit) and **News** (automatic headlines).
- A line with the date of the last automatic check, and each section's `lastChecked` date. The wording keeps "checked automatically" apart from "verified by a person".

### Maintenance routine

A `CLAUDE.md` in the repo tells any future session what "handle the open update note" means: read the issue with `gh`, read the official source, edit the data, add a "What changed" entry, run tests, show the diff, and push only after approval.

### One-time setup

GitHub Pages' source is switched from the `gh-pages` branch to GitHub Actions.

## Done when

- The assessment tests cover each rule above and pass.
- A manual workflow run on GitHub fetches every listed source, or reports which ones it cannot.
- A deliberately altered watch state produces one issue, and a second run produces no duplicate.
- The live site shows no stale hand-typed dates.

## Left to the builder

File layout, data format, how page text is compared, and the test cases' wording.
