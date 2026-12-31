// Writes /tape-finder/ into dist/. The page works from the modules in tape-finder/.
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { SITE, EMAIL, esc, person, layout } from './layout.mjs'
import { BRANDS, METHODS, SOURCES, TAPES, TYPES } from '../tape-finder/tapes.js'
import { PET_BRANDS, PET_TAPES } from '../tape-finder/pet-data.js'
import { RULES } from '../tape-finder/matching.js'
import { FOAM_TYPES, foamType, validateFoamRows } from '../tape-finder/foam-types.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outDir = path.join(root, 'dist', 'tape-finder')
const url = `${SITE}/tape-finder/`
const foamRows = validateFoamRows(JSON.parse(await readFile(path.join(root, 'research', 'foam-tapes-checkpoint-01.json'), 'utf8')).rows)
const categories = [
  { id: 'acrylic-foam', name: 'Acrylic foam (VHB type)', count: TAPES.length, unit: 'tapes' },
  ...FOAM_TYPES.map(t => ({...t,count:foamRows.filter(r=>foamType(r)===t.id).length,unit:'draft entries'})),
  { id: 'pet-film', name: 'PET double-sided film', count: PET_TAPES.length, unit: 'grades' },
]

// Stop the build when a row is broken.
const ids = new Set()
for (const t of TAPES) {
  const numbers = [t.thickness, t.peel, t.tensile, t.shear, t.tShort, t.tLong, t.density]
  if (ids.has(t.id)) throw new Error(`tape-finder: ${t.id} is listed twice`)
  if (!SOURCES[t.source] || !METHODS[SOURCES[t.source].method]) throw new Error(`tape-finder: ${t.id} has no known source or method`)
  if (!(t.thickness > 0) || !numbers.every((n) => n === null || typeof n === 'number')) throw new Error(`tape-finder: ${t.id} has a wrong value`)
  ids.add(t.id)
}

const css = `
  .tf-form{background:#fff;border:1px solid #e2e8f0;border-radius:20px;padding:20px;display:grid;gap:14px;grid-template-columns:1fr 1fr}
  .tf-form label{display:block;font-weight:600;font-size:15px;margin-bottom:4px}
  .tf-form select,.tf-form input{width:100%;font:inherit;padding:10px 12px;border:1px solid #94a3b8;border-radius:12px;background:#fff;color:#0f172a}
  .tf-wide{grid-column:1/-1;position:relative}
  #tf-list{position:absolute;z-index:5;left:0;right:0;margin:4px 0 0;padding:6px;list-style:none;background:#fff;border:1px solid #cbd5e1;border-radius:12px;box-shadow:0 10px 30px rgba(15,23,42,.15);max-height:300px;overflow:auto}
  #tf-list li{margin:0;padding:8px 10px;border-radius:8px;cursor:pointer;color:#475569;font-size:15px}
  #tf-list li strong{color:#0f172a}
  #tf-list li:hover,#tf-list li[aria-selected=true]{background:#e0f2fe}
  .tf-button,.tf-form button{display:inline-block;font:inherit;font-weight:700;background:#0369a1;color:#fff;border:0;border-radius:12px;padding:11px 18px;cursor:pointer;text-decoration:none}
  .tf-form button{grid-column:1/-1}
  :is(.tf-button,.tf-form button):hover{background:#075985}
  :is(.tf-form,.tf-near,#tf-result) :is(a,button,select,input,summary):focus-visible{outline:3px solid #7dd3fc;outline-offset:2px}
  .tf-own{margin-top:28px;border-left:4px solid #0369a1;padding-left:16px}
  .tf-own h2{margin:0}
  .tf-label{margin:0;font-size:14px;color:#475569}
  .tf-family{margin:2px 0;color:#475569;font-size:15px}
  .tf-card,.tf-none,.tf-ask{background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:18px 20px;margin:14px 0}
  .tf-head{display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;justify-content:space-between}
  .tf-head h3{margin:0;font-size:1.2rem}
  .tf-tag{font-size:14px;font-weight:700;border-radius:999px;padding:3px 12px}
  .tf-close{background:#dcfce7;color:#166534}.tf-possible{background:#fef3c7;color:#854d0e}.tf-limited{background:#e2e8f0;color:#334155}
  .tf-card h4{margin:12px 0 0;font-size:15px}
  .tf-card ul{margin:2px 0 0;padding-left:20px;font-size:15px}
  .tf-card li{margin:2px 0}
  .tf-card details{margin-top:12px}
  .tf-card summary{cursor:pointer;color:#0369a1;font-weight:600;font-size:15px}
  .tf-card table{width:100%;border-collapse:collapse;font-size:15px;line-height:1.4;margin-top:8px}
  .tf-card :is(th,td){text-align:left;vertical-align:top;padding:7px 8px 7px 0;border-bottom:1px solid #e2e8f0;overflow-wrap:anywhere}
  .tf-card tbody th{font-weight:500;color:#475569;width:36%}
  .tf-twins{margin-top:12px;background:#f0f9ff;border-radius:12px;padding:10px 14px 12px}
  .tf-twins h4{margin:0;font-size:15px}
  .tf-twins ul{margin:4px 0 0;padding-left:20px;font-size:15px}
  .tf-twins li{margin:4px 0}
  .tf-link{font:inherit;font-weight:700;color:#0369a1;background:none;border:0;padding:0;text-decoration:underline;cursor:pointer}
  .tf-source{font-size:14px;line-height:1.5;color:#475569;margin:8px 0 0}
  .tf-warning{background:#fef3c7;border-radius:16px;padding:14px 18px}
  .tf-ask{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between}
  .tf-ask p{margin:0}
  .tf-near{display:flex;flex-wrap:wrap;gap:8px}
  .tf-near button{font:inherit;font-size:15px;background:#fff;border:1px solid #94a3b8;border-radius:999px;padding:6px 14px;cursor:pointer;color:#0f172a}
  .tf-jump{display:flex;flex-wrap:wrap;gap:8px;margin-top:20px}
  .tf-jump p{margin:0;width:100%}
  .tf-jump button{font:inherit;font-size:15px;background:#fff;border:1px solid #94a3b8;border-radius:999px;padding:6px 14px;cursor:pointer;color:#0f172a}
  #tf-result section{scroll-margin-top:16px}
  .tf-all summary{cursor:pointer;font-weight:600}
  .tf-all p{font-size:15px}
  #tf-form[hidden],#tf-result[hidden],#foam-catalogue[hidden]{display:none!important}
  .fc-categories{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:9px;margin:12px 0 24px}
  .fc-categories button{padding:10px 12px;border:1px solid #cbd5e1;border-radius:12px;background:#fff;color:#0f172a;text-align:left;cursor:pointer;font:inherit;line-height:1.35}
  .fc-categories button[aria-pressed=true]{border:2px solid #0369a1;padding:9px 11px;background:#e0f2fe;color:#075985}
  .fc-categories button strong,.fc-categories button small{display:block}
  .fc-categories button small,.fc-series{font-size:12px;color:#475569;font-weight:400;display:block;margin-top:3px}
  .fc-categories button:focus-visible,#foam-catalogue :is(input,select,button,a):focus-visible{outline:3px solid #7dd3fc;outline-offset:2px}
  .fc-filters{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:16px}
  .fc-filters label{display:block;font-weight:600;font-size:14px}
  .fc-filters :is(input,select){display:block;width:100%;box-sizing:border-box;font:inherit;padding:9px 10px;border:1px solid #94a3b8;border-radius:10px;color:#0f172a;background:white;margin-top:4px}
  .fc-scroll{width:100%;overflow-x:auto}
  .fc-table{width:100%;border-collapse:collapse;font-size:14px;min-width:640px;background:white}
  .fc-table :is(th,td){padding:10px 8px;text-align:left;vertical-align:top;border-bottom:1px solid #e2e8f0}
  .fc-table thead th{background:#f1f5f9;color:#334155}
  .fc-table input{width:18px;height:18px;accent-color:#0369a1;cursor:pointer}
  .fc-summary{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
  #fc-comparison table{min-width:480px}
  @media (max-width:560px){.fc-categories{grid-template-columns:repeat(2,minmax(0,1fr))}.fc-filters{grid-template-columns:1fr}}
  @media (max-width:560px){.tf-form{grid-template-columns:1fr}nav a{font-size:14px}}
`

const petIds = new Set()
for (const t of PET_TAPES) {
  const id = t.brand + ':' + t.number
  if (petIds.has(id) || !PET_BRANDS.some(b=>b.id===t.brand) || !t.number || !t.url.startsWith('https://') || !(t.thickness === null || (Number.isFinite(t.thickness) && t.thickness > 0))) throw new Error('Invalid PET row: '+id)
  petIds.add(id)
}
const description =
  `Compare ${TAPES.length} acrylic foam tapes and ${PET_TAPES.length} PET double-sided tape grades, including 3M, tesa and Nitto, with source documents.`
const faq = [
  ['Is a tape from the results a direct replacement?', 'No. The results are the closest tapes by published data sheet values. Surface, joint design, temperature, ageing and approvals decide whether a change works, so test on your own parts first.'],
  ['What do the labels mean?', '“Close by data sheet” means that peel, shear and temperature limits are stated for both tapes, that both makers state the same test conditions, and that no value is much lower. “Possible match” means that the tapes are similar, but a value is missing, was tested differently or differs more. “Limited data” means that a peel value is missing. No label confirms that a tape works in your application.'],
  ['Why is a result only called a possible match?', 'Suppliers measure peel and shear in different ways. For example, Nitto states peel after 30 minutes, Scapa after 24 hours, and 3M and tesa after 72 hours. If the test conditions differ or are not stated, the numbers are only a rough guide. A result is also only possible when a temperature limit or strength value is missing, or when values differ more.'],
  ['Why do some tapes of one maker have the same values?', 'Makers sometimes sell a tape under several numbers, for example with a paper or a film liner, in another colour or in another product range. We show these numbers together, because price and availability can differ. Only the liner versions are confirmed by the maker. For the others we compare published values, which does not prove that the tapes are identical.'],
  ['Where do the values come from?', 'From public supplier data sheets, brochures and, where the maker publishes no values, from dealers or converters. This is the case for AFTC, Hannam Hi-Tech, Sekisui and a few Korean 3M types. Each result names its source and the date it was read. The current data sheet of the supplier always applies.'],
]
const ld = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebApplication', '@id': `${url}#app`, name: 'Industrial tape finder', description, url, applicationCategory: 'BusinessApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' }, author: person },
    { '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ],
}
const option = (o) => `<option value="${o.id}">${esc(o.name)}</option>`
const content = `    <p class="crumbs"><a href="/">Home</a> › Tape Finder</p>
    <h1>Find similar industrial tapes</h1>
    <p class="meta">Enter the tape you use today. You get up to ${RULES.maxTotal} of the closest tapes from the other brands, what to check before you change, and other numbers of the same maker with the same or nearly the same values.</p>
    <p class="meta">Choose the foam type or PET film first. Acrylic foam: ${TAPES.length} tapes from ${BRANDS.length} brands. PET double-sided: ${PET_TAPES.length} catalogue grades from ${PET_BRANDS.length} manufacturer groups. PET comparisons are preliminary.</p>
    <h2>Choose a tape type</h2>
    <div class="fc-categories" role="group" aria-label="Tape carrier types">
      ${categories.map(c=>`<button type="button" data-foam-category="${esc(c.id)}" aria-pressed="${c.id==='acrylic-foam'}"><strong>${esc(c.name)}</strong><small>${c.count} ${c.unit}</small></button>`).join('')}
    </div>
    <form class="tf-form" id="tf-form" autocomplete="off">
      <div><label for="tf-brand">Brand</label><select id="tf-brand">${BRANDS.map(option).join('')}</select></div>
      <div><label for="tf-type">Type of tape</label><select id="tf-type">${[...TYPES,{id:"pet-film",name:"PET double-sided film tapes"}].map(option).join('')}</select></div>
      <div class="tf-wide"><label for="tf-number">Tape number</label><input id="tf-number" type="text" placeholder="For example 4941" autocapitalize="characters" spellcheck="false" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="tf-list" /><ul id="tf-list" role="listbox" aria-label="Tape numbers" hidden></ul></div>
      <button type="submit">Find similar tapes</button>
    </form>
    <noscript><p>The tape finder needs JavaScript. You can also <a href="mailto:${EMAIL}">email Darek</a> your tape number.</p></noscript>
    <div id="tf-result" data-email="${EMAIL}" aria-live="polite"></div>
    <section id="foam-catalogue" hidden aria-labelledby="fc-title">
      <h2 id="fc-title">Foam tape catalogue</h2>
      <p class="tf-warning"><strong>Research preview.</strong> Manufacturer catalogue records are still being checked. Thickness is shown as published and may be carrier-only rather than total tape thickness. Product availability and comparable performance are not established.</p>
      <div class="fc-filters">
        <label>Manufacturer<select id="fc-brand"><option value="">All manufacturers</option></select></label>
        <label>Adhesive sides<select id="fc-sides"><option value="">Single and double-sided</option><option value="1">Single-sided</option><option value="2">Double-sided</option></select></label>
        <label class="tf-wide">Search grade, adhesive or application<input id="fc-query" type="search" placeholder="For example: 62510"></label>
        <label>Minimum thickness (mm)<input type="number" id="fc-min" min="0" step="any" placeholder="Any"></label>
        <label>Maximum thickness (mm)<input type="number" id="fc-max" min="0" step="any" placeholder="Any"></label>
        <button type="button" class="tf-link" id="fc-reset">Clear filters</button>
      </div>
      <div class="fc-summary"><p id="fc-count" aria-live="polite"></p><p class="tf-source" id="fc-selection-count" aria-live="polite">0 of 3 selected</p></div>
      <div id="fc-comparison" aria-live="polite"></div>
      <p class="tf-source">Select up to three products for a side-by-side comparison. Unknown values stay blank or are marked not stated. Thickness variants and series are not counted as separate grades.</p>
      <div id="fc-results"></div>
      <div class="tf-ask"><p><strong>Need help selecting a tape?</strong> Send Darek your application, materials and required performance.</p><a class="tf-button" href="mailto:${EMAIL}?subject=Foam%20tape%20selection">Email Darek</a></div>
    </section>
    <h2>Good to know</h2>
${faq.map(([q, a]) => `    <h3>${esc(q)}</h3>\n    <p>${esc(a)}</p>`).join('\n')}
    <details class="tf-all"><summary>All ${TAPES.length} acrylic foam tapes</summary>
${BRANDS.map((b) => `      <h3>${esc(b.name)}</h3>\n      <p>${TAPES.filter((t) => t.brand === b.id).map((t) => esc(t.number)).join(', ')}</p>`).join('\n')}
    </details>
    <details class="tf-all"><summary>All ${PET_TAPES.length} PET double-sided tape grades</summary>
${PET_BRANDS.map(b=>`      <h3>${esc(b.name)}</h3>
      <p>${PET_TAPES.filter(t=>t.brand===b.id).map(t=>`<a href="?type=pet-film&amp;brand=${encodeURIComponent(t.brand)}&amp;tape=${encodeURIComponent(t.number)}">${esc(t.number)}</a>`).join(', ')}</p>`).join('\n')}
    </details>
    <p class="tf-source">Independent comparison, not connected to or approved by the suppliers. 3M and VHB are trademarks of 3M, tesa and ACXplus of tesa SE, Nitto and HYPERJOINT of Nitto Denko, Norbond of Saint-Gobain, AFB of Avery Dennison, Scapa of Scapa Group, SilverTape of AFTC, DuploCOLL of Lohmann. Other names belong to their owners. Values are typical values from the suppliers and not a specification. No guarantee that they are complete or current.</p>
    <script type="module" src="/tape-finder/page.js"></script>
    <script type="module" src="/tape-finder/foam-catalogue-page.js"></script>`

await mkdir(outDir, { recursive: true })
await writeFile(path.join(outDir, 'index.html'), layout({ title: 'Tape Finder: Acrylic Foam and PET Double-Sided Tapes', description, url, ld, content, type: 'website', head: `\n  <style>${css}</style>` }))
for (const file of ['tapes.js', 'matching.js', 'page.js', 'pet-data.js', 'pet-matching.js', 'foam-types.js', 'foam-catalogue-page.js']) await copyFile(path.join(root, 'tape-finder', file), path.join(outDir, file))
console.log(`build-tape-finder: wrote the page with ${TAPES.length} foam tapes and ${PET_TAPES.length} PET grades`)

await writeFile(path.join(outDir, 'foam-catalogue-data.js'), 'export const FOAM_ROWS = '+JSON.stringify(foamRows)+'\n')
