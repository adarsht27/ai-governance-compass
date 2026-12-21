// ─── EU AI ACT DATA ──────────────────────────────────────────────────────────
// Source: Regulation (EU) 2024/1689 as amended by Regulation (EU) 2026/1744
const AI_ACT = 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj'
const OMNIBUS = 'https://eur-lex.europa.eu/eli/reg/2026/1744/oj'
const GPAI_GUIDANCE = 'https://digital-strategy.ec.europa.eu/en/policies/guidelines-gpai-providers'
const CHECKED = '2026-12-21'

export const EU_TIMELINE = [
  { date: "1 Aug 2024", label: "Act enters into force", status: "done", detail: "Regulation (EU) 2024/1689 officially entered into force." },
  { date: "2 Feb 2025", label: "Prohibited AI & AI literacy", status: "done", detail: "Article 5 prohibitions enforceable. Article 4 AI literacy obligations apply to providers and deployers." },
  { date: "2 Aug 2025", label: "GPAI model obligations", status: "done", detail: "Chapter V obligations for all general-purpose AI model providers. Governance infrastructure (Notified Bodies, national authorities) must be operational." },
  { date: "2 Aug 2026", label: "High-risk AI (Annex III)", status: "upcoming", detail: "Full compliance for high-risk systems listed in Annex III (employment, credit, education, law enforcement, etc.). Note: Digital Omnibus proposal in trilogue may delay to Dec 2027." },
  { date: "2 Aug 2027", label: "High-risk AI (Annex I products)", status: "future", detail: "High-risk AI embedded in regulated products (medical devices, machinery, vehicles) under Annex I. Legacy GPAI also fully covered by this date." },
  { date: "31 Dec 2030", label: "Large-scale IT systems", status: "future", detail: "AI components in large-scale EU IT systems (Annex X, e.g. Schengen, Eurodac) must comply." },
  { date: "11 Dec 2027", label: "Cyber Resilience Act applies", status: "future", detail: "Regulation (EU) 2024/2847 (CRA) introduces horizontal cybersecurity requirements for all products with digital elements — including AI products. Overlaps with AI Act for AI-embedded products. Manufacturers of AI systems must comply with both." },
  { date: "16 Jun 2026", label: "Digital Omnibus amendments", status: "future", detail: "EP approved 423-57 on 16 Jun 2026. Awaiting formal Council adoption (expected Jul 2026). Key changes: Annex III high-risk → 2 Dec 2027; Annex I products → 2 Aug 2028; watermarking → 2 Dec 2026; nudifier apps and CSAM generation banned from 2 Dec 2026 (new Art. 5 prohibitions); AI literacy softened from 'ensure' to 'take measures to support'; safety component definition narrowed." },
]

export const EU_RISK_TIERS = [
  {
    id: "unacceptable",
    label: "Unacceptable risk",
    shortLabel: "Prohibited",
    color: "#c0392b",
    bg: "#fdf2f1",
    border: "#f5c6c2",
    icon: "⊗",
    article: "Article 5",
    source: OMNIBUS, lastChecked: CHECKED,
    status: "Banned since 2 Feb 2025; two bans added from 2 Dec 2026",
    description: "AI practices incompatible with EU fundamental rights. Banned from the EU market.",
    examples: [
      "Subliminal or deceptive manipulation causing significant harm",
      "Exploiting vulnerabilities of age, disability, or socioeconomic status",
      "Biometric categorisation inferring race, political opinions, trade union membership, religious or philosophical beliefs, sex life or sexual orientation",
      "Social scoring, by anyone, leading to unjustified or out-of-context detrimental treatment",
      "Predictive policing based solely on profiling / personality traits",
      "Compiling facial recognition databases via untargeted scraping",
      "Emotion recognition in workplaces or educational institutions (except medical/safety)",
      "Real-time remote biometric ID in public spaces for law enforcement (narrow exceptions only)",
      "AI generating non-consensual intimate material (\"nudifier\" apps), from 2 Dec 2026",
      "AI generating child sexual abuse material, from 2 Dec 2026"
    ],
    obligations: [],
    penalties: "€35M or 7% of global annual turnover (whichever is higher)",
    providerObligations: [],
    deployerObligations: []
  },
  {
    id: "high",
    label: "High risk",
    shortLabel: "High risk",
    color: "#b7770d",
    bg: "#fef9ee",
    border: "#f9e4b0",
    icon: "▲",
    article: "Art. 6, Annex I and III",
    source: OMNIBUS, lastChecked: CHECKED,
    status: "Annex III: 2 Dec 2027 | Annex I: 2 Aug 2028",
    description: "AI systems that significantly impact health, safety, or fundamental rights. Subject to strict pre-market conformity assessment and ongoing obligations.",
    annexIII: [
      { sector: "Biometrics", uses: ["Remote biometric ID systems", "Biometric categorisation inferring sensitive attributes", "Emotion recognition systems"] },
      { sector: "Critical infrastructure", uses: ["Safety components in managing critical digital infrastructure, road traffic, or the supply of water, gas, heating or electricity"] },
      { sector: "Education & training", uses: ["Access/admission/assignment to educational institutions", "Evaluating learning outcomes", "Assessing appropriate education level", "Monitoring prohibited behaviour during tests"] },
      { sector: "Employment and access to self-employment", uses: ["Targeted job advertising", "CV screening and filtering", "Evaluating candidates in interviews", "Promotion, termination, task allocation", "Performance monitoring and evaluation"] },
      { sector: "Essential services", uses: ["Benefits eligibility and allocation by public authorities", "Creditworthiness evaluation (except fraud detection)", "Emergency call prioritisation (police, fire, medical)", "Life and health insurance risk assessment and pricing"] },
      { sector: "Law enforcement", uses: ["Individual risk assessment for victimhood", "Polygraphs", "Evidence reliability evaluation", "Offending/re-offending risk assessment", "Profiling during criminal investigations"] },
      { sector: "Migration & asylum", uses: ["Polygraphs in migration contexts", "Irregular migration / health risk assessments", "Asylum/visa/residence permit examination", "Individual detection and recognition at borders"] },
      { sector: "Justice & democracy", uses: ["AI assisting judicial authorities to research and apply the law", "Alternative dispute resolution AI", "Influencing election/referendum outcomes or voting behaviour"] }
    ],
    examples: [
      "Employment: CV screening, interview evaluation, promotion and termination decisions",
      "Education: access to institutions, learning outcome assessment, exam monitoring",
      "Credit scoring, life and health insurance pricing, essential public benefit allocation",
      "Safety components in critical digital infrastructure, road traffic and utilities",
      "Law enforcement: victim and offender risk assessment, evidence evaluation, profiling",
      "Migration, asylum and border management",
      "Administration of justice and AI influencing elections or voting behaviour",
      "Remote biometric identification, biometric categorisation and emotion recognition"
    ],
    annexIIntro: "AI that is a product, or a safety component of a product, covered by EU product legislation is high-risk if that product needs third-party conformity assessment (Art. 6(1)). Obligations apply from 2 August 2028. Which section of Annex I the legislation is in decides how much of the AI Act applies.",
    annexISections: {
      A: "Section A: the AI Act’s high-risk requirements apply, checked within the product’s own conformity assessment.",
      B: "Section B: only Art. 6(1), 60a and 102–112 of the AI Act apply directly; requirements arrive through the sector legislation (Art. 2(2))."
    },
    annexIFootnote: "Not every use of AI in these products is a safety function: systems used only for user assistance, performance optimisation, convenience or quality control are not safety components unless their failure would endanger health or safety (Art. 6(1a)–(1b)).",
    annexI: [
      { section: "A", sector: "Medical devices and diagnostics", law: "Regulations (EU) 2017/745 and 2017/746", examples: ["Software that is a medical device", "AI safety functions in diagnostic equipment"] },
      { section: "A", sector: "Toys", law: "Directive 2009/48/EC", examples: ["AI safety functions in connected toys"] },
      { section: "A", sector: "Lifts and cableways", law: "Directive 2014/33/EU, Regulation (EU) 2016/424", examples: ["AI that controls safety functions"] },
      { section: "A", sector: "Pressure, gas and explosive-atmosphere equipment", law: "Directives 2014/68/EU and 2014/34/EU, Regulation (EU) 2016/426", examples: ["AI shut-off or protective functions"] },
      { section: "A", sector: "Radio and personal protective equipment", law: "Directive 2014/53/EU, Regulation (EU) 2016/425", examples: ["AI safety functions in wearables"] },
      { section: "A", sector: "Recreational craft", law: "Directive 2013/53/EU", examples: ["AI safety functions on leisure boats"] },
      { section: "B", sector: "Machinery", law: "Regulation (EU) 2023/1230", examples: ["AI safety functions in industrial robots"] },
      { section: "B", sector: "Motor vehicles", law: "Regulations (EU) 2018/858 and 2019/2144", examples: ["Driver assistance and automated driving"] },
      { section: "B", sector: "Agricultural and two or three-wheel vehicles", law: "Regulations (EU) 167/2013 and 168/2013", examples: ["Automated safety functions"] },
      { section: "B", sector: "Rail", law: "Directive (EU) 2016/797", examples: ["Signalling and train control"] },
      { section: "B", sector: "Marine equipment", law: "Directive 2014/90/EU", examples: ["Navigation safety equipment"] },
      { section: "B", sector: "Civil aviation", law: "Regulations (EC) 300/2008 and (EU) 2018/1139", examples: ["Unmanned aircraft systems", "Aviation security equipment"] }
    ],
    providerObligations: [
      { id: "rms", label: "Risk management system", detail: "Documented, iterative process throughout the entire lifecycle. Must identify, analyse, evaluate and mitigate risks." },
      { id: "data", label: "Data governance", detail: "Training, validation and testing data must be relevant, sufficiently representative and, to the best extent possible, free of errors and complete for the intended purpose." },
      { id: "docs", label: "Technical documentation", detail: "Before market placement: detailed technical documentation demonstrating compliance, available to national authorities on request." },
      { id: "logs", label: "Automatic record-keeping", detail: "System must automatically log events relevant to identifying risks and substantial modifications throughout its lifecycle." },
      { id: "transparency", label: "Instructions for use", detail: "Clear, understandable instructions for downstream deployers, including system capabilities, limitations, and human oversight measures." },
      { id: "oversight", label: "Human oversight design", detail: "Design must allow deployers to implement effective human oversight — including ability to understand, monitor, intervene, override, and stop the system." },
      { id: "accuracy", label: "Accuracy, robustness & cybersecurity", detail: "Appropriate and declared accuracy metrics. Resilience to errors, faults, inconsistencies. Protection against adversarial manipulation." },
      { id: "qms", label: "Quality management system", detail: "Documented QMS covering strategy, design, development, testing, deployment, monitoring, corrective actions, and supplier management." },
      { id: "conformity", label: "Conformity assessment", detail: "Before market placement. Most Annex III systems use internal control (Annex VI); biometric systems may need a notified body (Annex VII), for example where no harmonised standard is applied (Art. 43)." },
      { id: "declaration", label: "EU declaration of conformity", detail: "Written declaration that the system meets all applicable requirements. Must be kept for 10 years." },
      { id: "ce", label: "CE marking", detail: "Affix CE marking before placing the system on the EU market." },
      { id: "register", label: "EU database registration", detail: "Register Annex III systems in the EU database before placing them on the market or putting them into service (Art. 49)." },
      { id: "post_market", label: "Post-market monitoring", detail: "Systematic collection and review of performance data throughout the lifecycle. Report serious incidents to national authorities without undue delay." },
      { id: "literacy", label: "AI literacy", detail: "Take measures to support the AI literacy of staff and others operating AI systems on your behalf (Art. 4)." }
    ],
    deployerObligations: [
      "Assign human oversight to competent, trained individuals",
      "Use the system only for its intended purpose as per instructions",
      "Monitor system operation and suspend if risks detected",
      "Inform provider if serious incidents occur",
      "Keep logs under your control for at least 6 months",
      "Inform workers and their representatives before using a high-risk system at work",
      "Fundamental rights impact assessment: public-law bodies, private providers of public services, and credit or life/health insurance uses (not critical infrastructure)",
      "Inform individuals that a high-risk system is used in decisions about them"
    ],
    penalties: "€15M or 3% of global annual turnover"
  },
  {
    id: "limited",
    label: "Transparency (limited) risk",
    shortLabel: "Limited risk",
    color: "#1a3a6e",
    bg: "#eef3fa",
    border: "#b8cce4",
    icon: "◎",
    article: "Article 50",
    source: AI_ACT, lastChecked: CHECKED,
    status: "Applies since 2 Aug 2026",
    description: "Transparency obligations. They apply on top of high-risk obligations where both fit.",
    examples: [
      "Chatbots and other AI that interacts with people",
      "Generators of synthetic audio, images, video or text",
      "Deepfakes and AI-written text informing the public",
      "Emotion recognition and biometric categorisation (which can also be high-risk or prohibited)"
    ],
    providerObligations: [
      { id: "disclose_ai", label: "Disclose AI interaction", detail: "Design systems so people know they are interacting with AI, unless that is obvious (Art. 50(1))." },
      { id: "mark_synthetic", label: "Mark synthetic output", detail: "Mark generated audio, images, video and text in a machine-readable, detectable way (Art. 50(2)). Systems on the market before 2 Aug 2026 had until 2 Dec 2026." }
    ],
    deployerObligations: [
      "Inform people exposed to emotion recognition or biometric categorisation (Art. 50(3))",
      "Disclose deepfakes, and AI-generated text published to inform the public (Art. 50(4))"
    ],
    penalties: "€15M or 3% of global annual turnover"
  },
  {
    id: "minimal",
    label: "Minimal / no risk",
    shortLabel: "Minimal risk",
    color: "#1e6b45",
    bg: "#edf7f1",
    border: "#a9dfc4",
    icon: "○",
    article: "Art. 95",
    source: AI_ACT, lastChecked: CHECKED,
    status: "No tier-specific obligations; voluntary codes encouraged",
    description: "The vast majority of AI systems. No specific AI Act obligations apply, but general product safety law and other sector rules still govern.",
    examples: [
      "AI-enabled video games",
      "Spam and content filters",
      "AI-powered recommendation engines",
      "Inventory management and logistics optimisation",
      "Industrial quality control AI",
      "Predictive maintenance (non-safety-critical)"
    ],
    providerObligations: [
      { id: "voluntary", label: "Voluntary codes of conduct", detail: "Providers are encouraged — but not required — to adhere to voluntary codes of conduct covering requirements similar to high-risk systems." }
    ],
    deployerObligations: [
      "General product safety and consumer protection law still applies",
      "GDPR applies where personal data is processed",
      "AI literacy measures still apply (Art. 4)",
      "Sector-specific regulations remain in force"
    ],
    penalties: "No AI Act-specific penalties, but other applicable law enforced"
  }
]

export const GPAI_TIERS = [
  {
    id: "all_gpai",
    label: "All GPAI model providers",
    threshold: "Models with significant generality; the Commission uses training compute above 10²³ FLOPs as an indicator",
    obligations: [
      "Technical documentation (training process, evaluation results)",
      "Information for downstream providers (capabilities, limitations)",
      "Policy to comply with EU copyright law",
      "Public summary of training content (AI Office template)"
    ],
    openSource: "Models released under a free and open-source licence with public parameters are exempt from the documentation and downstream-information duties (unless they present systemic risk). Copyright policy and training summary still apply.",
    source: AI_ACT, lastChecked: CHECKED,
  },
  {
    id: "systemic",
    label: "Systemic risk GPAI providers",
    threshold: "Training compute above 10²⁵ FLOPs (presumption), or designated by the Commission",
    obligations: [
      "All standard GPAI obligations above, PLUS:",
      "Model evaluations including adversarial testing",
      "Systemic risk assessment and mitigation",
      "Report serious incidents to the AI Office without undue delay",
      "Adequate cybersecurity protection",
      "Notify the Commission within 2 weeks of meeting the threshold"
    ],
    codeOfPractice: "Published July 2025. Providers may rely on it to demonstrate compliance until harmonised standards exist (Art. 53(4), 55(2)).",
    penalty: "€15M or 3% of global annual turnover (Art. 101)",
    source: AI_ACT, lastChecked: CHECKED,
  }
]

export const GPAI_NOTES = [
  {
    id: "definition",
    text: "A general-purpose AI model displays significant generality, can competently perform a wide range of distinct tasks, and can be integrated into a variety of downstream systems. Models used only for research, development or prototyping before market release are excluded.",
    source: AI_ACT, lastChecked: CHECKED
  },
  {
    id: "openSource",
    text: "Models released under a free and open-source licence, with weights, architecture and usage information public, only need the copyright policy and training content summary, unless they present systemic risk (Art. 53(2)).",
    source: AI_ACT, lastChecked: CHECKED
  },
  {
    id: "notification",
    text: "A provider whose model meets the systemic-risk threshold must notify the Commission without delay and within two weeks (Art. 52(1)). It may argue that the model nevertheless presents no systemic risk. The Commission can also designate models, including after an alert from the scientific panel.",
    source: AI_ACT, lastChecked: CHECKED
  }
]

export const VALUE_CHAIN = [
  { role: "GPAI model provider", eg: "Developers of foundation models", duty: "Technical documentation, information for downstream providers, copyright policy, training summary. With systemic risk: adversarial testing, incident reporting, cybersecurity.", source: AI_ACT, lastChecked: CHECKED, },
  { role: "Downstream provider", eg: "A company building a product on a foundation model", duty: "Receives documentation from the model provider. Building a high-risk system brings high-risk provider obligations.", source: AI_ACT, lastChecked: CHECKED, },
  { role: "Deployer", eg: "An organisation using that product professionally", duty: "Uses the system as instructed. If the system is high-risk, deployer obligations apply, including human oversight.", source: AI_ACT, lastChecked: CHECKED, }
]

export const EU_ROLES = [
  {
    role: "Provider",
    source: AI_ACT, lastChecked: CHECKED,
    description: "Develops the AI system and places it on the EU market or puts it into service. Heaviest obligations.",
    whoQualifies: "Software companies, AI startups, in-house teams building AI for others, fine-tuners who substantially modify a base model",
    keyDuties: ["Technical documentation", "Conformity assessment", "CE marking", "Database registration", "Post-market monitoring", "QMS"]
  },
  {
    role: "Deployer",
    source: OMNIBUS, lastChecked: CHECKED,
    description: "Uses an AI system in a professional context. Must comply even if they did not build the system.",
    whoQualifies: "HR departments using AI screening tools, banks using AI credit scoring, hospitals using AI diagnostics",
    keyDuties: ["Assign human oversight", "Monitor system operation", "Report incidents to provider", "Fundamental rights impact assessment (public services, credit, insurance)", "Keep logs 6 months"]
  },
  {
    role: "Importer",
    source: AI_ACT, lastChecked: CHECKED,
    description: "Places a third-country provider's AI system on the EU market.",
    whoQualifies: "EU-based distributors, resellers of non-EU AI products",
    keyDuties: ["Verify conformity assessment was done", "Verify CE marking and declaration", "Check technical documentation and authorised representative", "10-year record-keeping"]
  },
  {
    role: "Distributor",
    source: AI_ACT, lastChecked: CHECKED,
    description: "Makes an AI system available on the EU market without modifying it.",
    whoQualifies: "App stores, marketplaces distributing AI products",
    keyDuties: ["Verify CE marking and labelling", "Verify provider documentation in place", "Report non-compliant systems to market surveillance authorities"]
  }
]

// ─── UK FRAMEWORK DATA ───────────────────────────────────────────────────────
// Source: DSIT White Paper Response (Feb 2024), Implementing UK AI Regulatory Principles guidance

export const UK_PRINCIPLES = [
  {
    id: "safety",
    label: "Safety, security & robustness",
    icon: "🛡",
    color: "#1a5276",
    description: "AI systems should function in a safe, secure and robust way across their lifecycle.",
    keyQuestions: [
      "Have you identified and mitigated foreseeable risks of harm?",
      "Is your system resilient to adversarial attacks or unexpected inputs?",
      "Have you tested for failure modes and edge cases?",
      "Do you have incident detection and response processes?"
    ],
    regulators: ["HSE (workplace/industrial AI)", "MHRA (medical devices)", "CAA (aviation)", "DESNZ (energy)"],
    existingLaw: "Health & Safety at Work Act 1974, Product Safety Regulations, sector-specific safety legislation",
    dsitGuidance: "Regulators should publish sector-specific guidance on AI safety risks. Risk-proportionate approach: higher stakes = stricter expectations."
  },
  {
    id: "transparency",
    label: "Transparency & explainability",
    icon: "🔍",
    color: "#1a3a6e",
    description: "Appropriate transparency about AI systems and their decisions, with explanations where needed.",
    keyQuestions: [
      "Do users know they are interacting with AI?",
      "Can your system provide explanations of its decisions proportionate to their impact?",
      "Is information about your AI system publicly available?",
      "Do affected individuals receive meaningful information about automated decisions?"
    ],
    regulators: ["ICO (data protection)", "FCA (financial services)", "CQC (health/social care)"],
    existingLaw: "UK GDPR Article 22 (automated decision-making), DPA 2018, FCA Consumer Duty",
    dsitGuidance: "Explainability requirement scales with impact. High-stakes decisions require greater transparency. ICO has published AI and data protection guidance."
  },
  {
    id: "fairness",
    label: "Fairness",
    icon: "⚖",
    color: "#1e6b45",
    description: "AI should not generate unlawfully discriminatory outputs or perpetuate harmful biases.",
    keyQuestions: [
      "Have you tested for bias across protected characteristics?",
      "Are your training datasets representative?",
      "Do outcomes differ inequitably across demographic groups?",
      "Do you have processes to monitor and correct discrimination post-deployment?"
    ],
    regulators: ["EHRC (equality)", "ICO (data/algorithmic fairness)", "FCA (consumer duty, fair outcomes)"],
    existingLaw: "Equality Act 2010, UK GDPR, FCA Consumer Duty, Public Sector Equality Duty",
    dsitGuidance: "Existing equality law applies to AI decisions. Fairness testing and bias auditing are expected good practice, especially in high-stakes contexts."
  },
  {
    id: "accountability",
    label: "Accountability & governance",
    icon: "📋",
    color: "#7d3c98",
    description: "Clear governance structures and accountability for AI outcomes within organisations.",
    keyQuestions: [
      "Is there a named senior individual accountable for AI governance?",
      "Do you have an AI risk register?",
      "Are there clear policies covering AI procurement, development, and deployment?",
      "Are staff trained in AI governance and responsible use?"
    ],
    regulators: ["FCA/PRA (Senior Managers Regime)", "ICO (DPO obligations)", "CQC", "Ofcom"],
    existingLaw: "Companies Act 2006, Senior Managers & Certification Regime (SMCR), UK Corporate Governance Code",
    dsitGuidance: "Senior management ownership of AI risk is expected. Boards should understand and engage with AI-related risks. Moore Barlow (Sep 2025): AI risk register and audit trails recommended as baseline."
  },
  {
    id: "contestability",
    label: "Contestability & redress",
    icon: "🔄",
    color: "#b7770d",
    description: "People should have meaningful ability to challenge AI decisions and seek redress for harms.",
    keyQuestions: [
      "Can affected individuals find out how an AI decision was made?",
      "Is there a clear complaints and appeals process?",
      "Have you mapped applicable rights (subject access, human review)?",
      "Can your system pause automated decisions pending human review?"
    ],
    regulators: ["ICO (subject access rights)", "Financial Ombudsman", "Parliamentary Ombudsman", "Sector ombudsmen"],
    existingLaw: "UK GDPR Article 22 (right to human review of automated decisions), Consumer Rights Act 2015, Human Rights Act 1998",
    dsitGuidance: "Organisations should map existing redress mechanisms and ensure they are effective for AI-impacted decisions. New AI-specific rights may follow future legislation."
  }
]

export const UK_REGULATORS = [
  { name: "ICO", full: "Information Commissioner's Office", focus: "Data protection, algorithmic fairness, automated decision-making", ai_guidance: "Guidance on AI and data protection (2023), Explaining AI decisions" },
  { name: "FCA", full: "Financial Conduct Authority", focus: "Financial services AI: lending, trading, insurance, robo-advice", ai_guidance: "AI discussion paper (2022), Consumer Duty (2023)" },
  { name: "CMA", full: "Competition & Markets Authority", focus: "Competition impacts of AI, AI foundation models market study", ai_guidance: "Foundation Models review (2023–24)" },
  { name: "Ofcom", full: "Office of Communications", focus: "AI in media, broadcast, telecoms; Online Safety Act", ai_guidance: "AI in media guidance, Online Safety Act AI provisions" },
  { name: "MHRA", full: "Medicines & Healthcare products Regulatory Agency", focus: "AI medical devices, Software as a Medical Device (SaMD)", ai_guidance: "Software and AI as a Medical Device guidance" },
  { name: "HSE", full: "Health & Safety Executive", focus: "AI in industrial settings, workplace safety", ai_guidance: "Research on AI safety risks in workplaces" },
  { name: "CQC", full: "Care Quality Commission", focus: "AI in health and social care settings", ai_guidance: "AI in health and social care regulatory approach" },
  { name: "CAA", full: "Civil Aviation Authority", focus: "AI in aviation, autonomous systems", ai_guidance: "CAP 2262: Regulation of AI in aviation" },
  { name: "DSIT", full: "Dept for Science, Innovation & Technology", focus: "Central coordination, principles framework, AISI", ai_guidance: "White Paper response (Feb 2024), DSIT Implementing Principles Guidance" },
  { name: "EHRC", full: "Equality and Human Rights Commission", focus: "AI discrimination, algorithmic bias in employment and services", ai_guidance: "Guidance on AI and the Equality Act 2010; algorithmic decision-making and protected characteristics" },
  { name: "Ofcom", full: "Office of Communications", focus: "Online Safety Act 2023: AI-generated content, deepfakes, algorithmic recommendations, platform duties", ai_guidance: "Online Safety Act codes of practice; AI-generated illegal content guidance" }
]

export const UK_KEY_LAWS = [
  {
    id: "duaa",
    label: "Data (Use and Access) Act 2025",
    shortLabel: "DUAA 2025",
    status: "In force (phased Jun 2025 – Jun 2026)",
    color: "#1a5276",
    description: "Significantly updates UK data governance with direct implications for AI systems.",
    keyProvisions: [
      "Relaxes UK GDPR Article 22 restrictions on automated decision-making — more flexibility but fairness safeguards remain",
      "Revised Data Subject Access Requests (DSARs) — new timelines and exemptions affecting AI transparency",
      "Stricter duties for children's data processing — AI systems interacting with children face tighter rules",
      "New complaints procedure for individuals affected by automated decisions",
      "Provisions affecting AI training datasets and copyright for AI-generated outputs"
    ],
    relevantTo: "Any organisation using AI to process personal data, make automated decisions, or operating services used by children"
  },
  {
    id: "osa",
    label: "Online Safety Act 2023",
    shortLabel: "OSA 2023",
    status: "In force — Ofcom codes of practice being issued 2024–2026",
    color: "#7d3c98",
    description: "Imposes duties on platforms to tackle illegal and harmful content including AI-generated deepfakes and harmful algorithmic recommendations.",
    keyProvisions: [
      "Platforms must proactively tackle AI-generated illegal content (CSAM, terrorism, fraud)",
      "Non-consensual AI-generated intimate images (deepfakes) — criminal offences added Feb 2026",
      "Algorithmic curation and recommendation systems must be risk-assessed",
      "Children's safety duties apply to AI-powered recommendation algorithms",
      "Ofcom can require platforms to use accredited technology to identify and remove illegal content"
    ],
    relevantTo: "Online platforms, social media, search engines, and services deploying AI for content recommendation or moderation"
  },
  {
    id: "equality",
    label: "Equality Act 2010",
    shortLabel: "Equality Act",
    status: "In force — applied to AI by EHRC guidance",
    color: "#1e6b45",
    description: "Applies directly to AI decisions affecting individuals with protected characteristics.",
    keyProvisions: [
      "Direct and indirect discrimination by AI systems is unlawful across 9 protected characteristics",
      "Public Sector Equality Duty requires public bodies to consider equality impacts of AI deployment",
      "Employers using AI in recruitment, performance, or termination must ensure no discriminatory outcomes",
      "AI producing disproportionately adverse outcomes for protected groups may constitute indirect discrimination even without intent"
    ],
    relevantTo: "All organisations using AI in employment, service provision, housing, or education"
  },
  {
    id: "ai_bill",
    label: "Artificial Intelligence (Regulation) Bill",
    shortLabel: "AI Regulation Bill",
    status: "Private Member's Bill — not yet law. Government AI Bill expected 2026",
    color: "#b7770d",
    description: "Proposed legislation to establish an AI Authority with cross-sectoral coordination powers and binding codes of practice.",
    keyProvisions: [
      "Would establish a statutory AI Authority with binding code-of-practice powers",
      "Mandatory registration of high-risk AI systems",
      "Government has signalled a more comprehensive official AI Bill is planned for 2026",
      "No government backing yet — watch this space for direction of travel"
    ],
    relevantTo: "Future-watch — signals direction of UK AI legislation"
  }
]

export const UK_COMPLIANCE_STEPS = [
  { step: 1, label: "Map your AI systems", detail: "Identify every AI system in use or development. Document its purpose, data inputs, outputs, and who is affected." },
  { step: 2, label: "Identify your regulators", detail: "Determine which sectoral regulators apply. Financial services → FCA. Health → MHRA/CQC. Employment → EHRC/ICO. Multiple regulators may apply simultaneously." },
  { step: 3, label: "Read sector-specific AI guidance", detail: "Each regulator has published or is publishing sector-specific AI guidance. These are your primary compliance targets, not a single UK AI Act." },
  { step: 4, label: "Apply the five principles", detail: "For each AI system, assess compliance with safety, transparency, fairness, accountability, and contestability. Document your assessment." },
  { step: 5, label: "Establish AI governance", detail: "Create an AI risk register. Assign board-level accountability. Develop an AI policy covering procurement, development, and deployment decisions." },
  { step: 6, label: "Ensure data protection compliance", detail: "UK GDPR applies whenever personal data is processed. Conduct DPIAs for high-risk AI. Review automated decision-making controls (Article 22)." },
  { step: 7, label: "Build audit trails", detail: "Document how AI systems function, how they were trained, what testing occurred, what monitoring is in place. These records are essential for regulator review." },
  { step: 8, label: "Check Data (Use and Access) Act 2025 obligations", detail: "If your AI system processes personal data or makes automated decisions, review DUAA 2025. The Act relaxes some Article 22 restrictions but adds new requirements for children's data and automated decision complaints procedures." },
  { step: 9, label: "Check Online Safety Act 2023 if you run a platform", detail: "If you operate an online platform deploying AI for content recommendation, moderation, or generation, Ofcom's OSA codes of practice apply. Deepfake creation without consent is now a criminal offence (Feb 2026)." },
  { step: 10, label: "Consider EU AI Act dual compliance", detail: "If you operate in or affect the EU market, EU AI Act obligations apply regardless of where you are based. Building to EU standards satisfies UK principles too." }
]

// ─── COMPARISON DATA ─────────────────────────────────────────────────────────

export const COMPARISON = [
  { dimension: "Legal instrument", eu: "Binding Regulation — directly applicable law in all EU member states", uk: "Principles framework — non-statutory; regulators apply voluntary guidance", divergence: "high" },
  { dimension: "Scope", eu: "Applies to any provider or deployer whose system affects EU residents (extraterritorial)", uk: "Applies within UK-regulated sectors; no single overarching AI statute", divergence: "high" },
  { dimension: "Risk classification", eu: "Mandatory four-tier system (unacceptable / high / limited / minimal)", uk: "No mandated classification; each regulator determines risk proportionality", divergence: "high" },
  { dimension: "Conformity assessment", eu: "Mandatory pre-market conformity assessment for high-risk AI; CE marking required", uk: "No equivalent; sector regulators may require product approval processes", divergence: "high" },
  { dimension: "Enforcement body", eu: "EU AI Office (GPAI) + national market surveillance authorities (high-risk)", uk: "Existing sectoral regulators (FCA, ICO, CQC, etc.) — no single AI regulator", divergence: "medium" },
  { dimension: "Penalties", eu: "Up to €35M or 7% global turnover (prohibited); €15M or 3% (high-risk)", uk: "Existing regulator powers (e.g. ICO: up to £17.5M or 4% turnover under UK GDPR)", divergence: "medium" },
  { dimension: "GPAI / Foundation models", eu: "Dedicated Chapter V: transparency, copyright, systemic risk obligations", uk: "No equivalent legislation; voluntary agreements via AI Safety Institute", divergence: "high" },
  { dimension: "Transparency obligations", eu: "Specific transparency requirements for chatbots, deepfakes, AI-generated content", uk: "Principle-based; sector regulators (e.g. ICO) issue specific guidance", divergence: "medium" },
  { dimension: "Human oversight", eu: "Mandatory design requirement for high-risk AI systems", uk: "Expected under accountability and safety principles; no mandated design standard", divergence: "medium" },
  { dimension: "SME provisions", eu: "Reduced fees, simplified conformity, priority access to regulatory sandboxes", uk: "Proportionality expected but no formal SME carve-outs", divergence: "medium" },
  { dimension: "Data governance", eu: "Mandatory data quality and governance for high-risk AI training data", uk: "UK GDPR applies; no AI-specific data governance mandate beyond that", divergence: "medium" },
  { dimension: "Regulatory sandboxes", eu: "National authorities must offer AI regulatory sandboxes", uk: "DRCF AI & Digital Hub, FCA innovation sandbox; ad hoc rather than mandated", divergence: "low" },
  { dimension: "Post-market monitoring", eu: "Mandatory for high-risk providers: systematic data collection, incident reporting", uk: "Expected as good practice; existing sector obligations apply (e.g. FCA)", divergence: "medium" },
  { dimension: "AI literacy", eu: "Mandatory from Feb 2025: providers and deployers must ensure staff AI literacy", uk: "Encouraged but not mandated at national level; some regulators include in guidance", divergence: "high" },
  { dimension: "Isomorphism mechanism", eu: "Primarily coercive (legal mandate, penalties)", uk: "Primarily mimetic + normative (peer pressure, voluntary codes, regulator guidance)", divergence: "high" },
]
