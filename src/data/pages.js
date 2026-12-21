// One real page per tab: address, menu label and what search engines show.
export const SITE = {
  url: 'https://adarsht27.github.io/ai-governance-compass/',
  name: 'AI Governance Compass',
  goatcounter: 'adatri', // GoatCounter site code; empty means no counter
}

export const PAGES = [
  { id: 'home', slug: '', label: 'Overview', title: 'EU AI Act and UK AI Regulation Guide | AI Governance Compass', description: 'Free guide to EU AI Act compliance and UK AI regulation: risk categories, high-risk obligations, deadlines, fines and a compliance checker.' },
  { id: 'eu_risk', slug: 'eu-ai-act-risk-tiers', label: 'EU Risk Tiers', title: 'EU AI Act risk categories: high-risk and prohibited AI', description: 'The EU AI Act risk levels explained: prohibited practices, high-risk AI under Annex III and Annex I, provider and deployer duties and fines.' },
  { id: 'gpai', slug: 'gpai-models', label: 'GPAI Models', title: 'GPAI obligations under the EU AI Act: general-purpose AI', description: 'What providers of general-purpose AI models must do under the EU AI Act: documentation, copyright, systemic risk and open-source rules.' },
  { id: 'uk', slug: 'uk-ai-regulation', label: 'UK Framework', title: 'UK AI regulation explained: principles, regulators, laws', description: 'How the UK regulates AI without an AI Act: the five principles, sector regulators such as the FCA and Ofcom, key laws and compliance steps.' },
  { id: 'compare', slug: 'eu-vs-uk-ai-regulation', label: 'EU vs UK', title: 'EU AI Act vs UK AI regulation: side-by-side comparison', description: 'EU and UK AI regulation compared across fifteen points, including scope, penalties, human oversight, general-purpose AI and sandboxes.' },
  { id: 'timeline', slug: 'eu-ai-act-timeline', label: 'Timeline', title: 'EU AI Act timeline: deadlines and high-risk dates', description: 'EU AI Act deadlines after the Digital Omnibus: what applies today, when high-risk AI rules start and the key UK AI regulation milestones.' },
  { id: 'assess', slug: 'eu-ai-act-self-assessment', label: '⚡ Self-Assessment', title: 'EU AI Act compliance checker: free self-assessment', description: 'Is your AI system high-risk? Answer a few questions and get a free checklist of the EU AI Act and UK obligations that may apply to it.' },
  { id: 'updates', slug: 'updates', label: '📡 Updates', title: 'EU AI Act and UK AI regulation updates', description: 'Changes to the EU AI Act and UK AI regulation content on AI Governance Compass, newest first, with links to the official sources.' },
  { id: 'about', slug: 'about', label: 'About', title: 'About the AI Governance Compass research tool', description: 'Who built AI Governance Compass, the research behind it on AI governance in German and UK firms, how it works and what it does not do.' },
]
