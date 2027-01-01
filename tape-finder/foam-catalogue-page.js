import { FOAM_TYPES, filterFoam, foamType } from './foam-types.js'
import { FOAM_ROWS } from './foam-catalogue-data.js'
const $ = id=> document.getElementById(id)
const tabs = [...document.querySelectorAll('[data-foam-category]')]
const panel = $('foam-catalogue')
const legacy = $('tf-form')
const legacyResult = $('tf-result')
const type = $('tf-type')
const brand = $('fc-brand')
const sides = $('fc-sides')
const sideField = $('fc-side-field')
const query = $('fc-query')
const results = $('fc-results')
const count = $('fc-count')
const selection = $('fc-comparison')
let category = ''
let selected = []
const key = r=>r.manufacturer+':'+r.grade
const display = v=>v===null||v===undefined||v===''?'Not stated':String(v)
const thick = r=>r.thickness_mm.length ? r.thickness_mm.join(', ')+' mm' :
  r.thickness_range_mm ? r.thickness_range_mm.join('–')+' mm (range)' : 'Not stated'
const sideText = r=>r.sides===1?'Single-sided':'Double-sided'
function el(tag,props={},...children) {
  const n=document.createElement(tag)
  for(const [k,v] of Object.entries(props)) {
    if(k==='class') n.className=v
    else if(k.startsWith('on')) n.addEventListener(k.slice(2),v)
    else n.setAttribute(k,v)
  }
  n.append(...children.filter(c=>c!==null))
  return n
}
const source=r=>el('a',{href:r.source,target:'_blank',rel:'noopener noreferrer'},'Manufacturer source')
const val=(v,unit)=>v==null?'Not stated':v+' '+unit
function compare(){
  selection.replaceChildren()
  $('fc-selection-count').textContent=selected.length+' of 3 selected'
  if(!selected.length) return
  const rows=[
    ['Foam carrier',r=>r.carrier],['Adhesive sides',sideText],
    ['Thickness as reported',thick],['Adhesive chemistry',r=>display(r.adhesive)],
    ['Colour',r=>display(r.color)],['Record type',r=>r.record_type==='series'?'Product series':'Named grade'],
    ['Density',r=>val(r.density_kg_m3,'kg/m³')],
    ['Long-term temperature',r=>val(r.temp_long_c,'°C')],
    ['Short-term temperature',r=>val(r.temp_short_c,'°C')],
    ['Service temperature',r=>r.service_temp_min_c!=null&&r.service_temp_max_c!=null?r.service_temp_min_c+' to '+r.service_temp_max_c+' °C':'Not stated'],
    ['Compression to seal',r=>val(r.compression_to_seal_pct,'%')],
    ['Peel (as published)',r=>r.peel?[r.peel.value,r.peel.unit,r.peel.angle==null?'':r.peel.angle+'°',r.peel.substrate??'',r.peel.speed_mm_min==null?'':r.peel.speed_mm_min+' mm/min',r.peel.temperature_c==null?'':r.peel.temperature_c+' °C'].filter(x=>x!=='').join(' '):'Not stated'],
    ['Application',r=>display(r.application)],['Source',source],
  ]
  selection.append(el('div',{class:'tf-card'},
    el('div',{class:'tf-head'},el('h3',{},'Selected products'),el('button',{type:'button',class:'tf-link',onclick:()=>{selected=[];render()}},'Clear selection')),
    el('p',{class:'tf-source'},'Published values may use different test conditions. This table does not establish equivalence.'),
    el('div',{class:'fc-scroll'},el('table',{},
      el('thead',{},el('tr',{},el('th',{scope:'col'},'Property'),...selected.map(r=>el('th',{scope:'col'},r.manufacturer+' '+r.grade)))),
      el('tbody',{},...rows.map(([label,get])=>el('tr',{},el('th',{scope:'row'},label),...selected.map(r=>el('td',{},get(r))))))))))
}
function render(){
  const needle=query.value.trim().toLowerCase()
  const rows=filterFoam(FOAM_ROWS,{category,brand:brand.value,sides:sides.value})
    .filter(r=>r.grade.toLowerCase().includes(needle))
    .sort((a,b)=>a.manufacturer.localeCompare(b.manufacturer)||a.grade.localeCompare(b.grade,undefined,{numeric:true}))
  count.textContent=rows.length+' entries · '+rows.filter(r=>r.record_type==='grade').length+' named grades · '+rows.filter(r=>r.record_type==='series').length+' product series'
  results.replaceChildren()
  if(!rows.length) results.append(el('p',{class:'tf-none'},'No entries match the selected filters.'))
  else{
    const body=el('tbody',{},...rows.map(r=>{
      const checked=selected.some(x=>key(x)===key(r))
      const box=el('input',{type:'checkbox','aria-label':'Compare '+r.manufacturer+' '+r.grade,onchange:()=>{
        if(box.checked&&selected.length<3) selected.push(r)
        else selected=selected.filter(x=>key(x)!==key(r))
        render()
        ;[...results.querySelectorAll('input[type=checkbox]')].find(x=>x.getAttribute('aria-label')===box.getAttribute('aria-label'))?.focus()
      }})
      box.checked=checked
      box.disabled=!checked&&selected.length>=3
      return el('tr',{},el('td',{},box),el('th',{scope:'row'},r.manufacturer+' '+r.grade,
        r.record_type==='series'?el('small',{class:'fc-series'},'Product series'):null),
        el('td',{},r.carrier),el('td',{},sideText(r)),el('td',{},thick(r)),el('td',{},display(r.adhesive)),
        el('td',{},source(r)))
    }))
    results.append(el('div',{class:'fc-scroll'},el('table',{class:'fc-table'},
      el('thead',{},el('tr',{},...['Compare','Manufacturer / grade','Foam','Sides','Thickness','Adhesive','Source'].map(v=>el('th',{scope:'col'},v)))),body)))
  }
  compare()
}
function updateBrands(){
  const previous=brand.value
  const names=[...new Set(filterFoam(FOAM_ROWS,{category,sides:sides.value}).map(r=>r.manufacturer))].sort()
  brand.replaceChildren(el('option',{value:''},'All manufacturers'),...names.map(n=>el('option',{value:n},n)))
  brand.value=names.includes(previous)?previous:''
}
function clearFilters(){sides.value='';brand.value='';query.value='';updateBrands()}
function mark(id){tabs.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.foamCategory===id)))}
function openCategory(id,updateUrl=true){
  const legacyMode=id==='acrylic-foam'||id==='pet-film'
  if(legacyMode){
    category=''
    panel.hidden=true
    legacy.hidden=false
    legacyResult.hidden=false
    mark(id)
    if(updateUrl&&type.value!==id){type.value=id;type.dispatchEvent(new Event('change'))}
    else if(updateUrl&&new URLSearchParams(location.search).has('foam')) history.replaceState(null,'',id==='pet-film'?'?type=pet-film':location.pathname)
    return
  }
  const info=FOAM_TYPES.find(t=>t.id===id)
  if(!info)return
  category=id
  mark(id)
  panel.hidden=false
  legacy.hidden=true
  legacyResult.hidden=true
  $('fc-title').textContent=info.name
  selected=[]
  const sideOptions=new Set(FOAM_ROWS.filter(r=>foamType(r)===id).map(r=>r.sides))
  sideField.hidden=sideOptions.size<2
  clearFilters()
  if(updateUrl) history.replaceState(null,'','?foam='+encodeURIComponent(id))
  render()
}
tabs.forEach(b=>b.addEventListener('click',()=>openCategory(b.dataset.foamCategory)))
type.addEventListener('change',()=>mark(type.value))
for(const field of [brand,query]) field.addEventListener('input',render)
sides.addEventListener('change',()=>{selected=[];updateBrands();render()})
$('fc-reset').addEventListener('click',()=>{clearFilters();render()})
const params=new URLSearchParams(location.search)
const initial=params.get('foam')
openCategory(FOAM_TYPES.some(t=>t.id===initial)?initial:type.value,false)
