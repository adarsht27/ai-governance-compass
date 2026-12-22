# AI Governance Compass 🧭

> An interactive reference tool for navigating AI compliance across the **EU AI Act** (Regulation 2024/1689) and the **UK DSIT principles-based framework**.

**[![View Live](https://img.shields.io/badge/View%20Live-Open%20Tool-2ea44f?style=for-the-badge)](https://adarsht27.github.io/ai-governance-compass/)**

---

## Overview

AI Governance Compass translates two complex and divergent regulatory frameworks into an accessible, interactive format. It is designed for researchers, policy professionals, compliance teams, and anyone assessing an organisation's AI governance posture under EU or UK rules.

The analytical framing — particularly the EU vs UK comparison structured around coercive, mimetic, and normative isomorphism — draws on original thesis research on AI governance and institutional theory conducted at the Hertie School of Governance, Berlin.

---

## Features

| Module | Description |
|---|---|
| **EU Risk Tiers** | All four risk tiers with Annex III sector uses, provider & deployer obligations, penalties, and role definitions (provider / deployer / importer / distributor) |
| **GPAI Models** | Chapter V obligations, systemic risk threshold (10²⁵ FLOPs), GPAI Code of Practice, and value chain breakdown |
| **UK Framework** | Five cross-sectoral principles, key regulators, key legislation and a ten-step compliance pathway |
| **EU vs UK Comparison** | Fifteen governance dimensions compared with divergence tagging and institutional isomorphism analysis |
| **Timeline** | Enforcement dates from February 2025 through December 2030, including the Digital Omnibus amendments |
| **Self-Assessment** | Guided questionnaire (30 questions) generating a personalised EU and UK compliance checklist |
| **Updates** | What changed in the site’s legal content, and official sources |
| **About** | Research background, thesis connection, and how the tool is built |

---

## Research background

This tool was built alongside a master's thesis examining how organisations in Germany and the UK structure internal AI governance under divergent regulatory frameworks. The thesis uses a Most Similar Systems Design comparing ten firms across four analytical dimensions, theorised through DiMaggio and Powell's institutional isomorphism framework.

The core finding — that regulatory differences produce distinct *types* of governance (procedural vs. communicative) rather than simply different *levels* — shapes the framing throughout the tool, and most explicitly in the EU vs UK comparison module.

**Thesis:** *Organising AI Governance Under Divergent Regulatory Frameworks: A Comparative Study of German and UK Firms Under the EU AI Act and the UK Principles-Based Approach*  
**Method:** Most Similar Systems Design Framework · Thematic document analysis · Expert interviews  

---

## Tech stack

```
React 18          — component architecture
Vite 5            — build tooling and dev server
CSS Modules       — scoped, conflict-free styling
GitHub Actions    — weekly source check, tests, build and deployment to GitHub Pages
```

All regulatory content lives in `src/data/`, each entry with its source and the date it was last checked. Rules live in `src/lib/` and are tested with `npm test`. The tool runs statically in the browser.

---

## Project structure

```
ai-governance-tool/
├── index.html
├── vite.config.js
├── package.json
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css              # global design tokens
│   ├── data/                  # all regulatory content
│   ├── lib/                   # dates and assessment rules
│   └── components/
└── tests/                     # node:test

```

---

## How it stays current

A GitHub Actions workflow (`.github/workflows/watch.yml`) runs every Monday. It reads the official sources listed in `scripts/watch/sources.js`, opens an issue labelled `update` when one changes, refreshes the news on the Updates page, then tests, builds and deploys. Nothing in the legal content changes without the maintainer checking the source: an issue is a prompt to look, not an edit. Pages the job cannot read (the ICO and Ofcom block scripts) are listed in a quarterly reminder issue.

Scheduled workflows are switched off after 60 days without repository activity. The weekly job commits its results and re-enables itself on every run, so it should not lapse.

---

## Sources

- [EU AI Act — Official text (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2024/1689/oj) — Regulation (EU) 2024/1689
- [Digital Omnibus on AI](https://eur-lex.europa.eu/eli/reg/2026/1744/oj) — Regulation (EU) 2026/1744
- [European Commission — AI policy](https://digital-strategy.ec.europa.eu/en/policies/european-approach-artificial-intelligence)
- [European Commission — Regulatory framework](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)
- [UK DSIT AI White Paper response](https://www.gov.uk/government/publications/ai-regulation-a-pro-innovation-approach) — February 2024
- [Implementing UK AI Regulatory Principles](https://assets.publishing.service.gov.uk/media/65c0b6bd63a23d0013c821a0/implementing_the_uk_ai_regulatory_principles_guidance_for_regulators.pdf)

Each entry in the site shows when it was last checked.

---

## Disclaimer

For educational and research purposes only. This tool synthesises publicly available regulatory guidance and does not constitute legal advice. Always consult the source regulation and qualified legal counsel for compliance decisions.

---

## Contributing

Contributions are welcome, especially for:

- Factual corrections to EU/UK regulatory references
- Typos, broken links, and UI/accessibility fixes
- Clarifying language (without changing meaning)

Before submitting a pull request:

- Open an issue describing the change and why it’s needed (screenshots or references appreciated).
- For regulatory/content changes, include a source link and the “as of” date for the claim.

Contributions are accepted only after agreeing the terms in an issue.

---

## License

See [LICENSE](LICENSE). New versions are not open source: code is all rights reserved and written content is CC BY-NC 4.0. Earlier versions remain MIT and CC BY 4.0.

---

## Author

**Adarsh Tripathi**  
Public Policy / Data Science Candidate · Hertie School, Berlin  
[LinkedIn](https://www.linkedin.com/in/adarsht/)