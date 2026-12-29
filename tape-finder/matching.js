// Matching rules for the tape finder. No page code, so that an app can reuse them.
// All rule settings are in RULES: change a number there to change the results.
import { LINER_VERSIONS, METHODS, SOURCES } from './tapes.js'

export const RULES = {
  // Most tapes shown for one brand, and for all other brands together.
  maxResults: 5,
  maxTotal: 15,
  // Tapes of ONE maker count as "same or nearly the same values" when the thickness and the
  // long-term temperature are equal and the other values differ by no more than this share.
  siblings: { strength: 0.12, density: 0.05, thickness: 0.02 },
  // A tape outside this thickness window is never shown.
  thickness: { share: 0.35, min: 0.15, minThin: 0.05, thinBelow: 0.4, points: 40 },
  // `uncertain` is a fixed deduction when the test methods differ, so that a tape
  // with less comparable data does not rank above one with better data.
  peel: { points: 25, pointsOtherMethod: 10, uncertain: 5, unknown: 10 },
  shear: { points: 15, pointsOtherMethod: 5, uncertain: 3, unknown: 7 },
  // Never show a tape that is far weaker than the original (share of its value).
  weakest: { peel: 0.5, shear: 0.4, peelOtherMethod: 0.4 },
  // Long-term temperature: never show a tape more than `maxBelow` °C under the original.
  temperature: { maxBelow: 45, pointsPerDegree: 0.6, unknown: 6, warnFrom: 10 },
  // Short-term temperature (for example a paint oven).
  shortTemperature: { pointsPerDegree: 0.2, unknown: 3, warnFrom: 10 },
  tensile: { points: 10 },
  // A result is only called "close" when the short-term limit is less than `shortBelow` °C lower
  // and no strength value is below `strength` (share of the original).
  closeLimits: { shortBelow: 30, strength: 0.6 },
  notFoam: 10,
  foamStep: 5,
  plasticizer: 10,
  mediumSurfaces: 10,
  automotive: 10,
  filmReinforced: 12,
  lseNotNeeded: 5,
  colour: 2,
  // Points left out of 100.
  close: 75,
  show: 45,
  // Results after the third one must be better than this, so that the list is not filled up.
  showExtra: { after: 3, points: 55 },
}

const FOAM = ['firm', 'medium', 'soft']
const has = (t, s) => t.surfaces.includes(s)
const group = (t) => METHODS[SOURCES[t.source].method].group
const round = (n) => Math.round(n * 100) / 100

export const sameMethod = (a, b) => group(a) !== null && group(a) === group(b)

// null = same stated test conditions. Otherwise the reason why they are not the same.
export function conditionGap(a, b) {
  if (!sameMethod(a, b)) return 'Peel and shear were not measured in the same way, or the method is not stated, so do not compare the numbers directly'
  const [x, y] = [a, b].map((t) => METHODS[SOURCES[t.source].method])
  if (!x.hours || !y.hours || !x.angle || !y.angle) return 'The test conditions are not fully stated for both tapes, so the strength comparison is only a rough guide'
  const gaps = []
  if (x.hours !== y.hours) gaps.push(`${x.hours} and ${y.hours} hours of waiting time`)
  if (x.angle !== y.angle) gaps.push(`${x.angle}° and ${y.angle}° peel`)
  return gaps.length ? `The strength tests differ (${gaps.join(', ')}), so the comparison is only a rough guide` : null
}

const BRAND_WORDS = /3M|VHB|TESA|ACXPLUS|NITTO|HYPERJOINT|SAINT[ -]?GOBAIN|NORBOND|AVERY|DENNISON|AFB|SCAPA|AFTC|SILVERTAPE|SEKISUI|LOHMANN|DUPLOCOLL|HANNAM|HI-?TECH/g
// "tesa® 7055", "vhb 4941 f" and "RP+110" all have to work. A decimal point (or comma) is kept
// as P, because "A7200 1.0" (1 mm) is not "A7200 10".
export const normalise = (text) =>
  String(text).toUpperCase().replace(BRAND_WORDS, '').replace(/(\d)[.,](?=\d)/g, '$1P').replace(/[^A-Z0-9]/g, '')

// The text of a failed search, only when it looks like a tape number. Everything else (names, phone
// numbers, email addresses, sentences) gives null, so that it is never recorded.
export function numberForStatistics(text) {
  const key = normalise(text)
  return !/[@\n]/.test(text) && /^(?=.*\d)[A-Z0-9]{2,12}$/.test(key) && !/\d{7}/.test(key) && String(text).trim().split(/\s+/).length <= 3 ? key : null
}

export function findTape(tapes, brand, text) {
  const key = normalise(text)
  if (!key) return null
  const own = tapes.filter((t) => t.brand === brand)
  return own.find((t) => normalise(t.number) === key) || own.find((t) => t.aliases.some((a) => normalise(a) === key)) || null
}

export function suggest(tapes, brand, text, limit = 8) {
  const key = normalise(text)
  if (!key) return []
  const names = (t) => [t.number, ...t.aliases].map(normalise)
  const own = tapes.filter((t) => t.brand === brand)
  const starts = own.filter((t) => names(t).some((n) => n.startsWith(key)))
  const contains = own.filter((t) => !starts.includes(t) && names(t).some((n) => n.includes(key)))
  return [...starts, ...contains].slice(0, limit)
}

export function thicknessWindow(mm) {
  const r = RULES.thickness
  return Math.max(mm < r.thinBelow ? r.minThin : r.min, mm * r.share)
}

// Reasons why a tape can never be a match. null = it can.
function blocked(own, other) {
  if (Boolean(own.clear) !== Boolean(other.clear)) return own.clear ? 'clear' : 'notClear'
  if (Boolean(own.flameRetardant) !== Boolean(other.flameRetardant)) return own.flameRetardant ? 'flame' : 'notFlame'
  if (has(own, 'l') && !has(other, 'l')) return 'lse'
  if (Math.abs(own.thickness - other.thickness) > thicknessWindow(own.thickness) + 1e-9) return 'thickness'
  if (own.tLong !== null && other.tLong !== null && own.tLong - other.tLong > RULES.temperature.maxBelow) return 'temperature'
  const share = (key) => (own[key] === null || other[key] === null ? 1 : other[key] / own[key])
  const limit = RULES.weakest
  if (sameMethod(own, other) ? share('peel') < limit.peel || share('shear') < limit.shear : share('peel') < limit.peelOtherMethod) return 'strength'
  return null
}

const missing = (own, other, key) => (own[key] === null && other[key] === null ? 'both are' : own[key] === null ? 'the value of your tape is' : 'the value of this tape is')

function compare(own, other) {
  let points = 100
  const good = []
  const watch = []
  const same = sameMethod(own, other)
  let complete = true

  const gap = Math.abs(own.thickness - other.thickness)
  points -= RULES.thickness.points * (gap / thicknessWindow(own.thickness))
  if (gap < 0.005) good.push('Same thickness')
  else {
    const text = `${round(gap)} mm ${other.thickness > own.thickness ? 'thicker' : 'thinner'}`
    if (gap <= thicknessWindow(own.thickness) / 2) good.push(`Similar thickness (${text})`)
    else watch.push(`It is ${text}`)
  }

  for (const [key, name] of [['peel', 'Peel'], ['shear', 'Shear']]) {
    const rule = RULES[key]
    if (own[key] === null || other[key] === null) {
      points -= rule.unknown
      complete = false
      watch.push(`${name} strength cannot be compared, because ${missing(own, other, key)} not stated`)
      continue
    }
    const ratio = Math.min(own[key], other[key]) / Math.max(own[key], other[key])
    points -= same ? rule.points * (1 - ratio) : rule.uncertain + rule.pointsOtherMethod * (1 - ratio)
    if (!same) continue
    if (ratio >= 0.8) good.push(`${name} strength in the same range`)
    else if (other[key] < own[key]) watch.push(`${name} strength is ${Math.round((1 - ratio) * 100)}% lower on paper`)
    else good.push(`${name} strength is higher on paper`)
  }
  const bothMeasured = ['peel', 'shear'].some((k) => own[k] !== null && other[k] !== null)
  const conditions = conditionGap(own, other)
  if (bothMeasured && conditions) watch.push(conditions)

  if (same && own.tensile !== null && other.tensile !== null && other.tensile < own.tensile) {
    const ratio = other.tensile / own.tensile
    points -= RULES.tensile.points * (1 - ratio)
    if (ratio < 0.8) watch.push(`Tensile strength is ${Math.round((1 - ratio) * 100)}% lower on paper`)
  }

  if (own.tLong !== null && other.tLong !== null) {
    const below = own.tLong - other.tLong
    if (below > 0) points -= below * RULES.temperature.pointsPerDegree
    if (below >= RULES.temperature.warnFrom) watch.push(`Long-term temperature limit is ${below} °C lower`)
    else good.push(below < -RULES.temperature.warnFrom ? 'Higher long-term temperature limit' : 'Similar long-term temperature limit')
  } else {
    points -= RULES.temperature.unknown
    complete = false
    watch.push(`Long-term temperature limits cannot be compared, because ${missing(own, other, 'tLong')} not stated`)
  }
  if (own.tShort !== null && other.tShort !== null) {
    const below = own.tShort - other.tShort
    if (below > 0) points -= below * RULES.shortTemperature.pointsPerDegree
    if (below >= RULES.shortTemperature.warnFrom) watch.push(`Short-term temperature limit is ${below} °C lower. Check it if the part goes through an oven`)
  } else {
    points -= RULES.shortTemperature.unknown
    complete = false
    watch.push(`Short-term temperature limits cannot be compared, because ${missing(own, other, 'tShort')} not stated`)
  }

  if (Boolean(own.notFoam) !== Boolean(other.notFoam)) {
    points -= RULES.notFoam
    watch.push(other.notFoam ? 'Not a foam tape, according to the maker' : 'A foam tape, while your tape is not')
  }

  if (FOAM.includes(own.foam) && FOAM.includes(other.foam)) {
    const steps = Math.abs(FOAM.indexOf(own.foam) - FOAM.indexOf(other.foam))
    points -= steps * RULES.foamStep
    if (steps === 0) good.push('Similar foam softness')
    else watch.push(FOAM.indexOf(other.foam) > FOAM.indexOf(own.foam) ? 'Softer foam' : 'Firmer foam')
  }
  if (own.clear) good.push('Also transparent')
  if (own.flameRetardant) good.push('Also flame retardant. Check the exact standard you need')
  if (has(own, 'l')) good.push('Also made for low surface energy plastics')
  else if (has(other, 'l')) points -= RULES.lseNotNeeded
  if (own.plasticizer) {
    if (other.plasticizer) good.push('Also resists plasticisers in soft PVC')
    else {
      points -= RULES.plasticizer
      watch.push('Resistance to plasticisers in soft PVC is not confirmed')
    }
  }
  if (has(own, 'm') && !has(other, 'm')) {
    points -= RULES.mediumSurfaces
    watch.push('Mainly for metal and glass. Check it on plastics and paints')
  }
  if (Boolean(own.automotive) !== Boolean(other.automotive)) {
    points -= RULES.automotive
    watch.push(other.automotive ? 'Made for automotive parts' : 'Not from an automotive range')
  }
  if (Boolean(own.pet) !== Boolean(other.pet)) {
    points -= RULES.filmReinforced
    watch.push(other.pet ? 'Reinforced with a film, so it conforms less' : 'Not reinforced with a film')
  }
  if (own.colour !== other.colour && !own.clear && own.colour !== 'Not stated' && other.colour !== 'Not stated' && !other.colour.toLowerCase().includes(own.colour.toLowerCase())) {
    points -= RULES.colour
    watch.push(`Different colour: ${other.colour.toLowerCase()}`)
  }
  if (other.region) watch.push(`Mainly offered in ${other.region}`)

  const limited = own.peel === null || other.peel === null
  // "close" needs complete values, the same stated test conditions and no large drop in one value.
  const limit = RULES.closeLimits
  const weaker = ['peel', 'shear', 'tensile'].some((k) => own[k] !== null && other[k] !== null && other[k] < own[k] * limit.strength)
  const close = complete && !conditions && !weaker && own.tShort - other.tShort < limit.shortBelow &&
    Boolean(own.notFoam) === Boolean(other.notFoam) && points >= RULES.close
  const level = limited ? 'limited' : close ? 'close' : 'possible'
  return { tape: other, points, level, good, watch }
}

// Numbers of the same tape with another liner, as stated by the maker.
export const linerVersions = (t) =>
  t.aliases.flatMap((number) => LINER_VERSIONS.filter((v) => v.brand === t.brand && v.number.test(number)).map((v) => ({ number, liner: v.liner })))

const SIBLING_VALUES = [['peel', 'peel', 'N/cm'], ['tensile', 'tensile', 'kPa'], ['shear', 'shear', 'kPa'], ['tShort', 'short-term limit', '°C']]
const SURFACE_NAMES = { h: 'metal and glass', m: 'ABS, PC and acrylic', l: 'PP and TPO' }

// Same range, same published values, other colour.
const isColourVersion = (a, b) =>
  a.family === b.family && a.brand === b.brand && a.colour !== b.colour &&
  ['thickness', 'peel', 'tensile', 'shear', 'tShort', 'tLong', 'density', 'surfaces'].every((k) => a[k] === b[k])

// Other tapes of the same maker with the same or nearly the same data sheet values.
// This compares published values only. It does not prove that the tapes are identical.
export function siblings(tapes, own) {
  const limit = RULES.siblings
  const near = (a, b, share) => a !== null && b !== null && Math.abs(a - b) <= share * Math.max(a, b)
  return tapes
    .filter((t) => isColourVersion(t, own) || (
      t !== own && t.brand === own.brand && t.type === own.type && sameMethod(t, own) &&
      Math.abs(t.thickness - own.thickness) <= limit.thickness && t.tLong !== null && t.tLong === own.tLong &&
      ['peel', 'tensile', 'shear'].every((k) => near(t[k], own[k], limit.strength)) && near(t.density, own.density, limit.density) &&
      ['clear', 'flameRetardant', 'automotive', 'pet'].every((k) => Boolean(t[k]) === Boolean(own[k]))))
    .map((tape) => {
      if (isColourVersion(tape, own)) return { tape, colour: tape.colour, same: true, differences: [] }
      const differences = []
      if (tape.colour !== own.colour) differences.push(`colour ${tape.colour.toLowerCase()}`)
      let same = true
      for (const [key, name, unit] of SIBLING_VALUES) {
        if (tape[key] === own[key]) continue
        same = false
        differences.push(`${name} ${tape[key] ?? 'not stated'}${tape[key] === null ? '' : ` ${unit}`} instead of ${own[key] ?? 'not stated'}`)
      }
      for (const [s, name] of Object.entries(SURFACE_NAMES)) {
        if (has(tape, s) !== has(own, s)) differences.push(`${has(tape, s) ? 'also' : 'not'} listed for ${name}`)
      }
      if (Boolean(tape.plasticizer) !== Boolean(own.plasticizer)) differences.push(tape.plasticizer ? 'also listed for soft PVC' : 'not listed for soft PVC')
      if (tape.family !== own.family) differences.push(`sold in the ${tape.family.replace(/ family/, '')} range`)
      return { tape, colour: null, same, differences }
    })
    .sort((a, b) => Boolean(b.colour) - Boolean(a.colour) || b.same - a.same || a.tape.number.localeCompare(b.tape.number))
}

const LEVEL_ORDER = ['close', 'possible', 'limited']
// The same order for one brand and for all brands, so that a better label is never dropped for a weaker one.
const byLevel = (a, b) => LEVEL_ORDER.indexOf(a.level) - LEVEL_ORDER.indexOf(b.level) || b.points - a.points

const EMPTY = {
  clear: 'We have no transparent acrylic tape of this brand in our data.',
  flame: 'We have no flame retardant acrylic foam tape of this brand in our data.',
  lse: 'We have no acrylic foam tape of this brand for low surface energy plastics in our data.',
  thickness: 'None of the suitable tapes in our data is close enough in thickness.',
  temperature: 'The tapes with a similar thickness have a much lower temperature limit.',
  strength: 'The tapes with a similar thickness are much weaker on paper.',
  score: 'The tapes with a similar thickness differ too much in the other values.',
}
const ORDER = ['clear', 'flame', 'lse', 'thickness', 'temperature', 'strength']

// Closest tapes of one other brand. `reason` is filled when there is no match.
// Tapes with nearly the same values share one result, so that they do not fill the list.
export function matchBrand(tapes, own, brand) {
  const others = tapes.filter((t) => t.brand === brand && t.type === own.type)
  const reasons = []
  const results = []
  for (const other of others) {
    const why = blocked(own, other)
    if (why) reasons.push(why)
    else results.push(compare(own, other))
  }
  const ranked = results
    .filter((r) => r.points >= RULES.show)
    .sort((a, b) => byLevel(a, b) || a.tape.number.localeCompare(b.tape.number))
  const matches = []
  const used = new Set()
  for (const result of ranked) {
    if (used.has(result.tape) || matches.length === RULES.maxResults) continue
    if (matches.length >= RULES.showExtra.after && result.points < RULES.showExtra.points) continue
    const twins = siblings(tapes, result.tape).filter((s) => !used.has(s.tape) && ranked.some((r) => r.tape === s.tape))
    for (const t of [result.tape, ...twins.map((s) => s.tape)]) used.add(t)
    matches.push({ ...result, siblings: twins })
  }
  if (matches.length) return { matches, reason: null }
  // Report the furthest step any tape reached, which is the real reason nothing is left.
  const furthest = ORDER.filter((r) => reasons.includes(r)).pop()
  return { matches, reason: EMPTY[results.length ? 'score' : furthest || 'score'] }
}

// Closest tapes of several brands, at most RULES.maxTotal together. Every brand with a match keeps
// its best one. The other places go to the best remaining tapes, whatever the brand.
export function matchAll(tapes, own, brands) {
  const results = brands.map((brand) => ({ brand, ...matchBrand(tapes, own, brand) }))
  const first = results.flatMap((r) => r.matches.slice(0, 1)).sort(byLevel)
  const rest = results.flatMap((r) => r.matches.slice(1)).sort(byLevel)
  const kept = new Set([...first, ...rest].slice(0, RULES.maxTotal))
  return results.map((r) => ({ ...r, matches: r.matches.filter((m) => kept.has(m)) }))
}
