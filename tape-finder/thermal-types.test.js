import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { thermalRows, thermalVariant, THERMAL_TYPES, isThermal } from './thermal-types.js'
const raw=JSON.parse(readFileSync(new URL('../research/thermal-tapes-pads-public.json', import.meta.url))).rows
const rows=thermalRows(raw)
test('thermal product families are unique and all have a supported category',()=>{
  assert.equal(rows.length,new Set(rows.map(r=>r.thermalId)).size)
  assert.equal(rows.length,new Set(raw.map(r=>r.brand+':'+r.family)).size)
  for(const r of rows)assert.ok(isThermal(r)&&THERMAL_TYPES[r.family].some(t=>t.id===r.category))
})
test('variant searches retain exact thickness and published conductivity',()=>{
  const r=rows.find(r=>r.manufacturer==='tesa'&&r.grade==='58394')
  const v=thermalVariant(r,'tesa 58399')
  assert.equal(v.grade,'58399');assert.deepEqual(v.thickness_mm,[0.8]);assert.equal(v.thermalConductivityWmK,1.3);assert.equal(v.thermalId,r.thermalId)
  const g=rows.find(r=>r.manufacturer==='tesa'&&r.grade==='60742')
  assert.equal(thermalVariant(g,'60743').thermalConductivityWmK,1)
  assert.equal(g.thermalConductivityWmK,0.6)
})
test('tack is not PSA and heat spreading is distinct from thermal insulation',()=>{
  assert.ok(rows.some(r=>r.sides===3));assert.ok(rows.some(r=>r.sides===6));assert.ok(rows.some(r=>r.sides===2))
  assert.ok(rows.filter(r=>r.family==='thermal-spreading').every(r=>r.thermalFunction==='heat spreading'))
  assert.ok(rows.filter(r=>r.family==='thermal-insulating').every(r=>r.thermalFunction==='insulating'))
})
test('all supplied variants have numeric conductivity, thickness and source',()=>{
  assert.equal(rows.flatMap(r=>r.variants).length,raw.length)
  for(const v of rows.flatMap(r=>r.variants)){assert.ok(v.thermalConductivityWmK>0);assert.ok(v.thicknessMm.length);assert.match(v.source,/^https:\/\//)}
})
