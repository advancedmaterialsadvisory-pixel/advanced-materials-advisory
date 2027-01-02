// Writes /tape-finder/ into dist/. The page works from the modules in tape-finder/.
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { SITE, EMAIL, esc, person, layout } from './layout.mjs'
import { BRANDS, METHODS, SOURCES, TAPES } from '../tape-finder/tapes.js'
import { PET_BRANDS, PET_TAPES } from '../tape-finder/pet-data.js'
import { RULES } from '../tape-finder/matching.js'
import { FOAM_TYPES, foamType, validateFoamRows } from '../tape-finder/foam-types.js'
import { thermalRows } from '../tape-finder/thermal-types.js'
import { transferRows } from '../tape-finder/transfer-types.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outDir = path.join(root, 'dist', 'tape-finder')
const url = `${SITE}/tape-finder/`
const foamRows = validateFoamRows(JSON.parse(await readFile(path.join(root, 'research', 'foam-tapes-checkpoint-01.json'), 'utf8')).rows)
const filmResearch = JSON.parse(await readFile(path.join(root, 'research', 'single-sided-film-tapes-checkpoint-02.json'), 'utf8'))
const singleFilmRows = filmResearch.rows.map(r => ({ ...r, source: filmResearch.sources[r.sourceId] }))
const doubleFilmRows = JSON.parse(await readFile(path.join(root, 'research', 'double-sided-nonpet-film-tapes-public.json'), 'utf8')).rows
const nonPetBackings = new Set(['PP','PVC','PI','PU','PE','PTFE','TPE'])
if (singleFilmRows.some(r => r.sides!==1 || !r.brand || !r.grade || !r.source?.startsWith('https://'))) throw new Error('Invalid single-sided film catalogue record')
const filmKeys = new Set()
for (const r of doubleFilmRows) {
  const key = r.brand + ':' + r.grade
  if (r.sides!==2 || r.kind!=='grade' || !r.brand || !r.grade || !nonPetBackings.has(r.backing) ||
      !r.source?.startsWith('https://') || filmKeys.has(key) ||
      !(r.thicknessUm===null || (Number.isFinite(r.thicknessUm) && r.thicknessUm>0))) throw new Error('Invalid double-sided film row: '+key)
  filmKeys.add(key)
}
const filmRows = [...singleFilmRows, ...doubleFilmRows]
const thermalCatalogue = thermalRows(JSON.parse(await readFile(path.join(root, 'research', 'thermal-tapes-pads-public.json'), 'utf8')).rows)
const transferCatalogue = transferRows(JSON.parse(await readFile(path.join(root, 'research', 'transfer-tapes-preview.json'), 'utf8')).rows)
const nonwovenRows = JSON.parse(await readFile(path.join(root, 'research', 'nonwoven-tapes-preview.json'), 'utf8')).rows
const nwKeys = new Set()
for (const r of nonwovenRows) {
 const key = r.brand.toLowerCase()+':'+r.grade.toUpperCase().replace(/[\s-]/g,'')
 if(nwKeys.has(key)||![1,2].includes(r.sides)||!r.sourceUrl?.startsWith('https://')||!r.backingCategory) throw new Error('Invalid nonwoven grade: '+key)
 nwKeys.add(key)
}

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
  .tf-routes,.tf-sides{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  .tf-routes button,.tf-sides button{font:inherit;font-weight:700;background:white;border:1px solid #cbd5e1;border-radius:12px;padding:12px;color:#122a3a;cursor:pointer}
  .tf-routes button[aria-pressed=true],.tf-sides button[aria-pressed=true]{background:#0369a1;border-color:#0369a1;color:#fff}
  .tf-routes button:disabled{background:#e8eef1;color:#64748b;cursor:default}
  .tf-routes small{display:block;font-weight:400;font-size:12px}
  .tf-selector{display:grid;gap:18px;margin:20px 0;background:#fff;border:1px solid #dfe7ea;border-radius:20px;padding:20px}
  .tf-selector label,.tf-step{display:block;font-weight:700;font-size:15px;margin-bottom:6px}
  .tf-selector :is(select,input){box-sizing:border-box;width:100%;font:inherit;min-height:44px;background:white;color:#0f172a;border:1px solid #94a3b8;border-radius:10px;padding:8px 12px}
  .tf-selector :is(select,input):disabled{background:#eef2f4;color:#64748b}
  .tf-selector .fc-categories{margin:0;gap:9px;grid-template-columns:repeat(4,minmax(0,1fr))}
  .tf-selector .fc-categories button{min-height:65px;font-size:15px;overflow-wrap:anywhere}
  .tf-search-actions{display:flex;align-items:center;gap:16px;flex-wrap:wrap}
  #tf-grade-matches:empty{display:none}
  .tf-grade-total{border-bottom:1px solid #dfe7ea;padding:2px 0 16px}
  #tf-grade-count{margin:0;color:#0369a1;font-size:clamp(28px,4vw,40px);font-weight:800;line-height:1.15;letter-spacing:-.025em;font-variant-numeric:tabular-nums}
  .tf-grade-guide{margin:6px 0 0;font-size:16px;color:#334155}
  #tf-selector-status:empty{display:none}
  .tf-selector-fields{display:grid;grid-template-columns:1fr 1fr;gap:12px}
  .tf-selector .tf-button:disabled{background:#dce5e9;color:#637481;cursor:default}
  .tf-selector :is(button,select,input):focus-visible{outline:3px solid #7dd3fc;outline-offset:2px}
  #tf-material-section[hidden],#tf-new-notice[hidden]{display:none}
  @media(max-width:600px){.tf-selector .fc-categories{grid-template-columns:repeat(2,minmax(0,1fr))}.tf-selector-fields{grid-template-columns:1fr}.tf-selector{padding:15px}}

  .tf-form{background:#fff;border:1px solid #e2e8f0;border-radius:20px;padding:20px;display:grid;gap:14px;grid-template-columns:1fr 1fr}
  .tf-form label{display:block;font-weight:600;font-size:15px;margin-bottom:4px}
  .tf-form select,.tf-form input{width:100%;font:inherit;padding:10px 12px;border:1px solid #94a3b8;border-radius:12px;background:#fff;color:#0f172a}
  .tf-wide{grid-column:1/-1;position:relative}
  .tf-number-field{position:relative;min-width:0}
  .tf-form select,.tf-form input{box-sizing:border-box}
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
  #tf-form[hidden],#tf-result[hidden],#foam-catalogue[hidden],#fc-side-field[hidden]{display:none!important}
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
  `Compare industrial foam, film, nonwoven and transfer tapes, thermally conductive and insulating tapes, pads and heat-spreading sheets by type, manufacturer and product number.`
const faq = [
  ['Is a tape from the results a direct replacement?', 'No. Acrylic foam and PET comparisons rank candidates by published technical values; other catalogue families list candidates by construction and backing. Thermal products are listed by function and form; conductivity and impedance are reported with their test conditions when available. Surface, joint design, temperature, ageing and approvals decide whether a change works, so test on your own parts first.'],
  ['What do the labels mean?', '“Close by data sheet” means that peel, shear and temperature limits are stated for both tapes, that both makers state the same test conditions, and that no value is much lower. “Possible match” means that the tapes are similar, but a value is missing, was tested differently or differs more. “Limited data” means that a peel value is missing. No label confirms that a tape works in your application.'],
  ['Why is a result only called a possible match?', 'Suppliers measure peel and shear in different ways. For example, Nitto states peel after 30 minutes, Scapa after 24 hours, and 3M and tesa after 72 hours. If the test conditions differ or are not stated, the numbers are only a rough guide. A result is also only possible when a temperature limit or strength value is missing, or when values differ more.'],
  ['Why do some tapes of one maker have the same values?', 'Makers sometimes sell a tape under several numbers, for example with a paper or a film liner, in another colour or in another product range. We show these numbers together, because price and availability can differ. Only the liner versions are confirmed by the maker. For the others we compare published values, which does not prove that the tapes are identical.'],
  ['How are transfer tapes compared?', 'Transfer tapes have no permanent backing. Adhesive family and published thickness are used for comparison; missing chemistry is kept separate. Liner-only variants are searchable where identified, and reinforced scrim tapes are not included.'],
  ['How are thermal tapes and pads compared?', 'Thermal conductivity, impedance, thickness, attachment and dielectric performance are shown as published. Thermal conductivity depends on test method and direction; insulation values also depend on temperature. No conductivity ranking is applied. Natural tack does not mean pressure-sensitive adhesive. Heat spreaders are kept separate from thermal interfaces and insulation.'],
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
    <h1>Find similar industrial tapes &amp; thermal materials</h1>
    <p class="meta">Start with any filter or enter a product number directly. Compare published technical values and check manufacturer sources before changing products.</p>
    <div class="tf-routes"><button type="button" aria-pressed="true">A · Product type</button><button type="button" disabled>B · Application<small>Coming later</small></button></div>
    <section class="tf-selector" aria-label="Product type search">
      <div class="tf-grade-total"><p id="tf-grade-count" role="status" aria-live="polite"></p><p class="tf-grade-guide">Choose any filter or type a product number.</p></div>
      <div><label for="tf-family">Product type</label><select id="tf-family"><option value="">All product types</option><option value="foam">Foam tapes</option><option value="film">Film tapes</option><option value="nonwoven">Nonwoven tapes</option><option value="transfer">Transfer tapes</option><option value="thermal-conductive">Thermally conductive tapes &amp; pads</option><option value="thermal-insulating">Thermally insulating tapes &amp; pads</option><option value="thermal-spreading">Heat-spreading sheets</option></select></div>
      <div class="tf-selector-fields"><div><label for="tf-select-brand">Brand</label><select id="tf-select-brand"><option value="">All brands</option></select></div><div><label for="tf-select-grade">Tape / product number</label><input type="text" id="tf-select-grade" list="tf-grade-suggestions" placeholder="Type product number" autocomplete="off" autocapitalize="characters" spellcheck="false" /><datalist id="tf-grade-suggestions"></datalist></div></div>
      <div><div class="tf-step">Construction / attachment</div><div class="tf-sides" role="group" aria-label="Construction / attachment"><button type="button" data-side="1" aria-pressed="false">Single-sided</button><button type="button" data-side="2" aria-pressed="false">Double-sided</button><button type="button" data-side="3" aria-pressed="false">Naturally tacky</button><button type="button" data-side="4" aria-pressed="false">Non-adhesive / non-tacky</button><button type="button" data-side="5" aria-pressed="false">Optional PSA</button><button type="button" data-side="6" aria-pressed="false">Attachment not stated</button></div></div>
      <div id="tf-material-section"><div class="tf-step" id="tf-material-label">Backing / material type (optional)</div><div class="fc-categories" id="tf-materials" role="group" aria-label="Backing / material type"></div><p class="tf-source" id="tf-new-notice" hidden>No catalogue entries for this combination yet.</p></div>
      <p class="tf-source" id="tf-selector-status" role="status"></p><div id="tf-grade-matches" class="tf-near" aria-label="Matching tape numbers"></div><div class="tf-search-actions"><button type="button" class="tf-button" id="tf-search" disabled>Find similar products</button><button type="button" class="tf-link" id="tf-clear-filters">Clear all filters</button></div>
    </section>
    <form class="tf-form" id="tf-form" autocomplete="off" hidden>
      <div><label for="tf-brand">Brand</label><select id="tf-brand">${BRANDS.map(option).join('')}</select></div>
      <input type="hidden" id="tf-type" value="acrylic-foam" />
      <div class="tf-number-field"><label for="tf-number">Tape number</label><input id="tf-number" type="text" placeholder="For example 4941" autocapitalize="characters" spellcheck="false" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="tf-list" /><ul id="tf-list" role="listbox" aria-label="Tape numbers" hidden></ul></div>
      <button type="submit">Find similar tapes</button>
    </form>
    <noscript><p>The tape finder needs JavaScript. You can also <a href="mailto:${EMAIL}">email Darek</a> your tape number.</p></noscript>
    <div id="tf-result" data-email="${EMAIL}" aria-live="polite"></div>
    <section id="foam-catalogue" hidden aria-labelledby="fc-title">
      <h2 id="fc-title">Tape catalogue</h2>
      <p class="tf-warning"><strong>Preliminary catalogue comparison.</strong> Manufacturer records are still being checked. Thickness is shown as published and may be carrier-only rather than total tape thickness. Candidates are listed by backing, construction, adhesive type or thermal function, not ranked as replacements. Verify the individual data sheets and test conditions.</p>
      <div class="fc-summary"><p id="fc-count" aria-live="polite"></p><p class="tf-source" id="fc-selection-count" aria-live="polite">0 of 3 selected</p></div>
      <div id="fc-comparison" aria-live="polite"></div>
      <p class="tf-source">Select up to three products for a side-by-side comparison. Unknown values stay blank or are marked not stated. Thickness variants and unnamed series are not counted separately. Thermal materials are grouped by product family; exact variant figures are shown when searched.</p>
      <div id="fc-results"></div>
      <div class="tf-ask"><p><strong>Need help selecting a tape?</strong> Send Darek your application, materials and required performance.</p><a class="tf-button" href="mailto:${EMAIL}?subject=Tape%20selection">Email Darek</a></div>
    </section>
    <h2>Good to know</h2>
${faq.map(([q, a]) => `    <h3>${esc(q)}</h3>\n    <p>${esc(a)}</p>`).join('\n')}
    <details class="tf-all"><summary>All ${TAPES.filter(t=>!t.notFoam).length} acrylic foam tapes</summary>
${BRANDS.map((b) => `      <h3>${esc(b.name)}</h3>\n      <p>${TAPES.filter((t) => t.brand === b.id && !t.notFoam).map((t) => esc(t.number)).join(', ')}</p>`).join('\n')}
    </details>
    <details class="tf-all"><summary>All ${PET_TAPES.length} PET double-sided tape grades</summary>
${PET_BRANDS.map(b=>`      <h3>${esc(b.name)}</h3>
      <p>${PET_TAPES.filter(t=>t.brand===b.id).map(t=>`<a href="?type=pet-film&amp;brand=${encodeURIComponent(t.brand)}&amp;tape=${encodeURIComponent(t.number)}">${esc(t.number)}</a>`).join(', ')}</p>`).join('\n')}
    </details>
    <p class="tf-source">Independent comparison, not connected to or approved by the suppliers. 3M and VHB are trademarks of 3M, tesa and ACXplus of tesa SE, Nitto and HYPERJOINT of Nitto Denko, Norbond of Saint-Gobain, AFB of Avery Dennison, Scapa of Scapa Group, SilverTape of AFTC, DuploCOLL of Lohmann. Other names belong to their owners. Values are typical values from the suppliers and not a specification. No guarantee that they are complete or current.</p>
    <script type="module" src="/tape-finder/page.js"></script>
    <script type="module" src="/tape-finder/foam-catalogue-page.js"></script>`

await mkdir(outDir, { recursive: true })
await writeFile(path.join(outDir, 'index.html'), layout({ title: 'Tape Finder: Industrial Tapes and Thermal Materials', description, url, ld, content, type: 'website', head: `\n  <style>${css}</style>` }))
for (const file of ['tapes.js', 'matching.js', 'page.js', 'pet-data.js', 'pet-matching.js', 'foam-types.js', 'thermal-types.js', 'transfer-types.js', 'foam-catalogue-page.js']) await copyFile(path.join(root, 'tape-finder', file), path.join(outDir, file))
console.log(`build-tape-finder: wrote the page with ${TAPES.length} foam tapes and ${PET_TAPES.length} PET grades and ${doubleFilmRows.length} additional double-sided non-PET film grades`)

await writeFile(path.join(outDir, 'foam-catalogue-data.js'), 'export const FOAM_ROWS = '+JSON.stringify(foamRows)+'\n')

await writeFile(path.join(outDir, 'film-catalogue-data.js'), 'export const FILM_ROWS = '+JSON.stringify(filmRows)+'\n')

await writeFile(path.join(outDir, 'nonwoven-catalogue-data.js'), 'export const NONWOVEN_ROWS = '+JSON.stringify(nonwovenRows)+'\n')

await writeFile(path.join(outDir,'thermal-catalogue-data.js'),'export const THERMAL_ROWS = '+JSON.stringify(thermalCatalogue)+'\n')

await writeFile(path.join(outDir,'transfer-catalogue-data.js'),'export const TRANSFER_ROWS = '+JSON.stringify(transferCatalogue)+'\n')
