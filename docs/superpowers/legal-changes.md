# Legal changes for your approval (Release 1)

Checked on 21 December 2026. **EU** items were checked against the Official Journal texts of Regulation (EU) 2024/1689 ("AI Act") and 2026/1744 ("Omnibus"). **UK** items were checked against legislation.gov.uk, GOV.UK and the Parliament bills register.

## Statements that were wrong

| Where | Old | New | Source |
|---|---|---|---|
| Risk tiers, assessment | Social scoring ban covers public authorities | Covers anyone | AI Act Art. 5(1)(c) |
| Risk tiers, assessment | Machinery, vehicles, aviation, rail, marine carry the full high-risk duties | Annex I Section B: only Arts. 6(1), 60a, 102–112 apply directly | Art. 2(2); Omnibus moved machinery to Section B |
| Risk tiers | Labelling deepfakes is a provider duty | Deployer duty; providers mark output machine-readably | Art. 50(2), 50(4) |
| GPAI, assessment | Serious incidents reported within 2 weeks | Without undue delay | Art. 55(1)(c) |
| Assessment, risk tiers | Impact assessment duty is for public authorities | Also private providers of public services, and credit and life/health insurance uses | Art. 27(1) |
| GPAI, updates | Code of Practice creates a presumption of conformity | May be relied on to show compliance; no presumption | Art. 53(4) |
| Risk tiers | Notified body needed for biometrics and critical infrastructure | Biometrics only, in some cases | Art. 43 |
| Risk tiers | Training data must be free of errors | "To the best extent possible" | Art. 10(3) |
| Risk tiers | Minimal risk rests on Recital 47 | Voluntary codes, Art. 95 | Art. 95 |
| Updates | DUAA link | Pointed to a Church of Scotland Act; now `ukpga/2025/18` | legislation.gov.uk |
| UK laws | Online Safety Act added deepfake offences in Feb 2026 | Creation offence came through the DUAA (s.138); sharing offences date from the Online Safety Act | SI 2026/31 |

## Updated because the law or government changed

| Topic | New position | Source |
|---|---|---|
| Omnibus | In force 27 July 2026 (was "pending") | Omnibus |
| High-risk dates | Annex III 2 Dec 2027; Annex I 2 Aug 2028 | Art. 113 |
| New prohibitions | Intimate material and child abuse material, from 2 Dec 2026 | Art. 5(1)(ba), (bb) |
| AI literacy | "Take measures to support" (was "ensure") | Art. 4 |
| Safety component | Narrowed | Art. 3(14), 6(1a)–(1c) |
| UK automated decisions | Arts. 22A–22D replace Art. 22 since 5 Feb 2026 | SI 2026/82 |
| UK data regulator | Information Commission since 30 Sep 2026 | SI 2026/1015 |
| DSIT | Split up; AI strategy in the Cabinet Office | Machinery of government fact sheet |
| UK AI Bill | No government Bill before Parliament; the old Private Member's Bill lapsed | Bills register |

## Assessment behaviour

- "Unsure" gives "May apply" and names the question to settle.
- Transparency duties show alongside high-risk ones.
- Duties shown follow your role: model-provider duties are not shown to deployers, and each transparency duty only to the role that holds it.
- Real-time biometric identification counts as banned when you use it and high-risk when you provide it.
- Annex I answers no longer also show "minimal risk".
- Reworded to follow the Act: exploiting vulnerabilities (needs significant harm), biometric categorisation, criminal-risk prediction, the model and open-source questions; and the UK online service question.
- Added questions: real-time biometric identification (was missing), intimate material, child abuse material, publishing deepfakes, emotion recognition exposure.
- The product question is split into Section A and Section B.

## New text to approve: home page questions

Seven questions with answers now sit on the home page. They are in `src/data/faq.js` and repeat facts from the tables above: who is high-risk, when the rules apply, the risk categories, the fines, whether UK companies are covered, whether there is a UK AI Act, and what model providers must do.

## Not verified

- **Labelled "Unverified" on the site:** AI guidance descriptions for FCA, CMA, Ofcom, MHRA, HSE, CQC, CAA and EHRC.
- **Also labelled "Unverified":** the five principles' questions, "existing law" and "government guidance" notes; the UK side of the comparison, the divergence ratings and the synthesis.
- **Links:** none returned "not found". EUR-Lex, ICO, Ofcom, EHRC, LinkedIn, Parliament and two Commission pages block or rate-limit automated checks, so open a few yourself.
