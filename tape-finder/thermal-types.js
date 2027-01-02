export const THERMAL_TYPES={
  'thermal-conductive':[
    {id:'transfer',name:'Adhesive transfer tapes'},
    {id:'adhesive',name:'Thermal adhesive tapes'},
    {id:'silicone',name:'Silicone pads / sheets'},
    {id:'silicone-free',name:'Silicone-free pads / sheets'},
    {id:'phase-change',name:'Phase-change materials'},
    {id:'other-pad',name:'Other gap pads / thermal sheets'}
  ],
  'thermal-insulating':[
    {id:'aerogel',name:'Aerogel tapes / sheets'},
    {id:'insulation-foam',name:'Thermal insulation foams'},
    {id:'mica-fibre',name:'Mica / ceramic fibre sheets'},
    {id:'panel',name:'Microporous insulation panels'},
    {id:'barrier',name:'Other thermal barriers'}
  ],
  'thermal-spreading':[{id:'graphite',name:'Graphite heat spreaders'}]
}
export const isThermal=r=>r.family?.startsWith('thermal-')
const thermalFamily=r=>r.thermalFunction==='conductive'?'thermal-conductive':r.thermalFunction==='insulating'?'thermal-insulating':'thermal-spreading'
function thermalCategory(r){
  const form=r.form.toLowerCase()
  if(r.thermalFunction==='heat spreading')return 'graphite'
  if(r.thermalFunction==='insulating'){
    if(form.includes('aerogel'))return 'aerogel'
    if(/foam/.test(form))return 'insulation-foam'
    if(/mica|fibre|fiber/.test(form))return 'mica-fibre'
    if(/panel/.test(form))return 'panel'
    return 'barrier'
  }
  if(form.includes('transfer tape'))return 'transfer'
  if(form.includes('tape'))return 'adhesive'
  if(form.includes('phase-change'))return 'phase-change'
  if(form.includes('silicone-free')||form.includes('aligned graphite'))return 'silicone-free'
  if(form.includes('silicone')&&!form.includes('base to confirm'))return 'silicone'
  return 'other-pad'
}
export function thermalSide(r){
  const a=r.attachment??'',g=r.attachmentGroup
  if(/^double-sided/i.test(a))return 2
  if(g==='pad or sheet with PSA on one side'||/^single-sided adhesive/i.test(a))return 1
  if(g==='natural tack, no PSA')return 3
  if(g==='pad or sheet, PSA version available'||/adhesive on request/i.test(a))return 5
  if(g==='not tacky')return 4
  return 6
}
export function thermalRows(raw){
  const groups=new Map(), codes=new Set()
  for(const r of raw){
    const id=r.brand+':'+r.family,code=r.brand+':'+r.grade
    if(!r.brand||!r.grade||!r.family||!['conductive','insulating','heat spreading'].includes(r.thermalFunction)||!Number.isFinite(r.thermalConductivityWmK)||r.thermalConductivityWmK<=0||!r.thicknessMm?.length||!r.thicknessMm.every(n=>Number.isFinite(n)&&n>0)||!r.source?.startsWith('https://')||codes.has(code))throw new Error('Invalid or duplicate thermal product: '+code)
    codes.add(code)
    const v={...r,manufacturer:r.brand,family:thermalFamily(r),category:thermalCategory(r),sides:thermalSide(r),record_type:'grade',carrier:r.form,adhesive:r.attachment,thickness_mm:r.thicknessIsRange?[]:r.thicknessMm,thickness_range_mm:r.thicknessIsRange?r.thicknessMm:null,dataNote:r.note,thermalId:id}
    if(!groups.has(id))groups.set(id,[])
    const vs=groups.get(id)
    if(vs.some(x=>x.family!==v.family||x.category!==v.category||x.sides!==v.sides))throw new Error('Inconsistent thermal family: '+id)
    vs.push(v)
  }
  return [...groups.values()].map(variants=>{
    const v=variants[0]
    const aliases=[...new Set(variants.flatMap(x=>[x.grade,...(x.aliases??[]).map(a=>typeof a==='string'?a:a.grade)]).filter(x=>x&&x!==v.grade))]
    return {...v,aliases,variants}
  })
}
export function thermalVariant(row,typed){
  if(!isThermal(row))return row
  const normalize=s=>String(s??'').trim().toUpperCase().replace(/[\s\-‐‑–—]/g,'')
  const t=normalize(typed), maker=normalize(row.manufacturer)
  const v=row.variants.find(x=>[x.grade,...(x.aliases??[]).map(a=>typeof a==='string'?a:a.grade)].some(a=>normalize(a)===t||maker+normalize(a)===t))
  return v?{...row,...v,aliases:row.aliases,variants:row.variants}:row
}
