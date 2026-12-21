// Fails the build if a page lacks, in its own HTML, the content its search listing promises.
import { readFileSync, existsSync } from 'node:fs'

const PROMISED = {
  '': ['Common questions', 'google-site-verification'],
  'eu-ai-act-risk-tiers': ['Social scoring', '€35M', 'Annex III Uses', 'Creditworthiness evaluation', 'Disclose AI interaction'],
  'uk-ai-regulation': ['Contestability', 'Financial Conduct Authority', 'Data (Use and Access) Act 2025', 'Map your AI systems'],
}
const missing = Object.entries(PROMISED).flatMap(([slug, phrases]) => {
  const html = readFileSync(`dist/${slug}${slug && '/'}index.html`, 'utf8')
  return phrases.filter(p => !html.includes(p)).map(p => `${slug || 'home'}: "${p}"`)
})
if (!existsSync('dist/fonts/OFL.txt')) missing.push('fonts/OFL.txt (the font licence must ship with the fonts)')
if (missing.length) throw new Error(`Missing from the built site:\n${missing.join('\n')}`)
console.log('build check passed')
