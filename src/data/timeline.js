import { DATES } from './dates.js'

const AI_ACT = 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj'
const OMNIBUS = 'https://eur-lex.europa.eu/eli/reg/2026/1744/oj'
const CRA = 'https://eur-lex.europa.eu/eli/reg/2024/2847/oj'
const DUAA_PLANS = 'https://www.gov.uk/guidance/data-use-and-access-act-2025-plans-for-commencement'
const CHECKED = '2026-12-21'

const eu = (date, label, detail, source = AI_ACT) => ({ date, label, detail, source, lastChecked: CHECKED })

export const EU_MILESTONES = [
  eu('2024-08-01', 'Act enters into force', 'Regulation (EU) 2024/1689 enters into force.'),
  eu(DATES.prohibitions, 'Prohibitions and AI literacy', 'Article 5 prohibitions and the Article 4 AI literacy duty apply.'),
  eu(DATES.gpai, 'General-purpose AI model duties', 'Chapter V obligations for model providers, and the governance framework, apply.'),
  eu('2026-07-27', 'Digital Omnibus in force', 'Regulation (EU) 2026/1744 amends the AI Act: later high-risk dates, two new prohibitions, a narrower “safety component” definition and relief for small mid-caps.', OMNIBUS),
  eu(DATES.transparency, 'Transparency duties (Art. 50)', 'Duties on AI interaction, marking of synthetic content, deepfakes and emotion recognition apply.'),
  eu(DATES.newBans, 'New prohibitions and marking deadline', 'Bans on non-consensual intimate material and child sexual abuse material apply. Generative systems already on the market must now meet Art. 50(2) marking.', OMNIBUS),
  eu(DATES.sandboxes, 'National sandboxes and older models', 'Member States must have an AI regulatory sandbox running. Providers of models placed on the market before 2 August 2025 must comply.', OMNIBUS),
  eu(DATES.annexIII, 'High-risk AI: Annex III', 'Obligations apply to high-risk systems in the listed areas, such as employment, credit, education and law enforcement.', OMNIBUS),
  eu(DATES.cra, 'Cyber Resilience Act applies', 'Regulation (EU) 2024/2847 adds cybersecurity requirements for products with digital elements, including AI products.', CRA),
  eu(DATES.annexI, 'High-risk AI: Annex I products', 'Obligations apply to high-risk AI in regulated products, to the extent set by the section of Annex I.', OMNIBUS),
  eu(DATES.publicAuthorities, 'Older public-authority systems', 'High-risk systems already on the market and used by public authorities must comply.', OMNIBUS),
  eu(DATES.largeScaleIT, 'Large-scale EU IT systems', 'AI components of the Annex X systems placed on the market before 2 August 2027 must comply.'),
]

const uk = (date, label, detail, source, display) => ({ date, display, label, detail, source, lastChecked: CHECKED })
const WHITE_PAPER = 'https://www.gov.uk/government/consultations/ai-regulation-a-pro-innovation-approach-policy-proposals'

export const UK_MILESTONES = [
  uk('2023-03-29', 'AI regulation White Paper', 'Proposed five cross-sector principles applied by existing regulators.', WHITE_PAPER),
  uk('2024-02-06', 'Government response to the White Paper', 'Confirmed a principles-based, non-statutory approach.', WHITE_PAPER),
  uk('2024-09-05', 'Council of Europe AI Convention signed', 'First international treaty on AI and human rights, democracy and the rule of law.', 'https://www.gov.uk/government/news/uk-signs-first-international-treaty-addressing-risks-of-artificial-intelligence'),
  uk('2024-10-08', 'Regulatory Innovation Office announced', 'A government office to reduce regulatory barriers to new technology.', 'https://www.gov.uk/government/news/game-changing-tech-to-reach-the-public-faster-as-dedicated-new-unit-launched-to-curb-red-tape'),
  uk('2025-06-19', 'Data (Use and Access) Act: Royal Assent', 'Amends UK data protection law. Brought into force in stages.', 'https://www.legislation.gov.uk/ukpga/2025/18/contents'),
  uk('2026-02-05', 'New automated decision-making rules', 'UK GDPR Articles 22A–22D replace Article 22.', DUAA_PLANS),
  uk('2026-02-06', 'Intimate image “deepfake” offences', 'Creating, or requesting the creation of, a purported intimate image of an adult without consent is an offence.', DUAA_PLANS),
  uk('2026-06-19', 'Data protection complaints duty', 'Controllers must have a process for handling complaints from data subjects.', 'https://www.legislation.gov.uk/uksi/2026/82/contents'),
  uk('2026-07-27', 'DSIT split up', 'DSIT’s functions were redistributed. AI strategy and the AI Security Institute moved to the Cabinet Office.', 'https://www.gov.uk/government/news/machinery-of-government-changes-fact-sheet', 'Jul 2026'),
  uk('2026-09-30', 'Information Commission takes over', 'The Information Commission replaces the Information Commissioner.', 'https://www.legislation.gov.uk/uksi/2026/1015/contents'),
]
