# Self-updating AI Governance Compass Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Correct the site's legal content and assessment (Release 1), then keep it current with a free weekly watcher that raises GitHub issues (Release 2).

**Architecture:** Facts live in `src/data/` as plain ES modules, logic in `src/lib/` as pure functions that Node can test without a browser, and components only render. A Node script run by GitHub Actions fetches news, compares watched official sources with saved state, opens issues, commits, and deploys.

**Tech Stack:** React 18, Vite 5, CSS Modules, `node:test`, GitHub Actions, GitHub Pages, `gh` CLI. No new dependencies.

**Spec:** `docs/superpowers/specs/2026-12-21-self-updating-compass-design.md`

## Global Constraints

- No new runtime or dev dependencies. No payments, accounts, backend, AI in the scheduled job, visual redesign, or result export.
- Legal content never reaches the live site without the maintainer approving the change.
- The site never presents "watched automatically" as "verified by a person".
- Every entry in a data array has `source` (https URL) and `lastChecked` (`YYYY-MM-DD`). An entry that could not be checked has `verified: false` and the UI labels it "Unverified".
- Components contain no legal summaries, obligations, penalties or dates.
- Modules under `src/data/` and `src/lib/` use explicit `.js` import extensions and import no CSS, JSX or JSON, so `node --test` can load them.
- This folder is inside Google Drive: never run `npm install` here. Tests need no install (`node --test`). To build or preview, copy the repo to the scratchpad and run `npm ci` there.
- Work on branch `revamp`. Commit per task. Push or merge only when the maintainer says so.

## Review Focus

1. A watched source answers 200 with a bot-check or near-empty page: counts as a failure, never as a change (Task 10).
2. The assessment with nothing meaningful answered: never says "minimal risk" (Task 2).
3. Feed titles containing `@names`, markdown or HTML: nobody is notified and it shows as text (Task 10).
4. A news feed returns nothing: the previous headlines stay (Task 10).
5. An unknown or malformed address such as `#/nope`: the Overview opens (Task 7).

## Reading official sources

EUR-Lex web pages block scripts. Use the Publications Office (CELEX `32024R1689` = AI Act, `32026R1744` = Omnibus):

```bash
curl -L -H "Accept: application/xhtml+xml" -H "Accept-Language: eng" http://publications.europa.eu/resource/celex/32024R1689
```

UK law: `https://www.legislation.gov.uk/ukpga/2025/18/contents/data.xml`. UK government pages: `https://www.gov.uk/api/content/<path>`.

## Legal facts already checked (21 December 2026, against the official texts)

These are settled. Use them as written.

**Dates** (Omnibus; Art. 113 as amended): prohibitions and AI literacy `2025-02-02`; GPAI `2025-08-02`; Art. 50 transparency `2026-08-02`; new bans Art. 5(1)(ba),(bb) `2026-12-02`; Art. 50(2) for systems on the market before 2 Aug 2026 `2026-12-02`; national sandboxes `2027-08-02`; Annex III high-risk `2027-12-02`; Cyber Resilience Act `2027-12-11`; Annex I high-risk `2028-08-02`; public-authority legacy high-risk `2030-08-02`; large-scale IT systems (Art. 111(1)) `2030-12-31`.

**Errors in the current site and the correct position**

| Site says | Correct |
|---|---|
| Social scoring ban applies to public authorities | Art. 5(1)(c) applies to anyone |
| Machinery, vehicles, aviation, rail, marine get the full high-risk duties | These are Annex I **Section B**: only Art. 6(1), 60a and 102–112 apply; requirements come through the sector law. The Omnibus moved machinery from Section A to B |
| Deepfake labelling is a provider duty | Provider: tell people they are talking to AI (50(1)), machine-readable marking (50(2)). Deployer: inform people exposed to emotion recognition or biometric categorisation (50(3)), disclose deepfakes and public-interest text (50(4)) |
| Systemic-risk incidents reported within 2 weeks | Art. 55(1)(c): "without undue delay". The 2-week limit is for notifying that the threshold is met (Art. 52(1)) |
| Fundamental rights impact assessment is for public authorities | Art. 27(1): public-law bodies, private providers of public services, and deployers of Annex III 5(b) credit and 5(c) life/health insurance systems; not Annex III point 2 |
| AI literacy: "ensure" | Art. 4 as replaced: "take measures to support" |
| "Digital Omnibus pending" | Regulation (EU) 2026/1744, signed 8 July 2026, published 24 July, in force 27 July 2026 |

**Other Omnibus changes to reflect where relevant:** "safety component" narrowed (Art. 3(14), 6(1a)–(1c)); new Art. 4a (bias detection with special-category data), Art. 10(5) deleted; simplified treatment extended to small mid-caps (SMCs), with the lower fine cap (99(6a)); AI Office exclusive supervision of certain GPAI-based systems and very large platforms (Art. 75).

**Other Act points:** Annex III point 2 covers critical digital infrastructure, road traffic, and water, gas, heating or electricity supply. Point 5(c) covers life and health insurance only. Point 8(b) covers influencing elections and referendums. Art. 6(3) exempts some Annex III systems with no significant risk, never ones that profile people.

**UK:** DSIT was split during 2026 (GOV.UK marks it `split`; successors: Department for Business, Innovation, Science and Trade, Cabinet Office, DCMS). The DUAA is `ukpga/2025/18`, not `2025/9`.

---

## File Structure

| File | Responsibility |
|---|---|
| `src/data/dates.js` | Key dates |
| `src/data/questions.js` | Assessment questions |
| `src/data/results.js` | Assessment result text |
| `src/data/governance.js` | EU, UK and comparison content (existing) |
| `src/data/timeline.js` | EU and UK milestones |
| `src/data/changelog.js` | "What changed" entries |
| `src/lib/dates.js` | Date formatting and status |
| `src/lib/assess.js` | Assessment rules |
| `src/lib/route.js` | Address to tab |
| `scripts/watch/lib.js` | Pure watcher logic |
| `scripts/watch/sources.js` | Watched sources and news feeds |
| `scripts/watch/run.js` | Fetching, files, issues |
| `.github/workflows/watch.yml` | Schedule, test, build, deploy |
| `tests/*.test.js` | `node:test` tests |

---

# Release 1: correct the content

### Task 1: Test runner and dates

**Files:**
- Create: `src/data/dates.js`, `src/lib/dates.js`, `tests/dates.test.js`
- Modify: `package.json` (add `"test": "node --test"`)

**Interfaces:**
- Produces: `DATES` with keys `prohibitions, gpai, transparency, newBans, markingGrace, sandboxes, annexIII, cra, annexI, publicAuthorities, largeScaleIT` (ISO strings); `todayISO(now = new Date()): string`; `formatDate(iso: string): string`; `withStatus(milestones: {date}[], today: string): (milestone & {status: 'done'|'next'|'future'})[]`, sorted by date; `latestChecked(entries: {lastChecked}[]): string` (newest date).

- [ ] **Step 1:** `git checkout -b revamp`, then commit the spec and this plan.
- [ ] **Step 2: Write the failing tests**

```js
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { todayISO, formatDate, withStatus, latestChecked } from '../src/lib/dates.js'

const list = [{ date: '2028-08-02' }, { date: '2025-02-02' }, { date: '2027-12-02' }, { date: '2027-12-02' }]

test('sorts and marks done, next and future', () => {
  assert.deepEqual(withStatus(list, '2026-12-21').map(m => m.status), ['done', 'next', 'next', 'future'])
})
test('a deadline dated today is in force', () => {
  assert.equal(withStatus(list, '2027-12-02')[1].status, 'done')
})
test('newest check date', () => assert.equal(latestChecked([{ lastChecked: '2026-12-21' }, { lastChecked: '2027-01-04' }]), '2027-01-04'))
test('formats a date', () => assert.equal(formatDate('2027-12-02'), '2 Dec 2027'))
test('uses the local calendar day', () => assert.equal(todayISO(new Date(2027, 0, 1, 0, 30)), '2027-01-01'))
```

- [ ] **Step 3:** Run `node --test`. Expected: FAIL, module not found.
- [ ] **Step 4:** Implement both files. `formatDate` uses a fixed month array, not locale formatting.
- [ ] **Step 5:** Run `node --test`. Expected: 5 pass.
- [ ] **Step 6:** Commit `test: add date logic and test runner`.

### Task 2: Assessment rules

**Files:**
- Create: `src/data/questions.js`, `src/lib/assess.js`, `tests/assess.test.js`

**Interfaces:**
- Produces: `QUESTIONS` (same shape as the array in `Assessment.jsx:28-242`); `isDisabled(q, answers): boolean`; `liveAnswers(answers): object` (drops answers to locked questions, including ones locked because a parent was dropped); `assess(answers)` returning `{ eu, uk, duties: {provider, deployer}, findings: {id, status: 'applies'|'maybe', questions: string[], open?: boolean}[], unsure: string[], outOfScope, minimal }`.
- Finding ids: `prohibited, high_annex3, high_annex1a, high_annex1b, transparency, gpai, gpai_systemic, uk_workplace, uk_platform`.

**Questions:** move the existing ones, then:
- `q_prohibited_3`: drop "by public authorities" from text and definition.
- Add `q_prohibited_8` (intimate imagery of an identifiable person without consent) and `q_prohibited_9` (child sexual abuse material). Both ask whether that output is the intended purpose, or reasonably foreseeable without adequate safeguards (Art. 5(1a)).
- Replace `q_high_7` with `q_annex1a` (medical devices, in-vitro diagnostics, toys, lifts, radio, pressure equipment, PPE, cableways, gas appliances, recreational craft, explosive-atmosphere equipment) and `q_annex1b` (machinery, motor, agricultural and two/three-wheel vehicles, rail, marine equipment, civil aviation).
- `q_high_4` uses the Annex III point 2 wording; `q_high_3` says "life or health insurance"; `q_high_5` adds influencing elections or referendums.
- `q_limited_1` chat interaction (50(1)); `q_limited_2` generates synthetic content (50(2)); add `q_limited_3` publishes deepfakes or public-interest text (50(4)) and `q_limited_4` exposes people to emotion recognition or biometric categorisation (50(3)).
- `q_gpai_2` and `q_gpai_open` depend on `q_gpai_1` being `yes` or `unsure`.

**Rules:**
- A finding is `applies` if any of its questions is `yes`, else `maybe` if any is `unsure`, else absent. It is capped at `maybe` when its parent (`q_is_ai`, or `q_gpai_1`) is `unsure`.
- EU findings exist only when the EU is selected. UK findings only when the UK is.
- Findings accumulate. `gpai` is omitted when `gpai_systemic` is `applies`. `open` is true only when `q_gpai_open` is `yes`.
- `duties`: provider, deployer, or both; `both` and `researcher` give both.
- `outOfScope`: `q_is_ai === 'no'`. `minimal`: EU selected, `q_is_ai === 'yes'`, and no EU finding.

- [ ] **Step 1: Write the failing tests**

```js
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { assess } from '../src/lib/assess.js'

const base = { q_role: 'provider', q_jurisdiction: ['eu'], q_is_ai: 'yes' }
const got = extra => assess({ ...base, ...extra }).findings.map(f => `${f.id}:${f.status}`)

test('unsure is never no', () => {
  assert.deepEqual(got({ q_high_1: 'unsure' }), ['high_annex3:maybe'])
  assert.equal(assess({ ...base, q_high_1: 'unsure' }).minimal, false)
})
test('transparency shows with high risk', () =>
  assert.deepEqual(got({ q_high_1: 'yes', q_limited_1: 'yes' }), ['high_annex3:applies', 'transparency:applies']))
test('Annex I is not minimal', () => {
  assert.deepEqual(got({ q_annex1b: 'yes' }), ['high_annex1b:applies'])
  assert.equal(assess({ ...base, q_annex1b: 'yes' }).minimal, false)
})
test('locked answers are ignored', () => {
  assert.deepEqual(got({ q_is_ai: 'no', q_prohibited_1: 'yes' }), [])
  assert.equal(assess({ ...base, q_is_ai: 'no' }).outOfScope, true)
  assert.deepEqual(got({ q_gpai_1: 'no', q_gpai_2: 'yes' }), [])
  assert.deepEqual(got({ q_uk_platform: 'yes' }), [])
})
test('an unsure parent caps the finding', () => {
  assert.deepEqual(got({ q_is_ai: 'unsure', q_prohibited_1: 'yes' }), ['prohibited:maybe'])
  assert.deepEqual(got({ q_gpai_1: 'unsure', q_gpai_2: 'yes' }), ['gpai:maybe', 'gpai_systemic:maybe'])
})
test('new bans are prohibited', () => assert.deepEqual(got({ q_prohibited_8: 'yes' }), ['prohibited:applies']))
test('EU results need the EU', () => assert.deepEqual(got({ q_jurisdiction: ['uk'], q_prohibited_1: 'yes' }), []))
test('role picks the duties', () => {
  assert.deepEqual(assess({ ...base, q_role: 'deployer' }).duties, { provider: false, deployer: true })
  assert.deepEqual(assess({ ...base, q_role: 'researcher' }).duties, { provider: true, deployer: true })
})
test('all clear is minimal; nothing answered is not', () => {
  assert.equal(assess(base).minimal, true)
  assert.equal(assess({}).minimal, false)
})
```

- [ ] **Step 2:** Run `node --test`. Expected: FAIL.
- [ ] **Step 3:** Implement. Findings are returned in the id order listed above.
- [ ] **Step 4:** Run `node --test`. Expected: all pass.
- [ ] **Step 5:** Commit `feat: assessment rules as tested functions`.

### Task 3: Assessment screen

**Files:**
- Create: `src/data/results.js`, `tests/results.test.js`
- Modify: `src/components/Assessment.jsx`, `Assessment.module.css`, `src/data/governance.js` (delete the unused `ASSESSMENT_QUESTIONS`)

**Interfaces:**
- Consumes: `QUESTIONS`, `isDisabled`, `assess`, `DATES`, `formatDate`.
- Produces: `RESULT_CARDS`, keyed by finding id plus `minimal`: `{ title, body?, provider?: string[], deployer?: string[], byQuestion?: {[qid]: string}, penalty?, dateKey?, links: {label, url}[], source, lastChecked }`. `UK_STEPS_SHORT` and `RESOURCES` for the two existing lists.

Card text comes from the current JSX, corrected by the facts table. `high_annex3` notes Art. 6(3) and that systems already on the market are caught only if significantly changed (Art. 111(2)). `minimal` mentions that Art. 4 literacy still applies. `transparency` uses `byQuestion`, naming the duty holder.

- [ ] **Step 1: Write the failing test**

```js
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { RESULT_CARDS } from '../src/data/results.js'
import { DATES } from '../src/data/dates.js'

test('every finding has a sourced card', () => {
  for (const id of ['prohibited','high_annex3','high_annex1a','high_annex1b','transparency','gpai','gpai_systemic','uk_workplace','uk_platform','minimal']) {
    const c = RESULT_CARDS[id]
    assert.ok(c.title && c.source.startsWith('https://'), id)
    assert.match(c.lastChecked, /^\d{4}-\d{2}-\d{2}$/, id)
    if (c.dateKey) assert.ok(DATES[c.dateKey], id)
  }
})
```

- [ ] **Step 2:** Run `node --test`. Expected: FAIL.
- [ ] **Step 3:** Write `results.js`, and make `Assessment.jsx` render `assess(answers)`: one card per finding; `maybe` findings are headed "May apply" and list the text of the unsure questions; high-risk lists follow `duties`; the deadline is `formatDate(DATES[dateKey])`, or "In force" once past.
- [ ] **Step 4:** Run `node --test`. Expected: pass.
- [ ] **Step 5:** Build and preview in a scratchpad copy. Answer "Unsure" to everything: no "Minimal" card appears. Choose Deployer and one employment "Yes": only deployer duties show.
- [ ] **Step 6:** Commit `fix: assessment results`.

### Task 4: EU content

**Files:**
- Modify: `src/data/governance.js` (`EU_RISK_TIERS`, `GPAI_TIERS`, `EU_ROLES`), `EURiskExplorer.jsx`, `GPAIExplorer.jsx`
- Create: `tests/data.test.js`

**Interfaces:**
- Produces: `EU_RISK_TIERS` high tier gains `examples: string[]` and `annexI: {section: 'A'|'B', sector, law, examples: string[]}[]`; `VALUE_CHAIN` export; `source` and `lastChecked` on every entry.

- [ ] **Step 1: Write the failing test**

```js
import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as g from '../src/data/governance.js'

export const checkSourced = (name, list) => {
  for (const e of list) {
    assert.ok(e.source?.startsWith('https://'), `${name}: source`)
    assert.match(e.lastChecked ?? '', /^\d{4}-\d{2}-\d{2}$/, `${name}: lastChecked`)
  }
}
test('EU entries are sourced', () => {
  for (const n of ['EU_RISK_TIERS', 'GPAI_TIERS', 'EU_ROLES', 'VALUE_CHAIN']) checkSourced(n, g[n])
})
test('Annex I has both sections and machinery is in B', () => {
  const a = g.EU_RISK_TIERS.find(t => t.id === 'high').annexI
  assert.ok(a.some(x => x.section === 'A'))
  assert.equal(a.find(x => /machinery/i.test(x.sector)).section, 'B')
})
```

- [ ] **Step 2:** Run `node --test`. Expected: FAIL.
- [ ] **Step 3:** Apply the facts table to the three arrays, add the two new bans with their date, move every hand-written list and legal paragraph out of both components, and add the Section A / Section B explanation to the Annex I view. Check every remaining sentence against the official text before setting `lastChecked`.
- [ ] **Step 4:** Run `node --test`. Expected: pass. Check the Annex I tab in the preview.
- [ ] **Step 5:** Commit `fix: EU content after the Digital Omnibus`.

### Task 5: Timeline

**Files:**
- Create: `src/data/timeline.js`
- Modify: `src/components/Timeline.jsx`, `Timeline.module.css`, `governance.js` (remove `EU_TIMELINE`), `tests/data.test.js`

**Interfaces:**
- Consumes: `DATES`, `withStatus`, `todayISO`, `formatDate`.
- Produces: `EU_MILESTONES`, `UK_MILESTONES`: `{date, display?, label, detail, source, lastChecked}[]`.

- [ ] **Step 1: Add the failing test**

```js
import { EU_MILESTONES, UK_MILESTONES } from '../src/data/timeline.js'
test('milestones are dated and sourced', () => {
  for (const [n, l] of [['EU', EU_MILESTONES], ['UK', UK_MILESTONES]]) {
    checkSourced(n, l)
    for (const m of l) assert.match(m.date, /^\d{4}-\d{2}-\d{2}$/, m.label)
  }
  assert.ok(EU_MILESTONES.some(m => m.date === '2028-08-02'))
})
```

- [ ] **Step 2:** Run `node --test`. Expected: FAIL.
- [ ] **Step 3:** Fill the data (EU from the dates above plus entry into force `2024-08-01`; UK from `Timeline.jsx`, each verified, "Ongoing" and "expected" items dropped). Render both with `withStatus`; "Where we are now" is generated from it with today's date; delete the Omnibus banner.
- [ ] **Step 4:** Run `node --test`. Expected: pass. Preview shows milestones in date order with one "Next deadline".
- [ ] **Step 5:** Commit `feat: timeline computed from dates`.

### Task 6: UK content, comparison, page text, "What changed"

**Files:**
- Create: `src/data/changelog.js`
- Modify: `governance.js`, `UKFramework.jsx`, `Comparison.jsx`, `Updates.jsx`, `Updates.module.css`, `Hero.jsx`, `Footer.jsx`, `About.jsx`, `index.html`, `README.md`, `tests/data.test.js`

**Interfaces:**
- Produces: `CHANGELOG: {date, title, summary, source, lastChecked}[]`; `COMPARISON_NOTES` export for the synthesis text.

- [ ] **Step 1: Add the failing tests**

```js
import { readFileSync, readdirSync } from 'node:fs'
import { CHANGELOG } from '../src/data/changelog.js'
test('UK, comparison and changelog entries are sourced', () => {
  for (const n of ['UK_PRINCIPLES','UK_REGULATORS','UK_KEY_LAWS','UK_COMPLIANCE_STEPS','COMPARISON','COMPARISON_NOTES']) checkSourced(n, g[n])
  checkSourced('CHANGELOG', CHANGELOG)
})
test('regulators are unique', () => {
  const names = g.UK_REGULATORS.map(r => r.name)
  assert.equal(new Set(names).size, names.length)
})
test('no component has hand-typed dates or the wrong DUAA link', () => {
  for (const f of readdirSync('src/components').filter(f => f.endsWith('.jsx'))) {
    const text = readFileSync(`src/components/${f}`, 'utf8')
    assert.doesNotMatch(text, /ukpga\/2025\/9\//, f)
    if (f !== 'About.jsx') assert.doesNotMatch(text, /\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* 20\d\d\b/, f)
  }
})
```

- [ ] **Step 2:** Run `node --test`. Expected: FAIL.
- [ ] **Step 3:** Verify and correct UK content against legislation.gov.uk and GOV.UK: UK GDPR Arts. 22A–22D and their commencement; DUAA link and phasing; who regulates data protection now; AI Bill status; Online Safety Act points; which department now holds AI policy. Refer to the principles as issued by DSIT in 2024, not by a current department. Merge the two Ofcom entries.
- [ ] **Step 4:** Updates tab shows `CHANGELOG` (newest first; first entries summarise the Release 1 corrections) and links to official sources. Remove the proxy feeds and hand-written news.
- [ ] **Step 5:** Replace "as of" text with "Facts last checked {date}" from `latestChecked`, in the footer and in each tab header for that tab's entries. Entries with `verified: false` show an "Unverified" tag. In About and README, remove the claims about third parties, external calls and isomorphism labels on each row; fix the README counts.
- [ ] **Step 6:** Run `node --test`. Expected: pass. Commit `fix: UK content and page text; add What changed`.

### Task 7: Shareable tab links

**Files:**
- Create: `src/lib/route.js`, `tests/route.test.js`
- Modify: `src/App.jsx`

**Interfaces:**
- Produces: `tabFromHash(hash: string, ids: string[]): string`.

- [ ] **Step 1: Write the failing test**

```js
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { tabFromHash } from '../src/lib/route.js'
const ids = ['home', 'assess']
test('reads a tab', () => assert.equal(tabFromHash('#/assess', ids), 'assess'))
test('anything else is home', () => {
  for (const h of ['', '#', '#/nope', '#results', '#/assess/x']) assert.equal(tabFromHash(h, ids), 'home', h)
})
```

- [ ] **Step 2:** Run `node --test`. Expected: FAIL.
- [ ] **Step 3:** Implement. `App.jsx` derives the tab from `location.hash`, sets the hash on navigation, listens for `hashchange`, and scrolls to the top.
- [ ] **Step 4:** Run `node --test`. In the preview, `#/timeline` opens the timeline and Back returns to the previous tab.
- [ ] **Step 5:** Commit `feat: shareable tab links`.

### Task 8: Licence

**Files:**
- Create: `LICENSE`
- Modify: `README.md`

- [ ] **Step 1:** Write `LICENSE`, stating: code added or changed from this commit on is © 2026 Adarsh Tripathi, all rights reserved; written content added or changed from this commit on is CC BY-NC 4.0; versions published before this commit remain MIT (code) and CC BY 4.0 (content); `public/adarsh.png` is under neither.
- [ ] **Step 2:** Replace the README "License" section with a short pointer to `LICENSE`, and remove "By contributing, you agree…" in favour of: contributions are accepted only after agreeing terms in an issue.
- [ ] **Step 3:** Commit `chore: change licence for new versions`.

### Task 9: Maintainer review and release

**Files:**
- Create: `docs/superpowers/legal-changes.md`

- [ ] **Step 1:** List every changed legal statement as a table: where, old text, new text, source. Include anything marked `verified: false`.
- [ ] **Step 2:** In a scratchpad copy: `node --test && npm ci && npm run build`, then `npm run preview` and click through all tabs at desktop and phone width.
- [ ] **Step 3:** Give the maintainer the list and the preview. **Stop until they approve.**
- [ ] **Step 4:** On approval, merge `revamp` into `main`, push, then `git clone https://github.com/adarsht27/ai-governance-compass.git` into the scratchpad and run `npm ci && npm run deploy` there.
- [ ] **Step 5:** Open the live site and confirm the new "Facts last checked" date.

---

# Release 2: keep it current

### Task 10: Watcher logic

**Files:**
- Create: `scripts/watch/lib.js`, `tests/watch.test.js`

**Interfaces:**
- Produces:
  - `Item = {id, title, url, date?}`; `Source = {id, label, url, kind: 'page'|'feed'|'sparql'|'govuk'}`
  - `extractBlocks(html): string[]`: text blocks inside `<main>`, scripts and styles removed, whitespace collapsed, blocks under 25 characters dropped
  - `parseItems(source, body): Item[]` (RSS, Atom, SPARQL CSV, GOV.UK search JSON, or page blocks as items with `id = title = block`); GOV.UK keeps only titles matching `/\b(AI|artificial intelligence)\b/i`
  - `check(source, prev, res): {state, report}` where `res = {status, body} | null`, `state = {items, failures}`, `report = null | {title, body}`
  - `planIssues(reports, open: {number, title}[]): ({type:'create', title, body} | {type:'comment', number, body})[]`
  - `buildNews({EU, UK}, previous): {EU: Item[], UK: Item[]}`
  - `quarterKey(iso): string`, `staleFacts(entries, today): entry[]` (older than 183 days)

**Rules:** Failure = null response, status other than 200, no items, or a page with fewer than 5 blocks; failure keeps `items` and adds 1 to `failures`; at exactly 2 it reports `Watch failing: <label>`. No `prev` = baseline, no report. Change reports are titled `Update: <label>`: pages report added and removed blocks; other kinds report new ids only and keep the union of old and new (newest 500). Reports list at most 15 of each, include the source link and end with: `To act: open the repo in Claude Code and say "handle the open update note".` All external text is escaped so `@` cannot mention anyone.

- [ ] **Step 1: Write the failing tests**

```js
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { extractBlocks, parseItems, check, planIssues, buildNews, quarterKey, staleFacts } from '../scripts/watch/lib.js'

const src = { id: 'p', label: 'Policy page', url: 'https://example.org', kind: 'page' }
const para = n => `<p>This is watched paragraph number ${n} of the page.</p>`
const page = (...n) => ({ status: 200, body: `<main>${n.map(para).join('')}</main>` })
const baseline = check(src, undefined, page(1, 2, 3, 4, 5))

test('menus, scripts and short blocks are ignored', () =>
  assert.deepEqual(extractBlocks(`<nav>A long navigation menu outside of main</nav><main><script>var aVeryLongVariableName = 1</script><p>Short</p>${para(1)}</main>`),
    ['This is watched paragraph number 1 of the page.']))
test('first run is a silent baseline', () => assert.equal(baseline.report, null))
test('a change is reported once', () => {
  const next = check(src, baseline.state, page(1, 2, 3, 4, 6))
  assert.equal(next.report.title, 'Update: Policy page')
  assert.match(next.report.body, /number 6/)
  assert.match(next.report.body, /number 5/)
  assert.equal(check(src, next.state, page(1, 2, 3, 4, 6)).report, null)
})
test('a bot-check page is a failure, not a change', () => {
  const one = check(src, baseline.state, { status: 200, body: '<main><p>Please enable JavaScript to continue.</p></main>' })
  assert.equal(one.report, null)
  assert.deepEqual(one.state.items, baseline.state.items)
  assert.equal(check(src, one.state, { status: 202, body: '' }).report.title, 'Watch failing: Policy page')
})
test('mentions and markup are neutralised', () => {
  const feed = { ...src, kind: 'feed' }
  const rss = t => ({ status: 200, body: `<rss><channel><item><title>${t}</title><link>https://example.org/${t.length}</link></item></channel></rss>` })
  const r = check(feed, check(feed, undefined, rss('old')).state, rss('Hello @octocat &lt;img src=x&gt;')).report
  assert.doesNotMatch(r.body, /@octocat/)
  assert.doesNotMatch(r.body, /<img/)
})
test('an open issue gets a comment instead of a duplicate', () => {
  assert.equal(planIssues([{ title: 'Update: A', body: 'b' }], [{ number: 3, title: 'Update: A' }])[0].type, 'comment')
  assert.equal(planIssues([{ title: 'Update: A', body: 'b' }], [])[0].type, 'create')
})
test('an empty feed keeps the old headlines', () => {
  const old = { EU: [{ id: '1', title: 't', url: 'u' }], UK: [] }
  assert.deepEqual(buildNews({ EU: null, UK: [] }, old), old)
})
test('quarter and staleness', () => {
  assert.equal(quarterKey('2027-04-01'), '2027-Q2')
  assert.equal(staleFacts([{ lastChecked: '2026-12-21' }, { lastChecked: '2026-01-01' }], '2026-12-21').length, 1)
})
```

- [ ] **Step 2:** Run `node --test`. Expected: FAIL.
- [ ] **Step 3:** Implement with regular expressions; no XML or HTML library.
- [ ] **Step 4:** Run `node --test`. Expected: pass.
- [ ] **Step 5:** Commit `feat: watcher logic`.

### Task 11: Watcher runner

**Files:**
- Create: `scripts/watch/sources.js`, `scripts/watch/run.js`, `src/data/news.json`, `src/data/watch-status.json`, `scripts/watch/state.json`

**Interfaces:**
- Consumes: everything from Task 10, the data arrays.
- Produces: `node scripts/watch/run.js [--dry-run]`; `news.json` `{fetchedAt, EU, UK}` (10 each); `watch-status.json` `{lastRun, failing: string[]}`.

**Watched sources**

| Label | Kind | Address |
|---|---|---|
| EU amendments and corrigenda | sparql | `https://publications.europa.eu/webapi/rdf/sparql` with the query below, `Accept: text/csv` |
| Commission AI Act page | page | `https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai` |
| AI Act Service Desk | page | `https://ai-act-service-desk.ec.europa.eu/en` |
| Data (Use and Access) Act changes | feed | `https://www.legislation.gov.uk/changes/affected/ukpga/2025/18/data.feed` |
| Online Safety Act changes | feed | `https://www.legislation.gov.uk/changes/affected/ukpga/2023/50/data.feed` |
| New UK AI legislation | feed | `https://www.legislation.gov.uk/all/data.feed?title=artificial+intelligence&sort=published` |
| GOV.UK AI regulation | govuk | `https://www.gov.uk/api/search.json?q=%22AI+regulation%22&order=-public_timestamp&count=20&fields=title,link,public_timestamp` |

```sparql
PREFIX cdm: <http://publications.europa.eu/ontology/cdm#>
SELECT DISTINCT ?celex ?date WHERE {
  ?act cdm:resource_legal_id_celex ?c .
  FILTER(STR(?c) IN ("32024R1689", "32026R1744"))
  ?other cdm:resource_legal_amends_resource_legal|cdm:resource_legal_corrects_resource_legal ?act ;
         cdm:resource_legal_id_celex ?celex .
  OPTIONAL { ?other cdm:work_date_document ?date }
}
```

**News:** EU `https://digital-strategy.ec.europa.eu/en/rss.xml` (filtered by the same AI regex); UK `https://www.gov.uk/search/news-and-communications.atom?keywords=%22artificial+intelligence%22&order=updated-newest`.

**Behaviour:** User-Agent `ai-governance-compass-watcher/1.0`, 60 s timeout, one retry. Manage issues with `execFileSync('gh', [...], {input})` (no shell; body via `--body-file -`), label `update`. Create issues before writing any state, so a failed `gh` call loses nothing. When the quarter changes, raise `Quarterly check: <quarter>` listing the ICO and Ofcom AI pages and `staleFacts`; the first run only records the quarter. `--dry-run` prints the planned issues and writes nothing.

- [ ] **Step 1:** Write `sources.js`, `run.js` and empty initial JSON files.
- [ ] **Step 2:** Run `node scripts/watch/run.js --dry-run`. Expected: every source reports a baseline with items; any that fails is named. Fix parsing until each listed source yields items.
- [ ] **Step 3:** Run it for real (first run makes no issues). Run again: no issues.
- [ ] **Step 4:** Delete one paragraph entry from a page source in `state.json`, run, expect one issue; delete another, run, expect a comment on the same issue. Close it and restore `state.json` from git.
- [ ] **Step 5:** Commit `feat: watcher runner and first baseline`.

### Task 12: News and check status on the site

**Files:**
- Modify: `Updates.jsx`, `Updates.module.css`, `Footer.jsx`, `tests/data.test.js`

**Interfaces:**
- Consumes: `news.json`, `watch-status.json`.

- [ ] **Step 1:** Updates tab gets two sections, "What changed" (approved by a person) and "News" (fetched automatically, with the date).
- [ ] **Step 2:** Footer shows "Sources checked automatically {date}" beside, and visibly separate from, "Facts last verified {date}". If `failing` is non-empty it says "Some sources could not be checked".
- [ ] **Step 3:** Change the Task 6 "Facts last checked" wording to "Facts last verified" everywhere.
- [ ] **Step 4:** Preview; `node --test` passes. Commit `feat: automatic news and check status`.

### Task 13: Schedule, deploy and maintenance routine

**Files:**
- Create: `.github/workflows/watch.yml`, `CLAUDE.md`
- Modify: `package.json` (remove `predeploy`, `deploy`, `gh-pages`, and update the lockfile in a scratchpad copy), `README.md`, `About.jsx` (how it works)

- [ ] **Step 1: Write the workflow**

```yaml
name: watch-and-deploy
on:
  schedule: [{ cron: '17 6 * * 1' }]
  workflow_dispatch:
  push: { branches: [main] }
permissions: { contents: write, issues: write, actions: write, pages: write, id-token: write }
concurrency: { group: watch-and-deploy, cancel-in-progress: false }
jobs:
  run:
    runs-on: ubuntu-latest
    environment: { name: github-pages, url: '${{ steps.deploy.outputs.page_url }}' }
    env: { GH_TOKEN: '${{ github.token }}' }
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - if: github.event_name != 'push'
        run: |
          node scripts/watch/run.js
          git config user.name "github-actions[bot]"
          git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
          git add scripts/watch/state.json src/data/news.json src/data/watch-status.json
          git commit -m "chore: weekly source check" && git push
          gh workflow enable watch.yml
      - run: node --test
      - run: npm ci && npm run build
      - uses: actions/upload-pages-artifact@v3
        with: { path: dist }
      - id: deploy
        uses: actions/deploy-pages@v4
```

`gh workflow enable` is a second guard for the 60-day rule, on top of the weekly commit. Check GitHub's documentation and record in the README what it says counts as activity.

- [ ] **Step 2:** Write `CLAUDE.md`:

```markdown
## "Handle the open update note"
1. `git pull --rebase` (the weekly job commits to main).
2. `gh issue list --label update`, then `gh issue view <n>`.
3. Read the official source itself, not commentary. EUR-Lex pages block scripts; use
   `curl -L -H "Accept: application/xhtml+xml" -H "Accept-Language: eng" http://publications.europa.eu/resource/celex/<CELEX>`
4. If nothing legal changed, say so and ask before closing the issue.
5. Otherwise edit `src/data/`, update `lastChecked`, add a `src/data/changelog.js` entry, run `node --test`.
6. Show the diff with the quoted source. Push only after the maintainer approves; pushing deploys.

Never run `npm install` in this folder (Google Drive). Build in a temporary copy.
```

- [ ] **Step 3:** Ask the maintainer to approve: merging to `main`, pushing, and switching Pages to GitHub Actions (`gh api -X PUT repos/adarsht27/ai-governance-compass/pages -f build_type=workflow`). **Stop until they do.**
- [ ] **Step 4:** Merge, switch, push, then `gh workflow run watch.yml` and `gh run watch`. Expected: success, and the log names any source GitHub's servers cannot reach. Run it a second time: no duplicate issues.
- [ ] **Step 5:** Confirm the live site shows today's check date. Any unreachable source gets moved to the quarterly manual list and the maintainer is told which.
