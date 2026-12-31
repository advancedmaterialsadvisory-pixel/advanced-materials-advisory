import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { FOAM_TYPES, foamType, filterFoam, validateFoamRows } from './foam-types.js'
const rows=JSON.parse(await readFile(new URL('../research/foam-tapes-checkpoint-01.json',import.meta.url),'utf8')).rows
test('every row is assigned to exactly one carrier type and has a unique source-backed identity',()=>{
  validateFoamRows(rows)
  assert.equal(FOAM_TYPES.reduce((n,t)=>n+filterFoam(rows,{category:t.id}).length,0),rows.length)
  for(const row of rows) assert.equal(FOAM_TYPES.filter(t=>t.carriers.includes(row.carrier)).length,1)
})
test('carrier, brand, sides and thickness filters do not mix foam categories',()=>{
  const results=filterFoam(rows,{category:'pe',brand:'tesa',sides:'2',min:.5,max:1})
  assert.ok(results.length>0)
  assert.ok(results.every(r=>foamType(r)==='pe'&&r.manufacturer==='tesa'&&r.sides===2&&r.thickness_mm.some(t=>t>=.5&&t<=1)))
})
test('missing thickness is not treated as zero and multi-thickness series remain one record',()=>{
  const sample=[{carrier:'PE',thickness_mm:[]},{carrier:'PE',thickness_mm:[.5,1,2]},{carrier:'PE',thickness_mm:[],thickness_range_mm:[.5,3]}]
  assert.equal(filterFoam(sample,{category:'pe',min:0,max:1}).length,2)
  assert.equal(filterFoam(sample,{category:'pe'}).length,3)
})
