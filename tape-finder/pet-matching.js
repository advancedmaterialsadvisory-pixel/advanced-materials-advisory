// PET candidates are not equivalents: only thickness and broad adhesive class are compared.
import { PET_TAPES } from './pet-data.js'

const normalize = (s) => String(s).toUpperCase().replace(/[^A-Z0-9]/g, '')
export function findPet(brand, text) {
  const key = normalize(text)
  return key ? PET_TAPES.find((t) => t.brand === brand && normalize(t.number) === key) : undefined
}
export function suggestPet(brand, text) {
  const key = normalize(text)
  if (!key) return []
  return PET_TAPES.filter((t) => t.brand === brand && normalize(t.number).includes(key))
    .sort((a,b) => Number(normalize(b.number).startsWith(key)) - Number(normalize(a.number).startsWith(key)) || a.number.localeCompare(b.number, 'en', {numeric:true})).slice(0,12)
}
export function chemistry(t) {
  const s = t.adhesive.toLowerCase()
  if (/pending|not stated|specialty/.test(s)) return null
  const types = ['acrylic', 'rubber', 'silicone'].filter((x) => s.includes(x))
  return types.length ? types.join('/') : null
}
export function petCandidates(own, tapes = PET_TAPES) {
  if (own.thickness === null) return []
  const type = chemistry(own)
  const maxDelta = Math.max(0.01, own.thickness * 0.25)
  const list = tapes.filter((t) => t.brand !== own.brand && t.thickness !== null && Math.abs(t.thickness-own.thickness) <= maxDelta + 1e-9)
    .filter((t) => !type || chemistry(t) === type)
    .map((t) => ({tape:t, delta:Math.abs(t.thickness-own.thickness), sameAdhesive:!!type && chemistry(t) === type,
      score: Math.abs(t.thickness-own.thickness) / maxDelta + (t.adhesive.toLowerCase() === own.adhesive.toLowerCase() ? 0 : 0.15)}))
    .sort((a,b) => a.score-b.score || a.tape.brand.localeCompare(b.tape.brand) || a.tape.number.localeCompare(b.tape.number))
  const counts = new Map()
  return list.filter(({tape:t}) => {const n = counts.get(t.brand)||0; if (n>=5) return false; counts.set(t.brand,n+1); return true}).slice(0,15)
}
