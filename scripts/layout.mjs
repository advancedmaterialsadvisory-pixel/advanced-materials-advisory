// Shared page frame for the static pages (insights, tape finder).
export const SITE = 'https://advanced-materials-advisory.com'
export const EMAIL = 'advanced.materials.advisory@gmail.com'
export const LINKEDIN = 'https://www.linkedin.com/in/darek-swidron/'
export const CALENDLY = 'https://calendly.com/advanced-materials-advisory/30min'

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
export const plain = (s) => String(s).replace(/<[^>]+>/g, '')
export const jsonLd = (obj) => JSON.stringify(obj, null, 2).replace(/</g, '\\u003c')
export const niceDate = (iso) =>
  new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

export const person = {
  '@type': 'Person',
  '@id': `${SITE}/#darek`,
  name: 'Darek Swidron',
  jobTitle: 'Automotive, EV Battery, ADAS & Advanced Materials Commercial Expert',
  url: `${SITE}/`,
  sameAs: [LINKEDIN],
}

const css = `
  *{box-sizing:border-box}
  body{margin:0;font:17px/1.7 Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#122a3a;background:#f1f6f7}
  a{color:#0369a1}
  header,footer{background:#fff;border-bottom:1px solid #e2e8f0}
  footer{border-top:1px solid #e2e8f0;border-bottom:0;margin-top:48px}
  .wrap{max-width:780px;margin:0 auto;padding:0 20px}
  header .wrap{max-width:1280px;display:flex;justify-content:space-between;align-items:center;gap:18px;padding:14px 20px}
  .brand{display:inline-flex;align-items:center;gap:11px;font-weight:800;text-decoration:none;color:#122a3a;line-height:1.25;font-size:15px}.brand-mark{display:grid;place-items:center;flex:none;width:49px;height:49px;border-radius:11px;background:#0b2233;color:#fff;font-size:13px;font-weight:850;position:relative}.brand-mark:after{content:'';position:absolute;bottom:10px;left:12px;right:12px;height:3px;border-radius:3px;background:#58b9c9}
  .brand small{display:block;font-weight:500;color:#4e6472;font-size:11px;margin-top:3px}
  nav a{margin-left:18px;font-size:14px;text-decoration:none;font-weight:650;color:#122a3a}nav a:hover{text-decoration:underline}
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
  .cta{margin-top:40px;background:#0b2233;color:#f1f5f9;border-radius:13px;padding:24px}
  .cta h2{margin-top:0;color:#fff}
  .cta a{color:#7dd3fc}
  .card{display:block;background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:18px 20px;margin:14px 0;text-decoration:none;color:#0f172a}
  .card span{display:block;color:#475569;font-size:15px;margin-top:4px}
  footer .wrap{padding:20px;font-size:14px;color:#64748b}
  footer a{display:inline-block;margin-right:14px}
  nav a{white-space:nowrap}
  @media (max-width:900px){header .wrap{flex-wrap:wrap;gap:12px}header nav{display:flex;flex-wrap:wrap;gap:8px 14px}header nav a{margin:0}}
  @media (max-width:560px){h1{font-size:1.6rem}header .wrap{gap:9px}header nav{font-size:13px}}
`

export function layout({ title, description, url, ld, content, type = 'article', head = '' }) {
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
  <meta property="og:type" content="${type}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${SITE}/og-image.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <script type="application/ld+json">
${jsonLd(ld)}
  </script>
  <style>${css}</style>${head}
  <script>window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };</script>
  <script defer src="/_vercel/insights/script.js"></script>
  <script defer src="/ama-events.js"></script>
</head>
<body>
  <header>
    <div class="wrap">
      <a class="brand" href="/"><span class="brand-mark" aria-hidden="true">AMA</span><span>Advanced Materials Advisory<small>By Darek Swidron</small></span></a>
      <nav aria-label="Main navigation"><a href="/tape-finder/">Tape Finder</a><a href="/#applications">Applications</a><a href="/#services">Advisory</a><a href="/insights/">Insights</a><a href="/#about">About</a><a href="/#contact">Contact</a></nav>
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
      <a href="/">Home</a><a href="/tape-finder/">Tape Finder</a><a href="/insights/">Insights</a><a href="/impressum.html">Impressum</a><a href="/privacy.html">Privacy</a>
      <p>General technical-commercial guidance based on industry experience and public information. Always validate materials for your own application.</p>
    </div>
  </footer>
</body>
</html>
`
}

