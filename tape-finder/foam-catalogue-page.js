import { FOAM_TYPES, foamType } from './foam-types.js'
import { FOAM_ROWS } from './foam-catalogue-data.js'
import { NONWOVEN_ROWS } from './nonwoven-catalogue-data.js'
import { FILM_ROWS } from './film-catalogue-data.js'
import { TRANSFER_ROWS } from './transfer-catalogue-data.js'
import { TRANSFER_TYPES } from './transfer-types.js'
import { THERMAL_ROWS } from './thermal-catalogue-data.js'
import { THERMAL_TYPES, isThermal, thermalVariant } from './thermal-types.js'
import { BRANDS, TAPES } from './tapes.js'
import { PET_BRANDS, PET_TAPES } from './pet-data.js'

const $ = id=> document.getElementById(id)
const family=$('tf-family'), brand=$('tf-select-brand'), grade=$('tf-select-grade'), search=$('tf-search')
const sideButtons=[...document.querySelectorAll('[data-side]')], materialSection=$('tf-material-section'), materials=$('tf-materials')
const legacyForm=$('tf-form'), legacyResult=$('tf-result'), legacyType=$('tf-type'), legacyBrand=$('tf-brand'), legacyNumber=$('tf-number')
const panel=$('foam-catalogue'), results=$('fc-results'), selection=$('fc-comparison'), count=$('fc-count')
const types={...THERMAL_TYPES,transfer:TRANSFER_TYPES,nonwoven:[{id:'Tissue',name:'Tissue / nonwoven (fibre not stated)'},{id:'PET',name:'PET / polyester fleece'},{id:'PE',name:'PE nonwoven'},{id:'PU',name:'PU nonwoven'},{id:'Rayon',name:'Rayon / viscose'},{id:'Conductive',name:'Conductive nonwoven'}],foam:[{id:'acrylic-foam',name:'Acrylic foam (VHB type)'},...FOAM_TYPES],film:['PET','PP','PE','PVC','PI','PO','PTFE','PU','UHMW-PE','PPS','PA','FEP','ETFE','TPE'].map(id=>({id,name:id+' film'}))}
const canonicalMaker=name=>({'Coroplast Tape':'Coroplast','Crown Advanced Material':'Crown','DIC / DAITAC':'DIC','LINTEC':'Lintec','LINTEC Adwill':'Lintec','Scapa (Mativ)':'Scapa','Teraoka Seisakusho':'Teraoka','3M / Solventum':'Solventum'}[name]??name)
const legacy = [
  ...TAPES.filter(r=>!r.notFoam).map(r=>({family:'foam',category:'acrylic-foam',sides:2,manufacturer:BRANDS.find(b=>b.id===r.brand).name,grade:r.number,aliases:r.aliases??[],brandId:r.brand,record_type:'grade',legacyType:'acrylic-foam'})),
  ...PET_TAPES.map(r=>({family:'film',category:'PET',sides:2,manufacturer:PET_BRANDS.find(b=>b.id===r.brand).name,grade:r.number,brandId:r.brand,record_type:'grade',legacyType:'pet-film'}))
]
const rows=[...legacy,
  ...FOAM_ROWS.map(r=>({...r,family:'foam',category:foamType(r)})),
  ...NONWOVEN_ROWS.map(r=>({...r,family:'nonwoven',category:r.backingCategory,carrier:r.backing,manufacturer:r.brand,record_type:'grade',source:r.sourceUrl,thickness_mm:r.thicknessUm==null?[]:[r.thicknessUm/1000]})),
  ...FILM_ROWS.map(r=>({...r,family:'film',category:r.backing,carrier:r.backingDetail||r.backing,manufacturer:r.brand,record_type:r.kind,thickness_mm:r.thicknessUm==null?[]:[r.thicknessUm/1000]})),
  ...THERMAL_ROWS,
  ...TRANSFER_ROWS
].map(r=>({...r,manufacturer:canonicalMaker(r.manufacturer)}))
legacy.forEach(r=>{r.manufacturer=canonicalMaker(r.manufacturer)})
let side=null, category='', materialFamily='', selected=[], reference=null
let filterOrder=[]
const cmp=(a,b)=>a.localeCompare(b,undefined,{numeric:true,sensitivity:'base'})
const key=r=>r.thermalId??(r.manufacturer+':'+r.grade)
const publicNote=v=>typeof v==='string'?(/^verify$/i.test(v.trim())?'Not stated':v.replace(/(?:On hold in checkpoint\s+\d+;\s*|verify TDS(?: and regional variants)?\.?|(?:full|technical) review pending\.?|resolve\.?|Show both with their methods\.?)/gi,'').replace(/tack\/PSA distinction to verify/gi,'tack or PSA not specified').replace(/verify tack/gi,'tack not stated').trim()):v
const display=v=>v==null||v===''?'Not stated':String(v)
const thick=r=>r.thickness_mm?.length?r.thickness_mm.join(', ')+' mm':r.thickness_range_mm?r.thickness_range_mm.join('–')+' mm (range)':'Not stated'
const sideText=r=>({1:'Single-sided',2:'Double-sided',3:'Naturally tacky',4:'Non-adhesive / non-tacky',5:'Optional PSA',6:'Not stated'})[r.sides]??'Not stated'
const conductivity=r=>r.conductivityRange?r.conductivityRange.join('–')+' W/m·K':val(r.thermalConductivityWmK,'W/m·K')
const pool=()=>rows.filter(r=>(!family.value||r.family===family.value)&&(!side||r.sides===side)&&(!category||(r.category===category&&r.family===materialFamily)))
const named=()=>pool().filter(r=>r.record_type==='grade')
const gradeNames=r=>[r.grade,...(r.aliases??[]).map(a=>typeof a==='string'?a:a.grade).filter(Boolean)]
const gradesFor=maker=>[...new Set(named().filter(r=>!maker||r.manufacturer===maker).flatMap(gradeNames))].sort(cmp)
function el(tag,props={},...children){
  const n=document.createElement(tag)
  for(const [k,v] of Object.entries(props)){if(k==='class')n.className=v;else if(k.startsWith('on'))n.addEventListener(k.slice(2),v);else n.setAttribute(k,v)}
  n.append(...children.filter(c=>c!==null));return n
}
const source=r=>r.source?.startsWith('https://')?el('div',{},el('a',{href:r.source,target:'_blank',rel:'noopener noreferrer'},'Manufacturer source'),...Object.entries(r.fieldSources??{}).filter(([k,v])=>v?.startsWith('https://')&&v!==r.source).map(([k,v])=>el('div',{},el('a',{href:v,target:'_blank',rel:'noopener noreferrer'},({thicknessUm:'Thickness',peelPublished:'Peel',temperaturePublished:'Temperature',shearPublished:'Shear',dataNote:'Notes',adhesive:'Adhesive',backing:'Backing'})[k]??k)))):'Not stated'
const val=(v,unit)=>v==null?'Not stated':v+' '+unit
function clearResult(){legacyResult.replaceChildren();legacyResult.hidden=true;panel.hidden=true;selected=[];reference=null; $('tf-grade-matches').replaceChildren()}
const status=$('tf-selector-status'), suggestions=$('tf-grade-suggestions')
const exactKey=s=>String(s??'').trim().toUpperCase()
const looseKey=s=>exactKey(s).replace(/[\s\-‐‑–—]/g,'')
const familyNames={foam:'Foam',film:'Film',nonwoven:'Nonwoven',transfer:'Transfer','thermal-conductive':'Thermally conductive','thermal-insulating':'Thermally insulating','thermal-spreading':'Heat spreading'}
const allBrands=[...new Set(rows.filter(r=>r.record_type==='grade').map(r=>r.manufacturer))].sort(cmp)
brand.replaceChildren(el('option',{value:''},'All brands'),...allBrands.map(v=>el('option',{value:v},v)))
brand.disabled=false;grade.disabled=false;materialSection.hidden=false
const controls={
  family:{get:()=>family.value,clear:()=>{family.value=''},match:r=>r.family===family.value,label:'product type'},
  side:{get:()=>side,clear:()=>{side=null},match:r=>r.sides===side,label:'construction'},
  material:{get:()=>category,clear:()=>{category='';materialFamily=''},match:r=>r.family===materialFamily&&r.category===category,label:'material / adhesive type'},
  brand:{get:()=>brand.value,clear:()=>{brand.value=''},match:r=>r.manufacturer===brand.value,label:'brand'}
}
const catalogueGrades=rows.filter(r=>r.record_type==='grade')
function reconcile(changed){
  filterOrder=[changed,...filterOrder.filter(x=>x!==changed),...Object.keys(controls).filter(x=>x!==changed&&!filterOrder.includes(x))]
  let compatible=catalogueGrades, cleared=[]
  for(const name of filterOrder){
    const c=controls[name]
    if(!c.get())continue
    const next=compatible.filter(c.match)
    if(next.length)compatible=next
    else{c.clear();cleared.push(c.label)}
  }
  return cleared
}
function showState(message=''){
  sideButtons.forEach(b=>{b.setAttribute('aria-pressed',String(Number(b.dataset.side)===side));b.hidden=Number(b.dataset.side)>2&&!!family.value&&!family.value.startsWith('thermal-')})
  renderMaterials()
  suggestions.replaceChildren(...gradesFor(brand.value).map(v=>el('option',{value:v})))
  search.disabled=!grade.value.trim()
  const n=named().filter(r=>!brand.value||r.manufacturer===brand.value).length
  $('tf-grade-count').textContent=n.toLocaleString('en-US')+(n===1?' matching product.':' matching products.')
  status.textContent=message
}
function changeFilter(which){
  const cleared=reconcile(which)
  clearResult()
  showState(cleared.length?'Adjusted '+cleared.join(', ')+' to match your latest choice. Type or search for a product number.':'')
  history.replaceState(null,'',location.pathname)
}
function renderMaterials(){
  materialSection.hidden=false
  materials.replaceChildren()
  const transfer=family.value==='transfer'
  $('tf-material-label').textContent=transfer?'Adhesive type (optional)':'Backing / material type (optional)'
  materials.setAttribute('aria-label',transfer?'Adhesive type':'Backing / material type')
  const groups=family.value?[family.value]:Object.keys(types)
  const options=groups.flatMap(f=>types[f].map(t=>({...t,f,count:catalogueGrades.filter(r=>r.family===f&&r.category===t.id).length}))).filter(t=>t.count>0)
  $('tf-new-notice').hidden=options.length>0
  materials.append(el('button',{type:'button','data-type':'','aria-pressed':String(!category),onclick:()=>{category='';materialFamily='';changeFilter('material')}},el('strong',{},transfer?'All adhesive types':'All backings / material types')))
  for(const t of options){
    const count=catalogueGrades.filter(r=>r.family===t.f&&r.category===t.id&&(!side||r.sides===side)&&(!brand.value||r.manufacturer===brand.value)).length
    const b=el('button',{type:'button','data-type':t.id,'data-family':t.f,'aria-pressed':String(category===t.id&&materialFamily===t.f),onclick:()=>{
      if(category===t.id&&materialFamily===t.f){category='';materialFamily=''}
      else{category=t.id;materialFamily=t.f;family.value=t.f}
      changeFilter('material')
    }},el('strong',{},t.name),el('small',{},(family.value?'':familyNames[t.f]+' · ')+count+' matching / '+t.count+' total'))
    materials.append(b)
  }
}
function selectReference(r,typed=r.grade){
  family.value=r.family;side=r.sides;category=r.category;materialFamily=r.family;brand.value=r.manufacturer;grade.value=typed
  filterOrder=['brand','material','side','family']
  clearResult();showState()
}
family.addEventListener('change',()=>changeFilter('family'))
sideButtons.forEach(b=>b.addEventListener('click',()=>{const n=Number(b.dataset.side);side=side===n?null:n;changeFilter('side')}))
brand.addEventListener('change',()=>changeFilter('brand'))
grade.addEventListener('input',()=>{clearResult();search.disabled=!grade.value.trim();status.textContent='Type a product number, or choose a suggestion.'})
grade.addEventListener('keydown',e=>{if(e.key==='Enter'&&!search.disabled){e.preventDefault();runSearch()}})
$('tf-clear-filters').addEventListener('click',()=>{Object.values(controls).forEach(c=>c.clear());grade.value='';filterOrder=[];clearResult();showState();history.replaceState(null,'',location.pathname)})
function compare(){
  selection.replaceChildren()
  $('fc-selection-count').textContent=selected.length+' of 3 selected'
  if(!selected.length)return
  const thermal=!!reference&&isThermal(reference)
  const properties=thermal?[
    ['Thermal function',r=>display(r.thermalFunction)],['Material / form',r=>display(r.form)],
    ['Attachment',r=>display(publicNote(r.attachment))],['Thickness as reported',thick],
    ['Thermal conductivity',conductivity],['Test method / direction / conditions',r=>display(r.conductivityMethod)],
    ['In-plane thermal conductivity',r=>val(r.inPlaneConductivityWmK,'W/m·K')],
    ['Thermal impedance / resistance as reported',r=>display(r.thermalImpedancePublished)],
    ['Electrical breakdown / electrical properties',r=>display(r.electricalBreakdownPublished)],
    ['Temperature data',r=>display(r.temperaturePublished)],
    ['Notes',r=>display(publicNote(r.note))],['Source',source]
  ]:[
    ['Backing',r=>display(r.carrier)],['Construction',sideText],
    ['Thickness as reported',thick],['Adhesive',r=>display(r.adhesive)],['Colour',r=>display(r.color)],
    ['Density',r=>val(r.density_kg_m3,'kg/m³')],['Long-term temperature',r=>val(r.temp_long_c,'°C')],['Short-term temperature',r=>val(r.temp_short_c,'°C')],
    ['Other temperature data',r=>r.temperaturePublished??(r.service_temp_min_c!=null&&r.service_temp_max_c!=null?r.service_temp_min_c+' to '+r.service_temp_max_c+' °C':'Not stated')],
    ['Compression to seal',r=>val(r.compression_to_seal_pct,'%')],
    ['Peel as published',r=>r.peelPublished??(r.peel?[r.peel.value,r.peel.unit,r.peel.angle==null?'':r.peel.angle+'°',r.peel.substrate??'',r.peel.speed_mm_min==null?'':r.peel.speed_mm_min+' mm/min',r.peel.temperature_c==null?'':r.peel.temperature_c+' °C'].filter(x=>x!=='').join(' '):'Not stated')],
    ['Shear as published',r=>display(r.shearPublished)],['Product group',r=>display(r.group)],['Application',r=>display(r.application)],['Notes',r=>display(publicNote(r.dataNote))],['Source',source]
  ]
  selection.append(el('div',{class:'tf-card'},
    el('div',{class:'tf-head'},el('h3',{},'Selected products'),el('button',{type:'button',class:'tf-link',onclick:()=>{selected=reference?[reference]:[];renderCatalogue()}},'Clear alternatives')),
    el('p',{class:'tf-source'},thermal?'Thermal values are shown as published, not ranked. Compare conductivity only with the same test method, heat-flow direction and temperature; compare impedance only at the same thickness, pressure and units. Natural tack is not PSA.':'Published values may have different test conditions. This table does not establish equivalence.'),
    el('div',{class:'fc-scroll'},el('table',{},el('thead',{},el('tr',{},el('th',{scope:'col'},'Property'),...selected.map(r=>el('th',{scope:'col'},r.manufacturer+' '+r.grade)))),el('tbody',{},...properties.map(([label,get])=>el('tr',{},el('th',{scope:'row'},label),...selected.map(r=>el('td',{},get(r))))))))))
}
const distance=r=>reference?.thickness_mm?.length&&r.thickness_mm?.length?Math.min(...reference.thickness_mm.flatMap(a=>r.thickness_mm.map(b=>Math.abs(a-b)))):Infinity
function renderCatalogue(){
  const thermal=!!reference&&isThermal(reference)
  const candidatePool=thermal?rows.filter(r=>r.family===reference.family):reference?.family==='transfer'?rows.filter(r=>r.family==='transfer'&&(!['not-stated','acrylic-unspecified'].includes(reference.category)?r.category===reference.category:reference.category==='acrylic-unspecified'?['pure-acrylic','modified-acrylic','acrylic-unspecified'].includes(r.category):true)):pool()
  const candidates=candidatePool.filter(r=>!reference||(key(r)!==key(reference)&&(reference.family!=='nonwoven'||r.group===reference.group))).sort((a,b)=>thermal?(Number(b.category===reference.category)-Number(a.category===reference.category)||cmp(a.manufacturer,b.manufacturer)||cmp(a.grade,b.grade)):((distance(a)-distance(b))||cmp(a.manufacturer,b.manufacturer)||cmp(a.grade,b.grade)))
  count.textContent=thermal?candidates.length+' other products with the same thermal function · not ranked by conductivity':candidates.length+' other catalogue entries · '+candidates.filter(r=>r.record_type==='grade').length+' named products · '+candidates.filter(r=>r.record_type==='series').length+' product series'
  results.replaceChildren()
  if(!candidates.length)results.append(el('p',{class:'tf-none'},'No other catalogue entries for this product type and construction.'))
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
      if(thermal){
        const variant=selected.find(x=>key(x)===key(r))??r
        const options=r.variants?.length>1?el('select',{'aria-label':'Variant of '+r.manufacturer+' '+r.grade}):null
        if(options){
          options.replaceChildren(...r.variants.map(v=>el('option',{value:v.grade},v.grade)))
          options.value=variant.grade
          options.addEventListener('change',()=>{const v=thermalVariant(r,options.value);selected=[...selected.filter(x=>key(x)!==key(r)),v];if(selected.length>3)selected=selected.slice(0,3);renderCatalogue()})
          options.disabled=!checked&&selected.length>=3
        }
        return el('tr',{},el('td',{},box),el('th',{scope:'row'},r.manufacturer+' '+variant.grade,options,r.aliases?.length?el('small',{class:'fc-series'},'Searchable numbers: '+r.aliases.join(', ')):null),el('td',{},display(variant.form)),el('td',{},sideText(variant)),el('td',{},thick(variant)),el('td',{},conductivity(variant),el('small',{class:'fc-series'},display(variant.conductivityMethod))),el('td',{},source(variant)))
      }
      return el('tr',{},el('td',{},box),el('th',{scope:'row'},r.manufacturer+' '+r.grade,r.record_type==='series'?el('small',{class:'fc-series'},'Product series'):null,r.aliases?.length?el('small',{class:'fc-series'},'Variants: '+r.aliases.map(a=>typeof a==='string'?a:a.grade).join(', ')):null),el('td',{},display(r.carrier)),el('td',{},sideText(r)),el('td',{},thick(r)),el('td',{},display(r.adhesive)),el('td',{},source(r)))
    }))
    results.append(el('div',{class:'fc-scroll'},el('table',{class:'fc-table'},el('thead',{},el('tr',{},...(thermal?['Compare','Manufacturer / product','Material / form','Attachment','Thickness','Conductivity / method','Source']:['Compare','Manufacturer / grade','Backing','Sides','Thickness','Adhesive','Source']).map(v=>el('th',{scope:'col'},v)))),body)))
  }
  compare()
}
function matchingGrades(list,typed){
  const entered=exactKey(typed)
  const prefixed=list.filter(r=>entered.startsWith(exactKey(r.manufacturer)+' ') && gradeNames(r).some(n=>looseKey(n)===looseKey(entered.slice(r.manufacturer.length).trim())))
  if(prefixed.length)return prefixed
  let found=list.filter(r=>exactKey(r.grade)===exactKey(typed))
  if(!found.length)found=list.filter(r=>gradeNames(r).some(n=>exactKey(n)===exactKey(typed)))
  if(!found.length)found=list.filter(r=>gradeNames(r).some(n=>looseKey(n)===looseKey(typed)))
  if(!found.length&&/^\d[\w-]*$/.test(typed))found=list.filter(r=>gradeNames(r).some(n=>looseKey(n.replace(/^ORABOND\s+/i,''))===looseKey(typed)))
  return found
}
function offerMatches(matches,typed,outside){
  $('tf-grade-matches').replaceChildren(...matches.map(r=>el('button',{type:'button',onclick:()=>showReference(r,typed)},r.manufacturer+' '+r.grade+' · '+familyNames[r.family]+' · '+sideText(r)+' · '+r.category)))
  status.textContent=outside?'Found this number outside the current filters. Choose the correct product to adjust the filters.':'Several products match. Choose the correct product or narrow the filters.'
}
function runSearch(){
  const typed=grade.value.trim()
  if(!typed)return
  clearResult()
  const available=named().filter(r=>!brand.value||r.manufacturer===brand.value)
  const matches=matchingGrades(available,typed)
  if(matches.length===1){showReference(matches[0],typed);return}
  if(matches.length>1){offerMatches(matches,typed,false);return}
  const elsewhere=matchingGrades(catalogueGrades,typed)
  if(elsewhere.length){offerMatches(elsewhere,typed,true);return}
  const near=gradesFor(brand.value).filter(n=>looseKey(n).includes(looseKey(typed))).slice(0,6)
  status.textContent='Product number not found.'+(near.length?' Did you mean: '+near.join(', ')+'?':' Check the product number.')
}
function showReference(own,typed){
  own=thermalVariant(own,typed)
  selectReference(own,typed)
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
  family.value=r.family;side=r.sides;category=r.category;materialFamily=r.family;brand.value=r.manufacturer;grade.value=r.grade
  filterOrder=['brand','material','side','family']
  showState('Showing '+r.manufacturer+' '+r.grade+'.');legacyResult.hidden=false
})
const params=new URLSearchParams(location.search)
if(params.has('catalogue')){
  family.value=params.get('catalogue')??'';side=[1,2,3,4,5,6].includes(Number(params.get('side')))?Number(params.get('side')):null
  category=params.get('backing')??'';if(family.value==='nonwoven'&&category==='Other')category='Tissue';materialFamily=family.value;brand.value=canonicalMaker(params.get('maker')??'');grade.value=params.get('grade')??''
  showState();if(!search.disabled)runSearch()
}else if(params.has('foam')){
  const id=params.get('foam');family.value='foam';side=rows.some(r=>r.family==='foam'&&r.category===id&&r.sides===2)?2:1;category=id;materialFamily='foam';showState()
}else if(params.has('type')||params.has('brand')||params.has('tape')){
  const isPet=params.get('type')==='pet-film'
  family.value=isPet?'film':'foam';side=2;category=isPet?'PET':'acrylic-foam';materialFamily=family.value
  const own=legacy.find(r=>r.legacyType===(isPet?'pet-film':'acrylic-foam')&&r.brandId===params.get('brand')&&r.grade===params.get('tape'))
  if(own){showReference(own,own.grade)}
  else{const b=legacy.find(r=>r.legacyType===(isPet?'pet-film':'acrylic-foam')&&r.brandId===params.get('brand'));if(b)brand.value=b.manufacturer;grade.value=params.get('tape')??'';showState()}
}else{showState()}
