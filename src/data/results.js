// Text shown on the assessment result screen. EU cards checked against the Official Journal texts.
import { LINKS } from './questions.js'

const AI_ACT = 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj'
const OMNIBUS = 'https://eur-lex.europa.eu/eli/reg/2026/1744/oj'
const CHECKED = '2026-12-21'

const PROVIDER = [
  'Risk management system (Art. 9)',
  'Data governance (Art. 10)',
  'Technical documentation (Art. 11)',
  'Automatic logging (Art. 12)',
  'Instructions for use (Art. 13)',
  'Human oversight built into the design (Art. 14)',
  'Accuracy, robustness and cybersecurity (Art. 15)',
  'Quality management system (Art. 17)',
  'Conformity assessment (Art. 43)',
  'EU declaration of conformity (Art. 47)',
  'CE marking (Art. 48)',
  'Post-market monitoring (Art. 72)',
  'Serious incident reporting (Art. 73)',
]
const DEPLOYER = [
  'Use the system according to its instructions (Art. 26(1))',
  'Assign competent, trained people to human oversight (Art. 26(2))',
  'Keep input data relevant and representative where you control it (Art. 26(4))',
  'Monitor the system; suspend and report risks and serious incidents (Art. 26(5))',
  'Keep logs under your control for at least six months (Art. 26(6))',
  'Inform workers and their representatives before workplace use (Art. 26(7))',
]
const HIGH_RISK_PENALTY = 'Up to €15M or 3% of worldwide annual turnover, whichever is higher; for SMEs and small mid-caps, whichever is lower (Art. 99)'

export const RESULT_CARDS = {
  prohibited: {
    title: 'Prohibited practice (Art. 5)', tone: 'danger', dateKey: 'prohibitions',
    body: 'Your answers point to a practice banned in the EU. Do not place it on the market or use it unless legal advice confirms an exception applies. The bans on non-consensual intimate material and child sexual abuse material apply from 2 December 2026.',
    penalty: 'Up to €35M or 7% of worldwide annual turnover, whichever is higher (Art. 99(3))',
    links: [
      { label: 'Guide on prohibited practices (PDF)', url: LINKS.guideProhibited },
      { label: 'Commission guidelines', url: LINKS.guideProhibitedEC },
    ],
    source: AI_ACT, lastChecked: CHECKED,
  },
  high_annex3: {
    title: 'High-risk AI system (Annex III)', tone: 'warn', dateKey: 'annexIII',
    body: 'Article 6(3) exempts a system that poses no significant risk (for example a narrow procedural or preparatory task), but never one that profiles people; a provider relying on it must document why and register. Systems already on the market before the application date are caught only if their design changes significantly afterwards; systems used by public authorities must comply by 2 August 2030 (Art. 111(2)). AI literacy measures (Art. 4) apply too.',
    provider: [...PROVIDER, 'Register in the EU database (Art. 49)'],
    deployer: [
      ...DEPLOYER,
      'Tell people that a high-risk system is used in decisions about them (Art. 26(11))',
      'Public authorities: register your use (Art. 26(8))',
      'Fundamental rights impact assessment if you are a public-law body, a private provider of public services, or use it for credit scoring or life or health insurance; not for critical infrastructure (Art. 27(1))',
    ],
    penalty: HIGH_RISK_PENALTY,
    links: [
      { label: 'Art. 6', url: LINKS.art6 },
      { label: 'Annex III', url: LINKS.annexIII },
      { label: 'AI Act Service Desk', url: LINKS.complianceChecker },
    ],
    source: OMNIBUS, lastChecked: CHECKED,
  },
  high_annex1a: {
    title: 'High-risk product AI (Annex I, Section A)', tone: 'warn', dateKey: 'annexI',
    body: 'High-risk through product legislation (Art. 6(1)). Conformity assessment follows the product law and includes the AI Act requirements (Art. 43(3)). The Commission can limit overlapping requirements by delegated act (Art. 2(13)). The Cyber Resilience Act adds cybersecurity requirements from 11 December 2027.',
    provider: PROVIDER,
    deployer: DEPLOYER,
    penalty: HIGH_RISK_PENALTY,
    links: [{ label: 'Annex I', url: 'https://artificialintelligenceact.eu/annex/1/' }],
    source: OMNIBUS, lastChecked: CHECKED,
  },
  high_annex1b: {
    title: 'High-risk product AI (Annex I, Section B)', tone: 'info', dateKey: 'annexI',
    body: 'Only Articles 6(1), 60a and 102–112 of the AI Act apply directly (Art. 2(2)). The AI requirements reach you through your sector legislation as it is amended. For machinery, the Commission must adopt delegated acts under the Machinery Regulation that apply by 2 August 2028.',
    links: [{ label: 'Regulation (EU) 2026/1744', url: OMNIBUS }],
    source: OMNIBUS, lastChecked: CHECKED,
  },
  transparency: {
    title: 'Transparency obligations (Art. 50)', tone: 'info', dateKey: 'transparency',
    byQuestion: {
      q_limited_1: 'Provider duty: design the system so people know they are interacting with AI, unless that is obvious (Art. 50(1)).',
      q_limited_2: 'Provider duty: mark outputs in a machine-readable way as artificially generated (Art. 50(2)). Systems on the market before 2 August 2026 had until 2 December 2026.',
      q_limited_3: 'Deployer duty: disclose deepfakes and AI-generated public-interest text (Art. 50(4)).',
      q_limited_4: 'Deployer duty: inform people exposed to emotion recognition or biometric categorisation (Art. 50(3)).',
    },
    penalty: 'Up to €15M or 3% of worldwide annual turnover (Art. 99(4))',
    links: [{ label: 'Art. 50', url: LINKS.art50 }],
    source: AI_ACT, lastChecked: CHECKED,
  },
  gpai: {
    title: 'General-purpose AI model obligations', tone: 'warn', dateKey: 'gpai',
    body: 'Technical documentation, information for downstream providers, a copyright policy and a public summary of training content (Art. 53(1)).',
    openBody: 'As a free and open-source model you are exempt from the technical documentation and downstream information duties. The copyright policy and training content summary still apply (Art. 53(2)). There is no exemption if the model presents systemic risk.',
    penalty: 'Up to €15M or 3% of worldwide annual turnover (Art. 101)',
    links: [
      { label: 'GPAI guidelines (PDF)', url: LINKS.guideGPAI },
      { label: 'Training summary template', url: LINKS.gpaiTemplate },
      { label: 'Commission GPAI page', url: LINKS.gpaiGuidelines },
    ],
    source: AI_ACT, lastChecked: CHECKED,
  },
  gpai_systemic: {
    title: 'General-purpose AI model with systemic risk', tone: 'danger', dateKey: 'gpai',
    body: 'All standard GPAI duties, plus model evaluation and adversarial testing, systemic risk assessment and mitigation, serious incident reporting without undue delay, and adequate cybersecurity (Art. 55(1)). Notify the Commission within two weeks of meeting the compute threshold (Art. 52(1)).',
    penalty: 'Up to €15M or 3% of worldwide annual turnover (Art. 101)',
    links: [
      { label: 'Art. 55', url: LINKS.art55 },
      { label: 'GPAI guidelines (PDF)', url: LINKS.guideGPAI },
      { label: 'Incident reporting template', url: LINKS.incidentTemplate },
      { label: 'AI Office', url: LINKS.aiOffice },
      { label: 'EU SEND platform', url: LINKS.euSend },
    ],
    source: AI_ACT, lastChecked: CHECKED,
  },
  minimal: {
    title: '✓ No tier-specific obligations', tone: 'ok',
    body: 'No prohibited, high-risk, transparency or general-purpose model obligations follow from your answers. AI literacy measures still apply to providers and deployers (Art. 4), as do the GDPR, product safety and sector law.',
    links: [],
    source: AI_ACT, lastChecked: CHECKED,
  },
  unsure_definition: {
    title: 'First settle whether it is an AI system', tone: 'warn',
    body: 'Whether the AI Act’s obligations for AI systems apply depends on this. Check the Commission’s guidelines on the definition, then retake the assessment.',
    links: [{ label: 'Guidelines on the AI system definition', url: LINKS.guideAISystem }],
    source: AI_ACT, lastChecked: CHECKED,
  },
  uk_workplace: {
    title: 'Workplace AI: equality and employment law', tone: 'warn',
    body: 'AI that makes or influences employment decisions must comply with the Equality Act 2010, under which discriminatory outcomes can be unlawful without intent. Unfair dismissal law and the UK GDPR rules on automated decisions also apply.',
    links: [
      { label: 'EHRC guidance', url: 'https://www.equalityhumanrights.com/en/advice-and-guidance/artificial-intelligence' },
      { label: 'Data protection guidance on AI', url: 'https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/' },
    ],
    source: 'https://www.legislation.gov.uk/ukpga/2010/15/contents', lastChecked: CHECKED,
  },
  uk_platform: {
    title: 'Online platform: Online Safety Act 2023', tone: 'info',
    body: 'User-to-user and search services using AI to recommend, moderate or generate content have Online Safety Act duties enforced by Ofcom, covering illegal content and the protection of children.',
    penalty: 'Fines of up to £18M or 10% of worldwide revenue',
    links: [
      { label: 'Ofcom online safety', url: 'https://www.ofcom.org.uk/online-safety' },
      { label: 'Online Safety Act 2023', url: 'https://www.legislation.gov.uk/ukpga/2023/50/contents' },
    ],
    source: 'https://www.legislation.gov.uk/ukpga/2023/50/contents', lastChecked: CHECKED,
  },
}

export const UK_STEPS_SHORT = [
  'Identify which regulators apply (for example FCA, the Information Commission, CQC, HSE, Ofcom, MHRA, CAA); several may apply at once',
  'Read your regulator’s AI guidance: there is no single UK AI Act',
  'Apply the five principles: safety, transparency, fairness, accountability, contestability',
  'Check the UK GDPR rules on automated decisions if your system makes or shapes decisions about individuals',
  'Keep an AI risk register and name a senior person accountable',
  'Document purpose, data sources, testing, human oversight and monitoring',
  'Give affected people explanations and a clear way to challenge decisions',
]

export const RESOURCES = [
  { label: 'AI Act Service Desk', desc: 'Official help with checking obligations for your system', url: LINKS.complianceChecker },
  { label: 'AI Office', desc: 'Commission body overseeing general-purpose AI models and enforcement', url: LINKS.aiOffice },
  { label: 'AI system definition guide (PDF)', desc: 'Whether your system meets the definition of an AI system', url: LINKS.guideDefinition },
  { label: 'Prohibited practices guide (PDF)', desc: 'Guidance on the practices banned by Article 5', url: LINKS.guideProhibited },
  { label: 'GPAI model obligations (PDF)', desc: 'Scope of obligations for general-purpose AI model providers', url: LINKS.guideGPAI },
  { label: 'Serious incident reporting', desc: 'Commission guidance and reporting template', url: LINKS.incidentGuidance },
]
