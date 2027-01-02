export const TRANSFER_TYPES = [
  {id:'pure-acrylic',name:'Pure acrylic'},
  {id:'modified-acrylic',name:'Modified acrylic'},
  {id:'acrylic-unspecified',name:'Acrylic (subtype not stated)'},
  {id:'rubber',name:'Rubber / resin'},
  {id:'silicone',name:'Silicone'},
  {id:'specialty',name:'Specialty / other'},
  {id:'not-stated',name:'Adhesive not stated'}
]
export const transferCategory=r=>{
  const a=(r.adhesive??'').toLowerCase()
  if(!a)return 'not-stated'
  if(/silicone/.test(a))return 'silicone'
  if(/rubber/.test(a))return 'rubber'
  if(/pure acrylic|pure dispersion acrylic/.test(a))return 'pure-acrylic'
  if(/modified|tackified|300lse|lse427/.test(a))return 'modified-acrylic'
  if(/acrylic|acrylate/.test(a))return 'acrylic-unspecified'
  return 'specialty'
}
export function transferRows(raw){
  const keys=new Set()
  return raw.map(r=>{
    const key=r.brand.toLowerCase()+':'+r.grade.toUpperCase().replace(/[^A-Z0-9]/g,'')
    if(!r.brand||!r.grade||r.backing!=='none'||r.sides!==2||!r.sourceUrl?.startsWith('https://')||keys.has(key)||!(r.thicknessUm===null||Number.isFinite(r.thicknessUm)&&r.thicknessUm>0))throw Error('Invalid transfer grade: '+key)
    keys.add(key)
    return {...r,family:'transfer',category:transferCategory(r),manufacturer:r.brand,carrier:'Carrierless',record_type:'grade',source:r.sourceUrl,thickness_mm:r.thicknessUm==null?[]:[r.thicknessUm/1000]}
  })
}
