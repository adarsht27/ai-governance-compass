const UA = 'ai-governance-compass-watcher/1.0'
export const USER_AGENT = UA

const SPARQL = `PREFIX cdm: <http://publications.europa.eu/ontology/cdm#>
SELECT DISTINCT ?celex ?date WHERE {
  ?act cdm:resource_legal_id_celex ?c .
  FILTER(STR(?c) IN ("32024R1689", "32026R1744"))
  ?other cdm:resource_legal_amends_resource_legal|cdm:resource_legal_corrects_resource_legal ?act ;
         cdm:resource_legal_id_celex ?celex .
  OPTIONAL { ?other cdm:work_date_document ?date }
}`

export const WATCHED = [
  { id: 'eu-amendments', label: 'EU amendments and corrigenda', kind: 'sparql', headers: { Accept: 'text/csv' },
    url: `https://publications.europa.eu/webapi/rdf/sparql?query=${encodeURIComponent(SPARQL)}` },
  // Below the 'Latest News' heading the Commission page only lists news and links, so it is not read.
  { id: 'ec-ai-act', label: 'Commission AI Act page', kind: 'page', until: 'Latest News', url: 'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai' },
  { id: 'service-desk', label: 'AI Act Service Desk', kind: 'page', url: 'https://ai-act-service-desk.ec.europa.eu/en' },
  { id: 'duaa', label: 'Data (Use and Access) Act changes', kind: 'feed', url: 'https://www.legislation.gov.uk/changes/affected/ukpga/2025/18/data.feed?results-count=500' },
  { id: 'osa', label: 'Online Safety Act changes', kind: 'feed', url: 'https://www.legislation.gov.uk/changes/affected/ukpga/2023/50/data.feed?results-count=500' },
  { id: 'uk-ai-law', label: 'New UK AI legislation', kind: 'feed', url: 'https://www.legislation.gov.uk/all/data.feed?title=artificial+intelligence&sort=published' },
  { id: 'govuk-ai', label: 'GOV.UK AI regulation', kind: 'govuk',
    url: 'https://www.gov.uk/api/search.json?q=%22AI+regulation%22&order=-public_timestamp&count=20&fields=title,link,public_timestamp' },
]

export const NEWS = {
  EU: { kind: 'feed', url: 'https://digital-strategy.ec.europa.eu/en/rss.xml', onlyAI: true },
  UK: { kind: 'feed', url: 'https://www.gov.uk/search/news-and-communications.atom?keywords=%22artificial+intelligence%22&order=updated-newest', onlyAI: true },
}

// Their sites refuse scripts, so these can only be checked by hand.
export const MANUAL = [
  ['ICO / Information Commission: AI and data protection', 'https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/'],
  ['Ofcom: online safety and AI', 'https://www.ofcom.org.uk/online-safety'],
  ['EUR-Lex AI Act page (blocks scripts; the amendments feed above covers changes)', 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj'],
]
