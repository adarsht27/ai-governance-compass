// One entry for each approved change to the legal content, newest first.
const e = (date, title, summary, source) => ({ date, title, summary, source, lastChecked: '2026-12-21' })

export const CHANGELOG = [
  e('2026-12-21', 'Updated for the Digital Omnibus on AI',
    'Regulation (EU) 2026/1744 is in force: high-risk duties now apply from 2 December 2027 (Annex III) and 2 August 2028 (Annex I); two prohibitions were added; AI literacy now means taking measures to support it; machinery moved to Annex I Section B, where most AI Act requirements arrive through sector law.',
    'https://eur-lex.europa.eu/eli/reg/2026/1744/oj'),
  e('2026-12-21', 'Self-assessment corrected',
    '“Unsure” is no longer treated as “No”; transparency duties show alongside high-risk ones; duties follow your role; product AI is no longer also shown as minimal risk; questions were added on real-time biometric identification and the two new bans.',
    'https://eur-lex.europa.eu/eli/reg/2024/1689/oj'),
  e('2026-12-21', 'Errors in earlier versions of this site',
    'The social scoring ban applies to anyone, not only public authorities. Disclosing deepfakes is a deployer duty. Serious incidents with systemic-risk models are reported without undue delay, not within two weeks. Fundamental rights impact assessments also bind some private organisations. Following the GPAI Code of Practice does not create a presumption of conformity.',
    'https://eur-lex.europa.eu/eli/reg/2024/1689/oj'),
  e('2026-12-21', 'UK content updated',
    'DSIT was split up and AI strategy moved to the Cabinet Office; the Information Commission replaced the Information Commissioner; UK GDPR Articles 22A–22D replaced Article 22; no government AI Bill is before Parliament; a wrong link for the Data (Use and Access) Act was fixed.',
    'https://www.legislation.gov.uk/ukpga/2025/18/contents'),
]
