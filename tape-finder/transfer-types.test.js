import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {TRANSFER_TYPES, transferRows, transferCategory} from './transfer-types.js'
const raw=JSON.parse(readFileSync(new URL('../research/transfer-tapes-preview.json',import.meta.url))).rows
const rows=transferRows(raw)
test('carrierless named grades, sources and chemistry labels',()=>{
  assert.equal(rows.length,raw.length)
  assert.equal(new Set(rows.map(r=>r.brand+':'+r.grade)).size,rows.length)
  assert.ok(rows.every(r=>r.family==='transfer'&&r.sides===2&&r.carrier==='Carrierless'&&TRANSFER_TYPES.some(t=>t.id===r.category)&&r.source.startsWith('https://')))
})
test('unreported subtype and chemistry stay distinct',()=>{
  assert.equal(transferCategory({adhesive:'Acrylic'}),'acrylic-unspecified')
  assert.equal(transferCategory({adhesive:null}),'not-stated')
  assert.equal(transferCategory({adhesive:'Pure dispersion acrylic'}),'pure-acrylic')
  assert.equal(transferCategory({adhesive:'Modified acrylic'}),'modified-acrylic')
  assert.equal(transferCategory({adhesive:'Silicone'}),'silicone')
})
test('confirmed liner variants retain searchable numbers',()=>{
  assert.ok(rows.find(r=>r.brand==='3M'&&r.grade==='467MP').aliases.includes('467MPF'))
  assert.ok(!rows.some(r=>r.brand==='3M'&&r.grade==='467MPF'))
  assert.ok(rows.find(r=>r.brand==='Nitto'&&r.grade==='5015T').aliases.includes('5015TP'))
})
