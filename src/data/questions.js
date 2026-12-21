// Self-assessment questions. Rules that turn answers into results are in ../lib/assess.js.
export const LINKS = {
  art3:        'https://artificialintelligenceact.eu/article/3/',
  art5:        'https://artificialintelligenceact.eu/article/5/',
  art6:        'https://artificialintelligenceact.eu/article/6/',
  art50:       'https://artificialintelligenceact.eu/article/50/',
  art51:       'https://artificialintelligenceact.eu/article/51/',
  art55:       'https://artificialintelligenceact.eu/article/55/',
  annexIII:    'https://artificialintelligenceact.eu/annex/3/',
  guideProhibited:   'https://ai-act-service-desk.ec.europa.eu/sites/default/files/2026-01/guide-prohibited_en.pdf',
  guideDefinition:   'https://ai-act-service-desk.ec.europa.eu/sites/default/files/2026-01/guide-definition_en.pdf',
  guideGPAI:         'https://ai-act-service-desk.ec.europa.eu/sites/default/files/2025-07/guidelines_on_the_scope_of_the_obligations_for_generalpurpose_ai_models_established_by_regulation_1cx2atxgq79us4n3x8jfgyy1qlm_118340-3.pdf',
  guideAISystem:     'https://digital-strategy.ec.europa.eu/en/library/commission-publishes-guidelines-ai-system-definition-facilitate-first-ai-acts-rules-application',
  guideProhibitedEC: 'https://digital-strategy.ec.europa.eu/en/library/commission-publishes-guidelines-prohibited-artificial-intelligence-ai-practices-defined-ai-act',
  gpaiGuidelines:    'https://digital-strategy.ec.europa.eu/en/policies/guidelines-gpai-providers',
  gpaiTemplate:      'https://digital-strategy.ec.europa.eu/en/news/commission-presents-template-general-purpose-ai-model-providers-summarise-data-used-train-their',
  incidentGuidance:  'https://digital-strategy.ec.europa.eu/en/consultations/ai-act-commission-issues-draft-guidance-and-reporting-template-serious-ai-incidents-and-seeks',
  incidentTemplate:  'https://digital-strategy.ec.europa.eu/en/library/ai-act-commission-publishes-reporting-template-serious-incidents-involving-general-purpose-ai-models',
  complianceChecker: 'https://ai-act-service-desk.ec.europa.eu/',
  aiOffice:          'https://digital-strategy.ec.europa.eu/en/policies/ai-office',
  euSend:            'https://ec.europa.eu/newsroom/dae/redirection/document/118672',
}

export const QUESTIONS = [
  // Section 1 — Role
  {
    id: 'q_role', section: 'Your role', type: 'single',
    text: 'What is your primary role in relation to the AI system?',
    definition: 'Provider: develops or places AI on the market. Deployer: uses AI built by others in a professional context. Both roles carry distinct obligations under the AI Act.',
    defLink: LINKS.art3, defLinkLabel: 'Art. 3 — Definitions',
    depends: null,
    options: [
      { value: 'provider', label: 'Provider / developer — we build or substantially modify AI systems' },
      { value: 'deployer', label: 'Deployer — we use AI built by others in a professional context' },
      { value: 'both',     label: 'Both — we build and deploy our own AI systems' },
      { value: 'researcher', label: 'Researcher / policy professional — assessing the governance landscape' },
    ]
  },
  // Section 2 — Jurisdiction
  {
    id: 'q_jurisdiction', section: 'Jurisdiction', type: 'multi',
    text: 'Which regulatory jurisdiction applies to you?',
    definition: 'The EU AI Act also reaches providers and deployers outside the EU whose AI system output is used in the EU (Art. 2(1)). The UK framework applies to UK-regulated sectors.',
    defLink: null, defLinkLabel: null,
    depends: null,
    options: [
      { value: 'eu',    label: 'EU — we operate in or affect EU residents' },
      { value: 'uk',    label: 'UK — we operate in or affect UK residents' },
      { value: 'both_j', label: 'Both EU and UK' },
    ]
  },
  // Section 3 — AI system definition
  {
    id: 'q_is_ai', section: 'AI system definition', type: 'single',
    text: 'Is your system an AI system within the meaning of the AI Act?',
    definition: 'An AI system is a machine-based system designed to operate with varying levels of autonomy, that infers from inputs how to generate outputs (predictions, recommendations, decisions) influencing physical or virtual environments. Simple rule-based software that only executes rules defined by humans does NOT qualify.',
    defLink: LINKS.guideAISystem, defLinkLabel: 'EC guidelines on AI system definition',
    depends: null,
    options: [
      { value: 'yes',     label: 'Yes — it meets the AI Act definition of an AI system' },
      { value: 'no',      label: 'No — it is rule-based software or does not meet the definition' },
      { value: 'unsure',  label: 'Unsure — I need to check further' },
    ]
  },
  // Section 4 — Prohibited practices
  {
    id: 'q_prohibited_1', section: 'Prohibited practices', type: 'yesno',
    text: 'Does your AI system use subliminal, manipulative, or deceptive techniques to influence behaviour in ways that cause or are likely to cause significant harm?',
    definition: 'This covers techniques that bypass rational agency — e.g. exploiting cognitive biases, using subliminal messaging, or creating false urgency. Harm must be significant. Ordinary advertising persuasion is not covered.',
    defLink: LINKS.guideProhibited, defLinkLabel: 'Official guide on prohibited practices (PDF)',
    depends: { id: 'q_is_ai', values: ['yes', 'unsure'] },
    risk: 'unacceptable'
  },
  {
    id: 'q_prohibited_2', section: 'Prohibited practices', type: 'yesno',
    text: 'Does your AI system exploit vulnerabilities of specific groups — such as age, disability, or socioeconomic circumstances — to distort their behaviour?',
    definition: 'Targeting people whose circumstances make them unable to make fully informed decisions (e.g. children, people with cognitive disabilities, those in financial distress) in a way that causes harm is prohibited.',
    defLink: LINKS.art5, defLinkLabel: 'Art. 5 — Prohibited practices',
    depends: { id: 'q_is_ai', values: ['yes', 'unsure'] },
    risk: 'unacceptable'
  },
  {
    id: 'q_prohibited_3', section: 'Prohibited practices', type: 'yesno',
    text: "Does your AI system perform social scoring — evaluating or classifying people over time from their social behaviour or personal characteristics — leading to detrimental or unfavourable treatment?",
    definition: "Prohibited for any operator, not only public authorities, where the treatment happens in unrelated social contexts, or is unjustified or disproportionate to the behaviour (Art. 5(1)(c)).",
    defLink: LINKS.art5, defLinkLabel: 'Art. 5 — Prohibited practices',
    depends: { id: 'q_is_ai', values: ['yes', 'unsure'] },
    risk: 'unacceptable'
  },
  {
    id: 'q_prohibited_4', section: 'Prohibited practices', type: 'yesno',
    text: 'Does your AI system infer sensitive attributes (race, political views, religion, sexual orientation, trade union membership) from biometric data?',
    definition: 'Biometric categorisation systems that infer protected characteristics from physical features, voice, gait, or other biometric data are prohibited. This does not cover lawful biometric verification (confirming an identity).',
    defLink: LINKS.art5, defLinkLabel: 'Art. 5 — Prohibited practices',
    depends: { id: 'q_is_ai', values: ['yes', 'unsure'] },
    risk: 'unacceptable'
  },
  {
    id: 'q_prohibited_5', section: 'Prohibited practices', type: 'yesno',
    text: 'Does your AI system perform predictive policing based solely on profiling or personality traits, without objective evidence of criminal activity?',
    definition: 'AI that assesses individuals as likely to commit crimes based purely on their profile, characteristics, or past behaviour — without concrete evidence of actual activity — is prohibited.',
    defLink: LINKS.guideProhibitedEC, defLinkLabel: 'EC guidelines on prohibited practices',
    depends: { id: 'q_is_ai', values: ['yes', 'unsure'] },
    risk: 'unacceptable'
  },
  {
    id: 'q_prohibited_6', section: 'Prohibited practices', type: 'yesno',
    text: 'Does your AI system compile facial recognition databases through untargeted scraping of facial images from the internet or CCTV footage?',
    definition: 'Mass, indiscriminate collection of biometric data to build recognition databases is prohibited regardless of purpose. Targeted searches with proper legal basis (e.g. finding a missing person) are treated separately.',
    defLink: LINKS.art5, defLinkLabel: 'Art. 5 — Prohibited practices',
    depends: { id: 'q_is_ai', values: ['yes', 'unsure'] },
    risk: 'unacceptable'
  },
  {
    id: 'q_prohibited_7', section: 'Prohibited practices', type: 'yesno',
    text: 'Does your AI system perform emotion recognition in workplaces or educational institutions (outside medical or safety-justified uses)?',
    definition: 'Detecting and inferring emotions from facial expressions, voice, or other signals in professional or educational settings is prohibited. Exceptions exist for safety-critical use (e.g. detecting drowsy drivers) or medical diagnosis.',
    defLink: LINKS.art5, defLinkLabel: 'Art. 5 — Prohibited practices',
    depends: { id: 'q_is_ai', values: ['yes', 'unsure'] },
    risk: 'unacceptable'
  },
  {
    id: 'q_prohibited_8', section: 'Prohibited practices', type: 'yesno',
    text: "Does your AI system generate or manipulate realistic intimate or sexually explicit material of identifiable people without their explicit consent — as its intended purpose, or as a reasonably foreseeable result without adequate safeguards?",
    definition: "Banned from 2 December 2026 (Art. 5(1)(ba), added by Regulation (EU) 2026/1744). For deployers, the ban covers using a system for this purpose.",
    defLink: LINKS.art5, defLinkLabel: 'Art. 5 — Prohibited practices',
    depends: { id: 'q_is_ai', values: ['yes', 'unsure'] },
    risk: 'unacceptable'
  },
  {
    id: 'q_prohibited_9', section: 'Prohibited practices', type: 'yesno',
    text: "Does your AI system generate or manipulate child sexual abuse material — as its intended purpose, or as a reasonably foreseeable result without adequate safeguards?",
    definition: "Banned from 2 December 2026 (Art. 5(1)(bb), added by Regulation (EU) 2026/1744). For deployers, the ban covers using a system for this purpose.",
    defLink: LINKS.art5, defLinkLabel: 'Art. 5 — Prohibited practices',
    depends: { id: 'q_is_ai', values: ['yes', 'unsure'] },
    risk: 'unacceptable'
  },
  {
    id: 'q_prohibited_10', section: 'Prohibited practices', type: 'yesno',
    text: "Is your AI system used for real-time remote biometric identification of people in publicly accessible spaces for law enforcement?",
    definition: "Prohibited unless strictly necessary for narrowly listed objectives, such as searching for victims of trafficking or preventing a terrorist threat, with prior authorisation and other safeguards (Art. 5(1)(h) and 5(2)–(3)).",
    defLink: LINKS.art5, defLinkLabel: 'Art. 5 — Prohibited practices',
    depends: { id: 'q_is_ai', values: ['yes', 'unsure'] },
    risk: 'unacceptable'
  },
  // Section 5 — High risk
  {
    id: 'q_high_1', section: 'High-risk screening', type: 'yesno',
    text: 'Does your system make or materially influence decisions about employment: CV screening, interview evaluation, promotion, task allocation, or termination?',
    definition: 'Annex III point 4 covers AI intended for recruitment or selection (targeted job adverts, filtering applications, evaluating candidates) and for decisions on terms of work, promotion, termination, task allocation or performance monitoring.',
    defLink: LINKS.annexIII, defLinkLabel: 'Annex III — High-risk uses',
    depends: { id: 'q_is_ai', values: ['yes', 'unsure'] },
    risk: 'high'
  },
  {
    id: 'q_high_2', section: 'High-risk screening', type: 'yesno',
    text: 'Does your system determine or materially influence access to education, training institutions, or assessment of learning outcomes?',
    definition: 'Includes AI that screens applicants for schools or universities, grades student work, monitors exam behaviour, or determines what level of education a person is assigned to.',
    defLink: LINKS.annexIII, defLinkLabel: 'Annex III — High-risk uses',
    depends: { id: 'q_is_ai', values: ['yes', 'unsure'] },
    risk: 'high'
  },
  {
    id: 'q_high_3', section: 'High-risk screening', type: 'yesno',
    text: 'Does your system evaluate creditworthiness, assess risk or set prices for life or health insurance, or determine access to essential public services or benefits?',
    definition: 'Credit scoring (excluding fraud detection), life/health insurance pricing, and AI determining eligibility for public benefits (housing, social support) are high-risk. Emergency call prioritisation systems are also included.',
    defLink: LINKS.annexIII, defLinkLabel: 'Annex III — High-risk uses',
    depends: { id: 'q_is_ai', values: ['yes', 'unsure'] },
    risk: 'high'
  },
  {
    id: 'q_high_4', section: 'High-risk screening', type: 'yesno',
    text: 'Is your system a safety component in managing critical digital infrastructure, road traffic, or the supply of water, gas, heating or electricity?',
    definition: 'Only safety-critical components are covered — e.g. AI managing power grid stability, water treatment decisions, or railway signal control. General IT management or analytics tools for these sectors are not automatically high-risk.',
    defLink: LINKS.annexIII, defLinkLabel: 'Annex III — High-risk uses',
    depends: { id: 'q_is_ai', values: ['yes', 'unsure'] },
    risk: 'high'
  },
  {
    id: 'q_high_5', section: 'High-risk screening', type: 'yesno',
    text: 'Is your system used in law enforcement, migration/asylum processing, administration of justice, or to influence elections or referendums?',
    definition: 'Includes AI for individual risk profiling in criminal investigations, evidence evaluation, asylum application processing, border risk assessment, or assisting judicial decisions. Narrow law enforcement exceptions may apply.',
    defLink: LINKS.annexIII, defLinkLabel: 'Annex III — High-risk uses',
    depends: { id: 'q_is_ai', values: ['yes', 'unsure'] },
    risk: 'high'
  },
  {
    id: 'q_high_6', section: 'High-risk screening', type: 'yesno',
    text: 'Does your system perform biometric identification, categorisation, or emotion recognition in contexts covered by Annex III?',
    definition: 'Remote biometric identification systems (post-deployment or real-time in public spaces), and emotion recognition in covered contexts. Note: real-time remote biometric ID in public spaces by law enforcement is separately addressed under prohibited practices with narrow exceptions.',
    defLink: LINKS.annexIII, defLinkLabel: 'Annex III — High-risk uses',
    depends: { id: 'q_is_ai', values: ['yes', 'unsure'] },
    risk: 'high'
  },
  {
    id: 'q_annex1a', section: 'High-risk screening', type: 'yesno',
    text: "Is your AI a safety component of (or itself) a medical device, in-vitro diagnostic, toy, lift, radio or pressure equipment, protective equipment, cableway, gas appliance, recreational craft or explosive-atmosphere equipment that needs third-party conformity assessment?",
    definition: "Annex I Section A products. Both conditions must apply: the AI is the product or its safety component, and the product needs third-party conformity assessment (Art. 6(1)).",
    defLink: 'https://artificialintelligenceact.eu/annex/1/', defLinkLabel: 'Annex I — product legislation',
    depends: { id: 'q_is_ai', values: ['yes', 'unsure'] },
    risk: 'high_annex1a'
  },
  {
    id: 'q_annex1b', section: 'High-risk screening', type: 'yesno',
    text: "Is your AI a safety component of (or itself) machinery, a motor, agricultural or two/three-wheel vehicle, rail system, marine equipment or civil aviation product that needs third-party conformity assessment?",
    definition: "Annex I Section B. Most AI Act requirements do not apply directly here; they come in through the sector legislation (Art. 2(2)). The Digital Omnibus moved machinery into this group.",
    defLink: 'https://artificialintelligenceact.eu/annex/1/', defLinkLabel: 'Annex I — product legislation',
    depends: { id: 'q_is_ai', values: ['yes', 'unsure'] },
    risk: 'high_annex1b'
  },
  // Section 6 — Limited risk
  {
    id: 'q_limited_1', section: 'Limited risk / transparency', type: 'yesno',
    text: 'Does your system interact conversationally with users — chatbot, virtual agent, or voice assistant?',
    definition: 'Providers must design systems so people know they are interacting with AI, unless that is obvious (Art. 50(1)).',
    defLink: LINKS.art50, defLinkLabel: 'Art. 50 — Transparency obligations',
    depends: { id: 'q_is_ai', values: ['yes', 'unsure'] },
    risk: 'limited'
  },
  {
    id: 'q_limited_2', section: 'Limited risk / transparency', type: 'yesno',
    text: "Does your system generate synthetic audio, images, video or text?",
    definition: "Providers must mark outputs in a machine-readable format so they can be detected as artificially generated (Art. 50(2)). Assistive standard editing is exempt.",
    defLink: LINKS.art50, defLinkLabel: 'Art. 50 — Transparency obligations',
    depends: { id: 'q_is_ai', values: ['yes', 'unsure'] },
    risk: 'limited'
  },
  {
    id: 'q_limited_3', section: 'Limited risk / transparency', type: 'yesno',
    text: "Do you publish deepfakes, or AI-generated text that informs the public on matters of public interest?",
    definition: "Deployers must disclose that the content is artificially generated or manipulated (Art. 50(4)). Lighter rules apply to evidently artistic or satirical work, and to text under human editorial responsibility.",
    defLink: LINKS.art50, defLinkLabel: 'Art. 50 — Transparency obligations',
    depends: { id: 'q_is_ai', values: ['yes', 'unsure'] },
    risk: 'limited'
  },
  {
    id: 'q_limited_4', section: 'Limited risk / transparency', type: 'yesno',
    text: "Are people exposed to an emotion recognition or biometric categorisation system that you use?",
    definition: "Deployers must inform the people exposed (Art. 50(3)). Some of these uses are also prohibited or high-risk.",
    defLink: LINKS.art50, defLinkLabel: 'Art. 50 — Transparency obligations',
    depends: { id: 'q_is_ai', values: ['yes', 'unsure'] },
    risk: 'limited'
  },
  // Section 6b — UK workplace AI
  {
    id: 'q_uk_workplace', section: 'UK-specific risks', type: 'yesno',
    text: 'Does your AI system make or influence decisions about employees or job applicants — including hiring, performance evaluation, pay, or dismissal?',
    definition: 'In the UK, workplace AI must comply with the Equality Act 2010 (no discrimination across 9 protected characteristics), Employment Rights Act 1996 (unfair dismissal), and UK GDPR for employee data. The Data (Use and Access) Act 2025 also affects automated employment decisions. EHRC guidance specifically addresses algorithmic decision-making and discrimination.',
    defLink: 'https://www.equalityhumanrights.com/en/advice-and-guidance/artificial-intelligence', defLinkLabel: 'EHRC AI and equality guidance',
    depends: { id: 'q_jurisdiction', values: ['uk', 'both_j'] },
    risk: 'uk_workplace'
  },
  {
    id: 'q_uk_platform', section: 'UK-specific risks', type: 'yesno',
    text: 'Do you operate an online platform that uses AI to recommend, moderate, or generate content accessible to UK users?',
    definition: 'The Online Safety Act 2023 (Ofcom) applies to platforms using AI for content recommendation, moderation, or generation. Duties include tackling AI-generated illegal content, protecting children from harmful algorithmic recommendations, and (from Feb 2026) non-consensual deepfakes are criminal. The Data (Use and Access) Act 2025 also affects algorithmic accountability for services processing children\'s data.',
    defLink: 'https://www.ofcom.org.uk/online-safety', defLinkLabel: 'Ofcom — Online Safety Act guidance',
    depends: { id: 'q_jurisdiction', values: ['uk', 'both_j'] },
    risk: 'uk_platform'
  },
  // Section 7 — GPAI
  {
    id: 'q_gpai_1', section: 'General-purpose AI model', type: 'yesno',
    text: 'Is your system a general-purpose AI model — trained on broad data, capable of a wide range of tasks, and usable across multiple contexts?',
    definition: 'GPAI models are trained using large amounts of data and capable of general competence across diverse tasks — typical examples are large language models (LLMs) and multimodal foundation models. Models trained for a single specific task only (e.g. a spam classifier) are NOT GPAI models.',
    defLink: LINKS.guideGPAI, defLinkLabel: 'Official GPAI Guidelines (PDF)',
    depends: null,
    risk: 'gpai'
  },
  {
    id: 'q_gpai_2', section: 'General-purpose AI model', type: 'yesno',
    text: 'Was your GPAI model trained using compute at or above 10²⁵ FLOPs, or has the AI Office designated it as presenting systemic risk?',
    definition: 'Above 10²⁵ FLOPs a GPAI model is presumed to present systemic risk (Art. 51(2)). Providers may argue that theirs does not, and the Commission can also designate models.',
    defLink: LINKS.art51, defLinkLabel: 'Art. 51 — Systemic risk classification',
    depends: { id: 'q_gpai_1', values: ['yes', 'unsure'] },
    risk: 'gpai_systemic'
  },
  {
    id: 'q_gpai_open', section: 'General-purpose AI model', type: 'yesno',
    text: 'Is your GPAI model released under a free and open-source licence, with its weights, architecture and usage information publicly available?',
    definition: 'Open-weight (open-source) GPAI models benefit from a partial exemption: they only need to comply with copyright policy and the training data summary requirement — unless they also present systemic risk. Fine-tuning or modifying an open-weight model may reinstate full obligations.',
    defLink: LINKS.guideGPAI, defLinkLabel: 'Official GPAI Guidelines (PDF)',
    depends: { id: 'q_gpai_1', values: ['yes', 'unsure'] },
    risk: 'gpai_open'
  },
]
