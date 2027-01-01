// Browser code for /tape-finder/. The data and the rules live in tapes.js and matching.js.
import { BRANDS as FOAM_BRANDS, METHODS, SOURCES, TAPES as FOAM_TAPES } from './tapes.js'
import { PET_BRANDS, PET_TAPES } from './pet-data.js'
import { findPet, suggestPet, petCandidates, chemistry } from './pet-matching.js'
import { findTape, linerVersions, matchAll, siblings, suggest } from './matching.js'

const $ = (id) => document.getElementById(id)
const brandSelect = $('tf-brand')
const typeSelect = $('tf-type')
let BRANDS = FOAM_BRANDS
let TAPES = FOAM_TAPES.filter(t=>!t.notFoam)
let isPet = false
const lookup = (tapes, brand, text) => isPet ? findPet(brand, text) : findTape(tapes, brand, text)
const suggestions = (tapes, brand, text) => isPet ? suggestPet(brand, text) : suggest(tapes, brand, text)
const input = $('tf-number')
const list = $('tf-list')
const output = $('tf-result')
const EMAIL = output.dataset.email

const LEVELS = {
  close: 'Close by data sheet',
  possible: 'Possible match',
  limited: 'Limited data',
}

const brandName = (id) => BRANDS.find((b) => b.id === id).name
const colourText = (t) => (t.colour === 'Not stated' ? 'colour not stated' : t.colour.toLowerCase())
const fullName = (t) => `${brandName(t.brand)} ${t.number}`

function el(tag, props = {}, ...children) {
  const node = document.createElement(tag)
  for (const [key, value] of Object.entries(props)) {
    if (key === 'class') node.className = value
    else if (key.startsWith('on')) node.addEventListener(key.slice(2), value)
    else node.setAttribute(key, value)
  }
  node.append(...children.filter((c) => c !== null))
  return node
}

const value = (v, unit) => (v === null ? 'not stated' : `${v} ${unit}`)
const SURFACES = { h: 'metal, glass', m: 'ABS, PC, acrylic', l: 'PP, TPO' }
const FOAM = { firm: 'firm', medium: 'medium', soft: 'soft', solid: 'solid acrylic' }
const ROWS = [
  ['Thickness', (t) => value(t.thickness, 'mm')],
  ['Colour', (t) => t.colour.toLowerCase()],
  ['Foam', (t) => (t.notFoam ? 'not a foam tape' : FOAM[t.foam] || 'not stated')],
  ['Suits', (t) => [...t.surfaces].map((s) => SURFACES[s]).join('; ')],
  ['Peel, steel', (t) => value(t.peel, 'N/cm')],
  ['Shear', (t) => value(t.shear, 'kPa')],
  ['Tensile', (t) => value(t.tensile, 'kPa')],
  ['Temperature, long-term', (t) => value(t.tLong, '°C')],
  ['Temperature, short-term', (t) => value(t.tShort, '°C')],
]

function source(t) {
  const s = SOURCES[t.source]
  return el('p', { class: 'tf-source' },
    `${t.number}: `, el('a', { href: s.url, target: '_blank', rel: 'noopener' }, s.title),
    `, ${s.date}, read on ${s.checked}. ${METHODS[s.method].text}.`)
}

function table(own, other) {
  const head = el('tr', {}, el('td', {}), ...[own, other].filter(Boolean).map((t) => el('th', { scope: 'col' }, t.number)))
  const rows = ROWS.map(([name, get]) => el('tr', {}, el('th', { scope: 'row' }, name), ...[own, other].filter(Boolean).map((t) => el('td', {}, get(t)))))
  return el('table', {}, el('thead', {}, head), el('tbody', {}, ...rows))
}

const bullets = (title, items, cls) =>
  items.length ? el('div', { class: cls }, el('h4', {}, title), el('ul', {}, ...items.map((i) => el('li', {}, i)))) : null

// Other numbers of the same maker: other liner (stated by the maker), then the same or
// nearly the same data sheet values (our comparison).
function otherNumbers(t, list) {
  const liners = linerVersions(t)
  const colours = t.colour.includes(' or ') ? el('p', { class: 'tf-source' }, `${t.number} comes in ${t.colour.toLowerCase()}. State the colour when you order.`) : null
  if (!liners.length && !list.length) return colours
  const item = (number, text) => el('li', {}, number, text)
  const link = (tape) => el('button', { type: 'button', class: 'tf-link', onclick: () => { brandSelect.value = tape.brand; choose(tape); output.scrollIntoView({ block: 'start' }) } }, tape.number)
  const describe = (s) => {
    if (s.colour) return `: ${s.colour.toLowerCase()} version, ${s.tape.peel === null ? 'strength values not stated' : 'same data sheet values'}`
    return `: ${s.same ? 'same' : 'nearly the same'} data sheet values${s.differences.length ? ` (${s.differences.join('; ')})` : ''}`
  }
  return el('div', { class: 'tf-twins' },
    el('h4', {}, `Other ${brandName(t.brand)} numbers to ask for`),
    el('ul', {},
      ...liners.map((v) => item(el('strong', {}, v.number), `: same tape with a ${v.liner} liner, according to ${brandName(t.brand)}`)),
      ...list.map((s) => item(link(s.tape), describe(s)))),
    colours,
    el('p', { class: 'tf-source' }, `${list.length ? 'Similar values do not prove that the tapes are identical. ' : ''}Prices can differ by number, so ask for a quote for each.`))
}

function card(own, match) {
  const t = match.tape
  return el('article', { class: 'tf-card' },
    el('div', { class: 'tf-head' }, el('h3', {}, fullName(t)), el('span', { class: `tf-tag tf-${match.level}` }, LEVELS[match.level])),
    el('p', { class: 'tf-family' }, t.family),
    bullets('Why it is similar', match.good, 'tf-good'),
    bullets('What to check', match.watch, 'tf-watch'),
    otherNumbers(t, match.siblings),
    el('details', {}, el('summary', {}, 'Compare the values'), table(own, t), t.note ? el('p', { class: 'tf-source' }, t.note) : null, source(own), source(t)))
}

function askDarek(text, subject) {
  const mail = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`
  return el('div', { class: 'tf-ask' }, el('p', {}, el('strong', {}, 'Not sure? Ask Darek. '), text), el('a', { class: 'tf-button', href: mail }, 'Email Darek'))
}

function petSource(t) {
  return el('p', {class:'tf-source'}, el('a', {href:t.url,target:'_blank',rel:'noopener'}, 'Source document'), ' · Catalogue or product page checked 29 December 2026.')
}
const petThickness = (t) => t.thickness === null ? 'Not stated' : `${Math.round(t.thickness * 1000)} µm (${t.thickness} mm)`
function petTable(own, other) {
  const tapes = [own, other].filter(Boolean)
  const rows = [
    ['Carrier', () => 'PET film'],
    ['Thickness', petThickness],
    ['Adhesive', (t)=>t.adhesive],
    ['Colour', (t)=>t.colour],
    ['Peel / shear / temperature', ()=>'Not checked in this inventory'],
  ]
  return el('table', {}, el('thead',{},el('tr',{},el('td',{}),...tapes.map(t=>el('th',{scope:'col'},t.number)))),
    el('tbody',{},...rows.map(([name,get])=>el('tr',{},el('th',{scope:'row'},name),...tapes.map(t=>el('td',{},get(t)))))))
}
function showPet(own) {
  const candidates = petCandidates(own)
  const parts = [
    el('section',{class:'tf-own'},el('p',{class:'tf-label'},'Your PET tape'),el('h2',{},fullName(own)),
      el('p',{class:'tf-family'},`PET film · ${petThickness(own)} · ${own.adhesive}`),petSource(own)),
    el('div',{class:'tf-card'},petTable(own),el('p',{class:'tf-source'},'Published catalogue information. Check the current individual data sheet before specifying or buying.')),
    el('p',{class:'tf-warning'},el('strong',{},'Preliminary comparison. '),'The PET catalogue is still being checked. Candidates are sorted by thickness and broad adhesive chemistry, not by measured bond performance. No result is a confirmed replacement.'),
    el('h2',{},'Similar PET tapes'),
  ]
  if (!candidates.length) parts.push(el('p',{class:'tf-none'},own.thickness === null ? 'The source does not establish a thickness for this tape. No candidates can be ranked yet.' : 'No other recorded grade meets the thickness and adhesive screening criteria.'))
  else {
    parts.push(el('p',{class:'tf-family'},`${candidates.length} candidates from other manufacturers. ${chemistry(own) ? 'Similar broad adhesive class required.' : 'Adhesive class unknown; screening by thickness only.'}`))
    for (const {tape:t,delta,sameAdhesive} of candidates) parts.push(el('article',{class:'tf-card'},
      el('div',{class:'tf-head'},el('h3',{},fullName(t)),el('span',{class:'tf-tag tf-limited'},'Limited data')),
      el('p',{class:'tf-family'},`${petThickness(t)} · ${t.adhesive}`),
      el('p',{},`Thickness difference: ${Math.round(delta*1000)} µm.${sameAdhesive ? ' Same broad adhesive class.' : ''}`),
      el('details',{},el('summary',{},'Compare the values'),petTable(own,t),petSource(own),petSource(t))))
  }
  parts.push(askDarek('Send your PET tape application, substrates and performance requirements.',`PET tape alternative to ${fullName(own)}`))
  output.replaceChildren(...parts)
}
function show(own) {
  if (isPet) return showPet(own)
  const parts = [
    el('section', { class: 'tf-own' },
      el('p', { class: 'tf-label' }, 'Your tape'), el('h2', {}, fullName(own)),
      el('p', { class: 'tf-family' }, `${own.family} · ${own.thickness} mm · ${colourText(own)}${own.region ? ` · mainly offered in ${own.region}` : ''}`),
      own.note ? el('p', { class: 'tf-family' }, own.note) : null,
      own.peel === null ? el('p', { class: 'tf-family' }, 'We found no peel value for this tape, so the matches rest mainly on thickness and type.') : null,
      otherNumbers(own, siblings(TAPES, own))),
  ]
  const results = matchAll(TAPES, own, BRANDS.filter((b) => b.id !== own.brand).map((b) => b.id))
  const found = results.filter((r) => r.matches.length)
  if (found.length) {
    const total = found.reduce((sum, r) => sum + r.matches.length, 0)
    parts.push(el('nav', { class: 'tf-jump', 'aria-label': 'Results by brand' }, el('p', {}, `${total} similar ${total === 1 ? 'tape' : 'tapes'} found. Go to:`),
      ...found.map((r) => el('button', { type: 'button', onclick: () => $(`tf-from-${r.brand}`).scrollIntoView({ block: 'start' }) }, `${brandName(r.brand)} (${r.matches.length})`))))
  }
  for (const { brand, matches, reason } of results) {
    parts.push(el('section', { id: `tf-from-${brand}` }, el('h2', {}, `Closest from ${brandName(brand)}`),
      ...(matches.length ? matches.map((m) => card(own, m)) : [el('p', { class: 'tf-none' }, el('strong', {}, 'No close match. '), reason)])))
  }
  parts.push(el('p', { class: 'tf-warning' }, el('strong', {}, 'Closest by data sheet does not mean equivalent. '), 'Always test on your own parts before you change a tape.'))
  parts.push(askDarek('Send your application, surfaces and temperatures.', `Alternative to ${fullName(own)}`))
  output.replaceChildren(...parts)
}

function choose(tape) {
  input.value = tape.number
  close()
  history.replaceState(null, '', `?${isPet ? 'type=pet-film&' : ''}brand=${tape.brand}&tape=${encodeURIComponent(tape.number)}`)
  show(tape)
  document.dispatchEvent(new CustomEvent('tf-reference-selected',{detail:{brand:tape.brand,grade:tape.number,type:typeSelect.value}}))
}

function notFound(text) {
  const near = suggestions(TAPES, brandSelect.value, text)
  const elsewhere = BRANDS.filter((b) => b.id !== brandSelect.value).map((b) => lookup(TAPES, b.id, text)).find(Boolean)
  const options = elsewhere ? [elsewhere, ...near] : near
  // Norbond numbers name a series. The thickness is part of our number.
  const versions = near.length > 0 && near.some((t) => t.number.startsWith(`${text.toUpperCase()} `))
  output.replaceChildren(
    versions ? el('p', { class: 'tf-none' }, el('strong', {}, `${brandName(brandSelect.value)} ${text.toUpperCase()} comes in several thicknesses. `), 'Which one do you use?') :
    el('p', { class: 'tf-none' }, el('strong', {}, `We do not have ${brandName(brandSelect.value)} ${text} in our data. `), options.length ? 'Did you mean one of these?' : 'Check the number on the roll or the data sheet.'),
    el('div', { class: 'tf-near' }, ...options.map((t) => el('button', { type: 'button', onclick: () => { brandSelect.value = t.brand; choose(t) } }, fullName(t)))),
    askDarek('Send the tape number and what it bonds.', `Alternative to ${brandName(brandSelect.value)} ${text}`))
}

// Suggestions while typing (keyboard: arrows, Enter, Escape)
let active = -1
let shown = []
function close() {
  list.hidden = true
  active = -1
  input.setAttribute('aria-expanded', 'false')
  input.removeAttribute('aria-activedescendant')
}
function mark(index) {
  active = index
  ;[...list.children].forEach((li, i) => li.setAttribute('aria-selected', String(i === index)))
  if (index >= 0) {
    input.setAttribute('aria-activedescendant', `tf-option-${index}`)
    list.children[index].scrollIntoView({ block: 'nearest' })
  }
}
function open() {
  // A complete number needs no suggestions, and the list would cover the button.
  shown = lookup(TAPES, brandSelect.value, input.value) ? [] : suggestions(TAPES, brandSelect.value, input.value)
  if (!shown.length) return close()
  list.replaceChildren(...shown.map((t, i) => el('li', { id: `tf-option-${i}`, role: 'option', 'aria-selected': 'false', onmousedown: (e) => { e.preventDefault(); choose(t) } },
    el('strong', {}, t.number), ` ${isPet ? petThickness(t) : t.thickness + ' mm'}, ${colourText(t)}${t.region ? `, ${t.region}` : ''}`)))
  list.hidden = false
  active = -1
  input.removeAttribute('aria-activedescendant')
  input.setAttribute('aria-expanded', 'true')
}
input.addEventListener('input', open)
input.addEventListener('blur', close)
input.addEventListener('keydown', (e) => {
  if (list.hidden) return
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault()
    mark((active + (e.key === 'ArrowDown' ? 1 : -1) + shown.length) % shown.length)
  } else if (e.key === 'Escape') close()
  else if (e.key === 'Enter' && active >= 0) {
    e.preventDefault()
    choose(shown[active])
  }
})
const EXAMPLES = { '3m': '4941', tesa: '7055', nitto: 'H8008', saintgobain: 'A7300 1.1', avery: '6111G', scapa: 'AS1670', aftc: '5341', sekisui: '5104A', lohmann: '53511.4', hannam: 'HN-1080TP' }
function setExample() {
  const example = isPet ? (brandSelect.value === 'tesa' ? '4965' : TAPES.find(t=>t.brand===brandSelect.value)?.number) : EXAMPLES[brandSelect.value]
  input.placeholder = example ? `For example ${example}` : 'Enter a tape number'
}
brandSelect.addEventListener('change', () => {
  input.value = ''
  output.replaceChildren()
  close()
  setExample()
})
$('tf-form').addEventListener('submit', (e) => {
  e.preventDefault()
  const text = input.value.trim()
  if (!text) return input.focus()
  const tape = lookup(TAPES, brandSelect.value, text)
  close()
  if (tape) choose(tape)
  else notFound(text)
})

function setType(type, keepBrand) {
  isPet = type === 'pet-film'
  typeSelect.value = isPet ? 'pet-film' : 'acrylic-foam'
  const previous = keepBrand || brandSelect.value
  BRANDS = isPet ? PET_BRANDS : FOAM_BRANDS
  TAPES = isPet ? PET_TAPES : FOAM_TAPES.filter(t=>!t.notFoam)
  brandSelect.replaceChildren(...BRANDS.map(b=>el('option',{value:b.id},b.name)))
  if (BRANDS.some(b=>b.id===previous)) brandSelect.value=previous
  else if (isPet) brandSelect.value='tesa'
  input.value=''
  output.replaceChildren()
  close()
  setExample()
}
typeSelect.addEventListener('change',()=>{
  setType(typeSelect.value)
  history.replaceState(null,'',isPet?'?type=pet-film':location.pathname)
})
const params = new URLSearchParams(location.search)
setType(params.get('type') || 'acrylic-foam', params.get('brand'))
if (BRANDS.some((b) => b.id === params.get('brand'))) brandSelect.value = params.get('brand')
setExample()
const start = lookup(TAPES, brandSelect.value, params.get('tape') || '')
if (start) choose(start)
