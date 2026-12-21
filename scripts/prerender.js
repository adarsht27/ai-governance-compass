// Writes one static HTML file per tab so each has its own address, title and readable text.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync } from 'node:fs'
import { render } from '../dist-ssr/entry-server.js'
import { PAGES, SITE } from '../src/data/pages.js'
import { pageHtml, sitemap } from './page-html.js'

const template = readFileSync('dist/index.html', 'utf8')
for (const page of PAGES) {
  mkdirSync(`dist/${page.slug}`, { recursive: true })
  writeFileSync(`dist/${page.slug}/index.html`, pageHtml(template, page, render(page.id), SITE))
}
copyFileSync('dist/index.html', 'dist/404.html') // unknown addresses open the overview
writeFileSync('dist/sitemap.xml', sitemap(PAGES, SITE))
rmSync('dist-ssr', { recursive: true, force: true })
console.log(`prerendered ${PAGES.length} pages`)
