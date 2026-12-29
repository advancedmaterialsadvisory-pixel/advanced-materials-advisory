// Run with `npm test`. These are real cases that once got a label the data did not support.
import test from 'node:test'
import assert from 'node:assert/strict'
import { BRANDS, METHODS, SOURCES, TAPES } from './tapes.js'
import { RULES, conditionGap, findTape, matchAll, matchBrand } from './matching.js'

const tape = (id) => TAPES.find((t) => t.id === id) ?? assert.fail(`${id} is not in the data`)
const all = (own) => matchAll(TAPES, own, BRANDS.map((b) => b.id).filter((b) => b !== own.brand)).flatMap((r) => r.matches)
const match = (from, to) => {
  const own = tape(from)
  return matchBrand([own, tape(to)], own, tape(to).brand).matches[0] ?? assert.fail(`${from} has no match ${to}`)
}
const warns = (result, text) => assert.ok(result.watch.some((w) => w.includes(text)), `no warning "${text}" in ${JSON.stringify(result.watch)}`)

test('different waiting time is not close', () => {
  const r = match('3m-4910', 'scapa-AS1160')
  assert.equal(r.level, 'possible')
  warns(r, '72 and 24 hours')
})
test('different peel angle is not close', () => {
  const r = match('3m-4941', 'avery-AFB 6111G')
  assert.equal(r.level, 'possible')
  warns(r, '90° and 180° peel')
})
test('test conditions that are not stated are not close', () => {
  const r = match('3m-4910', 'aftc-5310')
  assert.equal(r.level, 'possible')
  warns(r, 'not fully stated')
})
test('a much lower short-term temperature limit is not close and gives a warning', () => {
  const r = match('3m-GPH-110GF', 'scapa-AS1670')
  assert.equal(r.level, 'possible')
  warns(r, 'Short-term temperature limit is 50 °C lower')
})
test('missing shear is not close and gives a warning', () => {
  const r = match('3m-5915', 'scapa-AS1410-B')
  assert.equal(r.level, 'possible')
  warns(r, 'Shear strength cannot be compared')
})
test('much lower tensile strength is not close and gives a warning', () => {
  const r = match('3m-4949', 'saintgobain-A7600 1.1 mm')
  assert.equal(r.level, 'possible')
  warns(r, 'Tensile strength is 41% lower')
})
test('a tape that is not foam is marked', () => warns(match('3m-4950', 'sekisui-5101A'), 'Not a foam tape'))

test('decimal points in a tape number count', () => {
  assert.equal(findTape(TAPES, 'saintgobain', 'A7200 10'), null)
  for (const text of ['A7200 1.0', 'a7200 1,0', 'Norbond A7200 1.0 mm']) assert.equal(findTape(TAPES, 'saintgobain', text)?.id, 'saintgobain-A7200 1.0 mm')
})
test('every number and alias finds its own tape', () => {
  for (const t of TAPES) for (const n of [t.number, ...t.aliases]) assert.equal(findTape(TAPES, t.brand, n)?.id, t.id, n)
})
test('every close result meets the rules, and none is dropped for a weaker one of the same brand', () => {
  let close = 0
  for (const own of TAPES) {
    const shown = all(own)
    assert.ok(shown.length <= RULES.maxTotal)
    for (const { tape: t, level } of shown) {
      if (level !== 'close') continue
      close++
      assert.equal(conditionGap(own, t), null)
      for (const k of ['peel', 'shear', 'tLong', 'tShort']) assert.ok(own[k] !== null && t[k] !== null, `${own.id} > ${t.id}: ${k}`)
      assert.ok(own.tShort - t.tShort < 30)
    }
    for (const b of BRANDS.filter((x) => x.id !== own.brand)) {
      const levels = matchBrand(TAPES, own, b.id).matches.map((m) => ['close', 'possible', 'limited'].indexOf(m.level))
      assert.deepEqual(levels, [...levels].sort())
    }
  }
  assert.ok(close > 0)
})
test('every source has a known method', () => {
  for (const s of Object.values(SOURCES)) assert.ok(METHODS[s.method], s.title)
})

import { PET_BRANDS, PET_TAPES } from './pet-data.js'
import { findPet, petCandidates, chemistry } from './pet-matching.js'
test('PET inventory has distinct searchable grades and sources', () => {
  assert.equal(PET_TAPES.length, 454)
  assert.equal(PET_BRANDS.length, 15)
  for (const p of PET_TAPES) {
    assert.equal(findPet(p.brand,p.number),p)
    assert.ok(p.url.startsWith('https://'))
  }
})
test('PET comparisons never mix foam or suggest unmeasured thickness', () => {
  for (const p of PET_TAPES) {
    const results=petCandidates(p)
    assert.ok(results.length<=15)
    if(p.thickness===null) assert.equal(results.length,0)
    for(const {tape:t} of results){
      assert.notEqual(t.brand,p.brand)
      assert.ok(t.thickness!==null)
      if(chemistry(p)) assert.equal(chemistry(t),chemistry(p))
    }
  }
  assert.equal(petCandidates(findPet('tesa','4965')).length,15)
})
