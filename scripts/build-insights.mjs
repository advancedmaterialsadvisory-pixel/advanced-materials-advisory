// Writes the expert Q&A pages from content/insights.mjs into dist/insights/
// as plain static HTML (no JavaScript needed), so search engines and AI
// assistants can read and quote them. Runs after `vite build`.
import { mkdir, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { insights } from '../content/insights.mjs'

const SITE = 'https://advanced-materials-advisory.com'
const EMAIL = 'advanced.materials.advisory@gmail.com'
const LINKEDIN = 'https://www.linkedin.com/in/darek-swidron/'
const CALENDLY = 'https://calendly.com/advanced-materials-advisory/30min'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outDir = path.join(root, 'dist', 'insights')

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const plain = (s) => String(s).replace(/<[^>]+>/g, '')
const jsonLd = (obj) => JSON.stringify(obj, null, 2).replace(/</g, '\\u003c')
const niceDate = (iso) =>
  new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

const person = {
  '@type': 'Person',
  '@id': `${SITE}/#darek`,
  name: 'Darek Swidron',
  jobTitle: 'Automotive, EV Battery, ADAS & Advanced Materials Commercial Expert',
  url: `${SITE}/`,
  sameAs: [LINKEDIN],
}

const css = `
  *{box-sizing:border-box}
  body{margin:0;font:17px/1.7 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#0f172a;background:#f8fafc}
  a{color:#0369a1}
  header,footer{background:#fff;border-bottom:1px solid #e2e8f0}
  footer{border-top:1px solid #e2e8f0;border-bottom:0;margin-top:48px}
  .wrap{max-width:780px;margin:0 auto;padding:0 20px}
  header .wrap{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 20px}
  .brand{font-weight:800;text-decoration:none;color:#0f172a}
  .brand small{display:block;font-weight:500;color:#64748b;font-size:13px}
  nav a{margin-left:16px;font-size:15px;text-decoration:none;font-weight:600}
  main{padding:36px 0 0}
  .crumbs{font-size:14px;color:#64748b;margin-bottom:12px}
  h1{font-size:2.1rem;line-height:1.2;margin:0 0 10px}
  h2{font-size:1.35rem;margin:36px 0 10px}
  h3{font-size:1.05rem;margin:22px 0 4px}
  .meta{color:#64748b;font-size:15px;margin-bottom:22px}
  .answer{background:#e0f2fe;border:1px solid #bae6fd;border-radius:16px;padding:18px 20px}
  .answer strong{display:block;text-transform:uppercase;letter-spacing:.12em;font-size:13px;color:#075985;margin-bottom:6px}
  .answer p{margin:0}
  li{margin:6px 0}
  .cta{margin-top:40px;background:#0f172a;color:#f1f5f9;border-radius:20px;padding:24px}
  .cta h2{margin-top:0;color:#fff}
  .cta a{color:#7dd3fc}
  .card{display:block;background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:18px 20px;margin:14px 0;text-decoration:none;color:#0f172a}
  .card span{display:block;color:#475569;font-size:15px;margin-top:4px}
  footer .wrap{padding:20px;font-size:14px;color:#64748b}
  footer a{margin-right:14px}
  @media (max-width:560px){h1{font-size:1.6rem}nav a{margin-left:10px}}
`

function layout({ title, description, url, ld, content }) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <meta name="author" content="Darek Swidron" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="${url}" />
  <meta property="og:site_name" content="Advanced Materials Advisory" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:type" content="article" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${SITE}/og-image.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <script type="application/ld+json">
${jsonLd(ld)}
  </script>
  <style>${css}</style>
  <script>window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };</script>
  <script defer src="/_vercel/insights/script.js"></script>
</head>
<body>
  <header>
    <div class="wrap">
      <a class="brand" href="/">Darek Swidron<small>Advanced Materials Advisory</small></a>
      <nav><a href="/insights/">Insights</a><a href="/#contact">Contact</a></nav>
    </div>
  </header>
  <main class="wrap">
${content}
    <section class="cta">
      <h2>Need a second opinion on your bonding or thermal concept?</h2>
      <p>I help OEMs, Tier-1s and material suppliers with adhesive, sealant, thermal and potting choices for EV batteries, BIW, ADAS and BESS, and with getting materials qualified.
      <a href="mailto:${EMAIL}">Email me</a>, <a href="${CALENDLY}">book a 30-minute call</a> or connect on <a href="${LINKEDIN}">LinkedIn</a>.</p>
    </section>
  </main>
  <footer>
    <div class="wrap">
      <a href="/">Home</a><a href="/insights/">Insights</a><a href="/impressum.html">Impressum</a><a href="/privacy.html">Privacy</a>
      <p>General technical-commercial guidance based on industry experience and public information. Always validate materials for your own application.</p>
    </div>
  </footer>
</body>
</html>
`
}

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
