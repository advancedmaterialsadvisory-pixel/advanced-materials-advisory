// The same category definitions are used by the static builder and browser.
export const FOAM_TYPES = [
  { id: 'pe', name: 'PE / XLPE foam', carriers: ['PE', 'XLPE'] },
  { id: 'po', name: 'Polyolefin foam', carriers: ['PO'] },
  { id: 'pu', name: 'PU / PUR foam', carriers: ['PU'] },
  { id: 'pvc', name: 'PVC foam', carriers: ['PVC'] },
  { id: 'eva', name: 'EVA foam', carriers: ['EVA'] },
  { id: 'epdm', name: 'EPDM foam', carriers: ['EPDM'] },
  { id: 'cr', name: 'Neoprene / CR foam', carriers: ['CR (neoprene)'] },
  { id: 'silicone', name: 'Silicone foam / sponge', carriers: ['Silicone foam','Silicone sponge','Silicone sponge (glass reinforced)'] },
  { id: 'hybrid', name: 'Hybrid foam', carriers: ['PE/EVA'] },
  { id: 'unclassified', name: 'Carrier not yet confirmed', carriers: ['Foam polymer unconfirmed'] },
]
export function foamType(row) {
  return FOAM_TYPES.find(t => t.carriers.includes(row.carrier))?.id
}
export function validateFoamRows(rows) {
  const keys = new Set()
  for (const r of rows) {
    const key = r.manufacturer + ':' + r.grade
    if (!r.manufacturer || !r.grade || keys.has(key) || !foamType(r) ||
        ![1,2].includes(r.sides) || !['grade','series'].includes(r.record_type) ||
        !Array.isArray(r.thickness_mm) || !r.thickness_mm.every(v=>Number.isFinite(v)&&v>0) ||
        !r.source?.startsWith('https://')) throw new Error('Invalid foam catalogue row: '+key)
    if (r.thickness_range_mm && (r.thickness_range_mm.length !== 2 ||
      !r.thickness_range_mm.every(v=>Number.isFinite(v)&&v>0) ||
      r.thickness_range_mm[0]>r.thickness_range_mm[1])) throw new Error('Invalid thickness range: '+key)
    keys.add(key)
  }
  return rows
}
export function filterFoam(rows,{category,brand='',sides='',query='',min=null,max=null}={}) {
  const needle = query.trim().toLowerCase()
  return rows.filter(r=>{
    if (category && foamType(r)!==category) return false
    if (brand && r.manufacturer!==brand) return false
    if (sides && r.sides!==Number(sides)) return false
    if (needle && ![r.manufacturer,r.grade,r.adhesive,r.carrier,r.color,r.application].some(v=>String(v??'').toLowerCase().includes(needle))) return false
    if (min===null && max===null) return true
    const lo=min??0, hi=max??Infinity
    return r.thickness_mm.some(v=>v>=lo && v<=hi) ||
      Boolean(r.thickness_range_mm && r.thickness_range_mm[1]>=lo && r.thickness_range_mm[0]<=hi)
  })
}
