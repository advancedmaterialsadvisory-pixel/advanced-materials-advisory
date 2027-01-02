import { FOAM_TYPES, foamType } from './foam-types.js'
import { FOAM_ROWS } from './foam-catalogue-data.js'
import { NONWOVEN_ROWS } from './nonwoven-catalogue-data.js'
import { FILM_ROWS } from './film-catalogue-data.js'
import { BRANDS, TAPES } from './tapes.js'
import { PET_BRANDS, PET_TAPES } from './pet-data.js'

const $ = id=> document.getElementById(id)
const family=$('tf-family'), brand=$('tf-select-brand'), grade=$('tf-select-grade'), search=$('tf-search')
const sideButtons=[...document.querySelectorAll('[data-side]')], materialSection=$('tf-material-section'), materials=$('tf-materials')
const legacyForm=$('tf-form'), legacyResult=$('tf-result'), legacyType=$('tf-type'), legacyBrand=$('tf-brand'), legacyNumber=$('tf-number')
const panel=$('foam-catalogue'), results=$('fc-results'), selection=$('fc-comparison'), count=$('fc-count')
const types={nonwoven:[{id:'Tissue',name:'Cellulose / tissue'},{id:'PET',name:'PET / polyester fleece'},{id:'PE',name:'PE nonwoven'},{id:'PU',name:'PU nonwoven'},{id:'Rayon',name:'Rayon / viscose'},{id:'Conductive',name:'Conductive nonwoven'},{id:'Other',name:'Other / unspecified'}],foam:[{id:'acrylic-foam',name:'Acrylic foam (VHB type)'},...FOAM_TYPES],film:['PET','PP','PE','PVC','PI','PO','PTFE','PU','UHMW-PE','PPS','PA','FEP','ETFE','TPE'].map(id=>({id,name:id+' film'}))}
const legacy = [
  ...TAPES.filter(r=>!r.notFoam).map(r=>({family:'foam',category:'acrylic-foam',sides:2,manufacturer:BRANDS.find(b=>b.id===r.brand).name,grade:r.number,aliases:r.aliases??[],brandId:r.brand,record_type:'grade',legacyType:'acrylic-foam'})),
  ...PET_TAPES.map(r=>({family:'film',category:'PET',sides:2,manufacturer:PET_BRANDS.find(b=>b.id===r.brand).name,grade:r.number,brandId:r.brand,record_type:'grade',legacyType:'pet-film'}))
]
const rows=[...legacy,
  ...FOAM_ROWS.map(r=>({...r,family:'foam',category:foamType(r)})),
  ...NONWOVEN_ROWS.map(r=>({...r,family:'nonwoven',category:r.backingCategory,carrier:r.backing,manufacturer:r.brand,record_type:'grade',source:r.sourceUrl,thickness_mm:r.thicknessUm==null?[]:[r.thicknessUm/1000]})),
  ...FILM_ROWS.map(r=>({...r,family:'film',category:r.backing,carrier:r.backingDetail||r.backing,manufacturer:r.brand,record_type:r.kind,thickness_mm:r.thicknessUm==null?[]:[r.thicknessUm/1000]}))
]
let side=null, category='', selected=[], reference=null
const cmp=(a,b)=>a.localeCompare(b,undefined,{numeric:true,sensitivity:'base'})
const key=r=>r.manufacturer+':'+r.grade
const display=v=>v==null||v===''?'Not stated':String(v)
const thick=r=>r.thickness_mm?.length?r.thickness_mm.join(', ')+' mm':r.thickness_range_mm?r.thickness_range_mm.join('–')+' mm (range)':'Not stated'
const sideText=r=>r.sides===1?'Single-sided':'Double-sided'
const pool=()=>rows.filter(r=>r.family===family.value&&r.sides===side&&(!category||r.category===category))
const named=()=>pool().filter(r=>r.record_type==='grade')
const gradeNames=r=>[r.grade,...(r.aliases??[]).map(a=>typeof a==='string'?a:a.grade).filter(Boolean)]
const gradesFor=maker=>[...new Set(named().filter(r=>r.manufacturer===maker).flatMap(gradeNames))].sort(cmp)
function el(tag,props={},...children){
  const n=document.createElement(tag)
  for(const [k,v] of Object.entries(props)){if(k==='class')n.className=v;else if(k.startsWith('on'))n.addEventListener(k.slice(2),v);else n.setAttribute(k,v)}
  n.append(...children.filter(c=>c!==null));return n
}
const source=r=>r.source?.startsWith('https://')?el('div',{},el('a',{href:r.source,target:'_blank',rel:'noopener noreferrer'},'Manufacturer source'),...Object.entries(r.fieldSources??{}).filter(([k,v])=>v?.startsWith('https://')&&v!==r.source).map(([k,v])=>el('div',{},el('a',{href:v,target:'_blank',rel:'noopener noreferrer'},({thicknessUm:'Thickness',peelPublished:'Peel',temperaturePublished:'Temperature',shearPublished:'Shear',dataNote:'Notes',adhesive:'Adhesive',backing:'Backing'})[k]??k)))):'Not stated'
const val=(v,unit)=>v==null?'Not stated':v+' '+unit
function fill(field,values,label){
  field.replaceChildren(el('option',{value:''},label),...values.map(v=>el('option',{value:v},v)))
  field.disabled=!values.length
  field.value=''
}
function clearResult(){legacyResult.replaceChildren();legacyResult.hidden=true;panel.hidden=true;selected=[];reference=null}
const status=$('tf-selector-status'), suggestions=$('tf-grade-suggestions')
const exactKey=s=>String(s??'').trim().toUpperCase()
const looseKey=s=>exactKey(s).replace(/[\s\-‐‑–—]/g,'')
function updateGradeInput(){
  const names=gradesFor(brand.value)
  suggestions.replaceChildren(...names.map(v=>el('option',{value:v})))
  grade.disabled=!brand.value||!names.length
  grade.value=''
  search.disabled=true
  status.textContent=grade.disabled?'Select a brand to enter a tape number.':'Type the tape number, or choose a suggestion.'
}
function resetBrands(){
  fill(brand,[],'Select brand');updateGradeInput();clearResult()
  status.textContent='Choose product type and construction to select a brand.'
}
function refreshBrands(keep=''){
  fill(brand,[...new Set(named().map(r=>r.manufacturer))].sort(cmp),'Select brand')
  if([...brand.options].some(o=>o.value===keep))brand.value=keep
  updateGradeInput();clearResult()
  if(brand.disabled)status.textContent='No brands found for this combination.'
}
function setSide(n){side=n;sideButtons.forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.side)===side)))}
function renderMaterials(){
  category='';resetBrands();materials.replaceChildren()
  materialSection.hidden=!(family.value&&side)
  if(materialSection.hidden)return
  const options=(types[family.value]??[]).map(t=>({...t,count:rows.filter(r=>r.family===family.value&&r.sides===side&&r.category===t.id&&r.record_type==='grade').length})).filter(t=>t.count>0)
  $('tf-new-notice').hidden=options.length>0
  if(family.value==='nonwoven'&&options.length)materials.append(el('button',{type:'button','data-type':'','aria-pressed':'true',onclick:()=>{category='';[...materials.children].forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.type==='')));refreshBrands(brand.value);history.replaceState(null,'',location.pathname)}},el('strong',{},'All backings'),el('small',{},options.reduce((n,t)=>n+t.count,0)+' grades')))
  for(const t of options){
    const b=el('button',{type:'button','data-type':t.id,'aria-pressed':'false',onclick:()=>{if(category===t.id){category='';[...materials.children].forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.type==='')));refreshBrands(brand.value)}else setCategory(t.id);history.replaceState(null,'',location.pathname)}},el('strong',{},t.name),el('small',{},t.count+' grades'))
    materials.append(b)
  }
  refreshBrands()
}
function setCategory(id){
  if(![...materials.children].some(b=>b.dataset.type===id))return
  const previous=brand.value
  category=id
  ;[...materials.children].forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.type===id)))
  refreshBrands(previous)
}
function setBrand(value){
  brand.value=value
  updateGradeInput();clearResult()
}
function setGrade(value){grade.value=value??'';search.disabled=grade.disabled||!grade.value.trim();status.textContent=grade.disabled?'Select a brand first.':'Type the tape number, or choose a suggestion.';clearResult()}
family.addEventListener('change',()=>{renderMaterials();history.replaceState(null,'',location.pathname)})
sideButtons.forEach(b=>b.addEventListener('click',()=>{setSide(Number(b.dataset.side));renderMaterials();history.replaceState(null,'',location.pathname)}))
brand.addEventListener('change',()=>setBrand(brand.value))
grade.addEventListener('input',()=>setGrade(grade.value))
grade.addEventListener('keydown',e=>{if(e.key==='Enter'&&!search.disabled){e.preventDefault();runSearch()}})
function compare(){
  selection.replaceChildren()
  $('fc-selection-count').textContent=selected.length+' of 3 selected'
  if(!selected.length)return
  const properties=[
    ['Backing',r=>display(r.carrier)],['Construction',sideText],
    ['Thickness as reported',thick],['Adhesive',r=>display(r.adhesive)],['Colour',r=>display(r.color)],
    ['Density',r=>val(r.density_kg_m3,'kg/m³')],['Long-term temperature',r=>val(r.temp_long_c,'°C')],['Short-term temperature',r=>val(r.temp_short_c,'°C')],
    ['Other temperature data',r=>r.temperaturePublished??(r.service_temp_min_c!=null&&r.service_temp_max_c!=null?r.service_temp_min_c+' to '+r.service_temp_max_c+' °C':'Not stated')],
    ['Compression to seal',r=>val(r.compression_to_seal_pct,'%')],
    ['Peel as published',r=>r.peelPublished??(r.peel?[r.peel.value,r.peel.unit,r.peel.angle==null?'':r.peel.angle+'°',r.peel.substrate??'',r.peel.speed_mm_min==null?'':r.peel.speed_mm_min+' mm/min',r.peel.temperature_c==null?'':r.peel.temperature_c+' °C'].filter(x=>x!=='').join(' '):'Not stated')],
    ['Shear as published',r=>display(r.shearPublished)],['Product group',r=>display(r.group)],['Application',r=>display(r.application)],['Notes',r=>display(r.dataNote)],['Source',source]
  ]
  selection.append(el('div',{class:'tf-card'},
    el('div',{class:'tf-head'},el('h3',{},'Selected products'),el('button',{type:'button',class:'tf-link',onclick:()=>{selected=reference?[reference]:[];renderCatalogue()}},'Clear alternatives')),
    el('p',{class:'tf-source'},'Published values may have different test conditions. This table does not establish equivalence.'),
    el('div',{class:'fc-scroll'},el('table',{},el('thead',{},el('tr',{},el('th',{scope:'col'},'Property'),...selected.map(r=>el('th',{scope:'col'},r.manufacturer+' '+r.grade)))),el('tbody',{},...properties.map(([label,get])=>el('tr',{},el('th',{scope:'row'},label),...selected.map(r=>el('td',{},get(r))))))))))
}
function renderCatalogue(){
  const candidates=pool().filter(r=>!reference||(key(r)!==key(reference)&&(reference.family!=='nonwoven'||r.group===reference.group))).sort((a,b)=>cmp(a.manufacturer,b.manufacturer)||cmp(a.grade,b.grade))
  count.textContent=candidates.length+' other catalogue entries · '+candidates.filter(r=>r.record_type==='grade').length+' named grades · '+candidates.filter(r=>r.record_type==='series').length+' product series'
  results.replaceChildren()
  if(!candidates.length)results.append(el('p',{class:'tf-none'},'No other catalogue entries for this backing and construction.'))
  else{
    const body=el('tbody',{},...candidates.map(r=>{
      const checked=selected.some(x=>key(x)===key(r))
      const box=el('input',{type:'checkbox','aria-label':'Compare '+r.manufacturer+' '+r.grade,onchange:()=>{
        if(box.checked&&selected.length<3)selected.push(r)
        else selected=selected.filter(x=>key(x)!==key(r))
        renderCatalogue()
        ;[...results.querySelectorAll('input[type=checkbox]')].find(x=>x.getAttribute('aria-label')===box.getAttribute('aria-label'))?.focus()
      }})
      box.checked=checked;box.disabled=!checked&&selected.length>=3
      return el('tr',{},el('td',{},box),el('th',{scope:'row'},r.manufacturer+' '+r.grade,r.record_type==='series'?el('small',{class:'fc-series'},'Product series'):null,r.aliases?.length?el('small',{class:'fc-series'},'Variants: '+r.aliases.map(a=>typeof a==='string'?a:a.grade).join(', ')):null),el('td',{},display(r.carrier)),el('td',{},sideText(r)),el('td',{},thick(r)),el('td',{},display(r.adhesive)),el('td',{},source(r)))
    }))
    results.append(el('div',{class:'fc-scroll'},el('table',{class:'fc-table'},el('thead',{},el('tr',{},...['Compare','Manufacturer / grade','Backing','Sides','Thickness','Adhesive','Source'].map(v=>el('th',{scope:'col'},v)))),body)))
  }
  compare()
}
function runSearch(){
  const typed=grade.value.trim()
  const available=named().filter(r=>r.manufacturer===brand.value)
  let matches=available.filter(r=>exactKey(r.grade)===exactKey(typed))
  if(!matches.length)matches=available.filter(r=>gradeNames(r).some(n=>exactKey(n)===exactKey(typed)))
  if(!matches.length)matches=available.filter(r=>gradeNames(r).some(n=>looseKey(n)===looseKey(typed)))
  if(matches.length!==1){
    const near=gradesFor(brand.value).filter(n=>looseKey(n).includes(looseKey(typed))).slice(0,6)
    status.textContent=matches.length>1?'Several grades match. Choose the backing material to narrow your search.':('Tape number not found for this brand and selection.'+(near.length?' Did you mean: '+near.join(', ')+'?':' Check the product number or try another backing.'))
    return
  }
  const own=matches[0]
  if(!category){setCategory(own.category);setBrand(own.manufacturer);setGrade(typed)}
  clearResult()
  status.textContent='Showing '+own.manufacturer+' '+own.grade+'.'
  if(own.legacyType){
    legacyResult.hidden=false
    if(legacyType.value!==own.legacyType){legacyType.value=own.legacyType;legacyType.dispatchEvent(new Event('change'))}
    legacyBrand.value=own.brandId;legacyNumber.value=own.grade
    legacyForm.dispatchEvent(new Event('submit',{cancelable:true}))
  }else{
    reference=own;selected=[own];panel.hidden=false
    $('fc-title').textContent=own.manufacturer+' '+own.grade+' – catalogue comparison'
    history.replaceState(null,'','?'+new URLSearchParams({catalogue:family.value,side:String(side),backing:category,maker:brand.value,grade:grade.value}))
    renderCatalogue()
  }
}
search.addEventListener('click',runSearch)
document.addEventListener('tf-reference-selected',e=>{
  const r=legacy.find(x=>x.legacyType===e.detail.type&&x.brandId===e.detail.brand&&x.grade===e.detail.grade)
  if(!r)return
  if(family.value!==r.family||side!==r.sides||category!==r.category){family.value=r.family;setSide(r.sides);renderMaterials();setCategory(r.category)}
  if(brand.value!==r.manufacturer){
    brand.value=r.manufacturer
    updateGradeInput()
  }
  grade.value=r.grade;search.disabled=false;status.textContent='Showing '+r.manufacturer+' '+r.grade+'.';legacyResult.hidden=false
})
const params=new URLSearchParams(location.search)
if(params.has('catalogue')){
  family.value=params.get('catalogue');setSide(Number(params.get('side')));renderMaterials();setCategory(params.get('backing'));setBrand(params.get('maker')==='3M / Solventum'?'Solventum':params.get('maker'));setGrade(params.get('grade'));if(!search.disabled)runSearch()
}else if(params.has('foam')){
  const id=params.get('foam');family.value='foam';setSide(rows.some(r=>r.family==='foam'&&r.category===id&&r.sides===2)?2:1);renderMaterials();setCategory(id)
}else if(params.has('type')||params.has('brand')||params.has('tape')){
  const isPet=params.get('type')==='pet-film'
  family.value=isPet?'film':'foam';setSide(2);renderMaterials();setCategory(isPet?'PET':'acrylic-foam')
  const own=legacy.find(r=>r.legacyType===(isPet?'pet-film':'acrylic-foam')&&r.brandId===params.get('brand')&&r.grade===params.get('tape'))
  if(own){setBrand(own.manufacturer);setGrade(own.grade);runSearch()}
  else{const b=legacy.find(r=>r.legacyType===(isPet?'pet-film':'acrylic-foam')&&r.brandId===params.get('brand'));if(b)setBrand(b.manufacturer)}
}else{renderMaterials()}
