// Questions people search for, answered from the same checked sources as the rest of the site.
import { DATES } from './dates.js'
import { formatDate } from '../lib/dates.js'

const AI_ACT = 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj'
const OMNIBUS = 'https://eur-lex.europa.eu/eli/reg/2026/1744/oj'
const WHITE_PAPER = 'https://www.gov.uk/government/consultations/ai-regulation-a-pro-innovation-approach-policy-proposals'
const e = (q, a, page, source) => ({ q, a, page, source, lastChecked: '2026-12-21' })

export const FAQ = [
  e('Is my AI system high-risk under the EU AI Act?',
    'It can be high-risk if it is intended for one of the Annex III areas, such as employment, credit, education or law enforcement, or if it is a product, or a safety component of a product, under Annex I legislation that needs third-party conformity assessment. Some Annex III systems that pose no significant risk are exempt, but never ones that profile people; a provider relying on that must document why and register the system.',
    'assess', AI_ACT),
  e('When do the EU AI Act high-risk rules apply?',
    `From ${formatDate(DATES.annexIII)} for Annex III systems and ${formatDate(DATES.annexI)} for AI in regulated products, after the Digital Omnibus postponed them. Most prohibitions have applied since ${formatDate(DATES.prohibitions)} and the two newest since ${formatDate(DATES.newBans)}, general-purpose model duties since ${formatDate(DATES.gpai)} and transparency duties since ${formatDate(DATES.transparency)}.`,
    'timeline', OMNIBUS),
  e('What are the EU AI Act risk categories?',
    'Prohibited practices, high-risk systems, systems with transparency obligations (often called limited risk) and minimal-risk systems. General-purpose AI models have their own rules on top.',
    'eu_risk', AI_ACT),
  e('What are the fines under the EU AI Act?',
    'Up to €35M or 7% of worldwide annual turnover for prohibited practices, and up to €15M or 3% for most other breaches, whichever is higher. For SMEs the lower of the two applies; for small mid-caps too, except for prohibited practices.',
    'eu_risk', OMNIBUS),
  e('Does the EU AI Act apply to UK companies?',
    'It can. It covers companies anywhere that place AI systems or general-purpose AI models on the EU market, and providers and deployers outside the EU whose AI system output is used in the EU.',
    'compare', AI_ACT),
  e('Is there a UK AI Act?',
    'No. The UK relies on five cross-sector principles applied by existing regulators, alongside laws such as the UK GDPR, the Equality Act 2010 and the Online Safety Act 2023.',
    'uk', WHITE_PAPER),
  e('What must providers of general-purpose AI models do?',
    'Keep technical documentation, inform the companies that build on the model, have a copyright policy and publish a summary of training content. Open-source models are partly exempt, and models with systemic risk carry extra duties.',
    'gpai', AI_ACT),
]
