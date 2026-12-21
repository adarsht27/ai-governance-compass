const escape = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export function pageHtml(template, page, body, site) {
  const url = page.slug ? `${site.url}${page.slug}/` : site.url
  const meta = (key, name, content) => `<meta ${key}="${name}" content="${escape(content)}">`
  const head = [
    `<link rel="canonical" href="${url}">`,
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', site.name),
    meta('property', 'og:title', page.title),
    meta('property', 'og:description', page.description),
    meta('property', 'og:url', url),
    meta('property', 'og:image', `${site.url}og.png`),
    meta('name', 'twitter:card', 'summary_large_image'),
    // "<" is escaped so no value can close the script element.
    !page.slug && `<script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org', '@type': 'WebApplication', name: site.name, url: site.url, description: page.description,
      applicationCategory: 'ReferenceApplication', operatingSystem: 'Any', isAccessibleForFree: true,
    }).replace(/</g, '\\u003c')}</script>`,
    site.goatcounter && `<script data-goatcounter="https://${site.goatcounter}.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>`,
  ].filter(Boolean).join('\n    ')
  // Replacement functions keep "$" in page text from being read as a pattern.
  return template
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escape(page.title)}</title>`)
    .replace(/<meta name="description"[^>]*>/, () => meta('name', 'description', page.description))
    .replace('</head>', () => `    ${head}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`)
}

export const sitemap = (pages, site) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${
    pages.map(p => `  <url><loc>${p.slug ? `${site.url}${p.slug}/` : site.url}</loc></url>`).join('\n')
  }\n</urlset>\n`
