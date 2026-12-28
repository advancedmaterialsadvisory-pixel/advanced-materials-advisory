// Writes the expert Q&A pages from content/insights.mjs into dist/insights/
// as plain static HTML (no JavaScript needed), so search engines and AI
// assistants can read and quote them. Runs after `vite build`.
import { mkdir, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { insights } from '../content/insights.mjs'
import { SITE, LINKEDIN, esc, plain, niceDate, person, layout } from './layout.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outDir = path.join(root, 'dist', 'insights')


function renderBody(blocks) {
  return blocks
    .map((b) => {
      if (b.h2) return `    <h2>${b.h2}</h2>`
      if (b.p) return `    <p>${b.p}</p>`
      if (b.ul) return `    <ul>\n${b.ul.map((li) => `      <li>${li}</li>`).join('\n')}\n    </ul>`
      throw new Error('build-insights: unknown block ' + JSON.stringify(b))
    })
    .join('\n')
}

function articlePage(a) {
  const url = `${SITE}/insights/${a.slug}/`
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: a.title,
        description: a.description,
        datePublished: a.published,
        dateModified: a.modified || a.published,
        mainEntityOfPage: url,
        image: `${SITE}/og-image.jpg`,
        inLanguage: 'en',
        author: person,
        publisher: { '@id': `${SITE}/#business` },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: [
          { '@type': 'Question', name: a.question, acceptedAnswer: { '@type': 'Answer', text: plain(a.shortAnswer) } },
          ...a.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: plain(f.a) } })),
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'Insights', item: `${SITE}/insights/` },
          { '@type': 'ListItem', position: 3, name: a.title, item: url },
        ],
      },
    ],
  }
  const content = `    <p class="crumbs"><a href="/">Home</a> › <a href="/insights/">Insights</a></p>
    <article>
    <h1>${esc(a.question)}</h1>
    <p class="meta">By <a href="${LINKEDIN}">Darek Swidron</a>, advanced materials advisor · ${niceDate(a.published)}</p>
    <div class="answer"><strong>Short answer</strong><p>${a.shortAnswer}</p></div>
${renderBody(a.body)}
    <h2>Frequently asked questions</h2>
${a.faq.map((f) => `    <h3>${esc(f.q)}</h3>\n    <p>${f.a}</p>`).join('\n')}
    </article>
    <h2>More insights</h2>
${insights
  .filter((o) => o.slug !== a.slug)
  .map((o) => `    <a class="card" href="/insights/${o.slug}/">${esc(o.question)}</a>`)
  .join('\n')}`
  return layout({ title: `${a.title} | Advanced Materials Advisory`, description: a.description, url, ld, content })
}

function indexPage() {
  const url = `${SITE}/insights/`
  const description =
    'Expert answers on structural adhesives, thermal gap fillers, bonding vs fastening and adhesive qualification for EV batteries and automotive applications.'
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${url}#page`,
    name: 'Insights: adhesives and EV battery materials',
    description,
    url,
    author: person,
    hasPart: insights.map((a) => ({ '@type': 'Article', headline: a.title, url: `${SITE}/insights/${a.slug}/` })),
  }
  const content = `    <p class="crumbs"><a href="/">Home</a> › Insights</p>
    <h1>Insights: adhesives and EV battery materials</h1>
    <p class="meta">Practical answers to questions engineers, buyers and material suppliers ask about bonding, sealing and thermal management in EV batteries and automotive.</p>
${insights
  .map((a) => `    <a class="card" href="/insights/${a.slug}/"><strong>${esc(a.question)}</strong><span>${esc(a.description)}</span></a>`)
  .join('\n')}`
  return layout({ title: 'Insights: Adhesives & EV Battery Materials | Advanced Materials Advisory', description, url, ld, content })
}

await mkdir(outDir, { recursive: true })
await writeFile(path.join(outDir, 'index.html'), indexPage())
for (const a of insights) {
  await mkdir(path.join(outDir, a.slug), { recursive: true })
  await writeFile(path.join(outDir, a.slug, 'index.html'), articlePage(a))
}
console.log(`build-insights: wrote ${insights.length} articles and the insights index`)
