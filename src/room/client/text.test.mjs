// Property tests of the text helpers: diff, apply and rebase.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fc from 'fast-check'
import { applyDelta, applyEdit, applyEdits, diff, editToDelta, rebaseEdit } from './text.mjs'

// Few distinct characters make ties ("aa" -> "aaa") common; the emoji is a surrogate pair.
const char = fc.constantFrom('a', 'b', '\n', 'é', '😀')
const chars = fc.array(char, { maxLength: 12 })
const text = chars.map((cs) => cs.join(''))

/** An edit on `points` (a list of code points), at code point boundaries, in UTF-16 units. */
const editOn = (points, insert) => fc.tuple(fc.nat(points.length), fc.nat(points.length), insert).map(([a, b, ins]) => {
  const [lo, hi] = a <= b ? [a, b] : [b, a]
  const units = (n) => points.slice(0, n).join('').length
  return { index: units(lo), remove: units(hi) - units(lo), insert: ins }
})

test('diff turns prev into next, wherever the caret is', () => {
  fc.assert(fc.property(text, text, fc.integer({ min: -2, max: 30 }), (prev, next, caret) => {
    assert.equal(applyEdit(prev, diff(prev, next, caret)), next)
  }))
})

test('diff puts typed text where the caret says', () => {
  fc.assert(fc.property(chars, fc.nat(), chars.filter((cs) => cs.length > 0), (points, at, typed) => {
    const k = points.slice(0, at % (points.length + 1)).join('').length
    const prev = points.join('')
    const insert = typed.join('')
    const next = prev.slice(0, k) + insert + prev.slice(k)
    assert.deepEqual(diff(prev, next, k + insert.length), { index: k, remove: 0, insert })
  }))
})

test('diff puts a deletion where the caret says', () => {
  fc.assert(fc.property(chars, chars.filter((cs) => cs.length > 0), chars, (before, gone, after) => {
    const prev = [...before, ...gone, ...after].join('')
    const next = [...before, ...after].join('')
    const k = before.join('').length
    assert.deepEqual(diff(prev, next, k), { index: k, remove: gone.join('').length, insert: '' })
  }))
})

test('diff never splits a surrogate pair', () => {
  fc.assert(fc.property(text, text, fc.integer({ min: 0, max: 30 }), (prev, next, caret) => {
    const { index, remove, insert } = diff(prev, next, caret)
    assert.ok(insert.isWellFormed(), 'inserted text is well formed')
    assert.ok(prev.slice(index, index + remove).isWellFormed(), 'removed text is well formed')
  }))
})

test('editToDelta and applyDelta agree with applyEdit', () => {
  fc.assert(fc.property(chars.chain((points) => fc.tuple(fc.constant(points.join('')), editOn(points, text))), ([base, edit]) => {
    assert.equal(applyDelta(base, editToDelta(edit)), applyEdit(base, edit))
  }))
})

// Rebase: base characters are all distinct, remote inserts use "xyz" and the local insert "XYZ",
// so the result shows exactly which base characters survived and where each insert went.
const base = fc.integer({ min: 0, max: 10 }).map((n) => Array.from({ length: n }, (_, i) => String.fromCharCode(0x4e00 + i)))
const remoteInsert = fc.array(fc.constantFrom('x', 'y', 'z'), { minLength: 1, maxLength: 3 }).map((cs) => cs.join(''))
const localInsert = fc.array(fc.constantFrom('X', 'Y', 'Z'), { maxLength: 3 }).map((cs) => cs.join(''))
/** A delta over the whole base: random retain, delete and insert ops, clipped to the base length. */
const deltaOn = (n) => fc.array(fc.oneof(
  fc.nat(4).map((k) => ({ retain: k })),
  fc.nat(4).map((k) => ({ delete: k })),
  remoteInsert.map((s) => ({ insert: s })),
), { maxLength: 6 }).map((ops) => {
  let left = n
  return ops.flatMap((op) => {
    if (op.insert !== undefined) return [op]
    const k = Math.min(op.retain ?? op.delete, left)
    left -= k
    return k ? [op.retain !== undefined ? { retain: k } : { delete: k }] : []
  })
})
const deletedBy = (delta) => {
  const gone = new Set()
  let old = 0
  for (const op of delta) {
    if (op.retain !== undefined) old += op.retain
    else if (op.delete !== undefined) for (let i = 0; i < op.delete; i++) gone.add(old++)
  }
  return gone
}

test('rebaseEdit keeps every remote insert and removes exactly what either side removed', () => {
  const cases = base.chain((points) => fc.tuple(fc.constant(points), editOn(points, localInsert), deltaOn(points.length)))
  fc.assert(fc.property(cases, ([points, edit, delta]) => {
    const start = points.join('')
    const result = applyEdits(applyDelta(start, delta), rebaseEdit(edit, delta))
    const gone = deletedBy(delta)
    const kept = points.filter((_, i) => !gone.has(i) && !(i >= edit.index && i < edit.index + edit.remove)).join('')
    assert.equal(result.replace(/[^一-鿿]/g, ''), kept, 'base characters')
    assert.equal(result.replace(/[^xyz]/g, ''), delta.map((op) => op.insert ?? '').join(''), 'remote inserts')
    assert.equal(result.replace(/[^XYZ]/g, ''), edit.insert, 'local insert')
  }))
})

test('rebaseEdit applies both edits when they do not touch', () => {
  const cases = base.chain((points) => fc.tuple(fc.constant(points), editOn(points, localInsert), editOn(points, remoteInsert)))
  fc.assert(fc.property(cases, ([points, local, remote]) => {
    const [left, right] = local.index <= remote.index ? [local, remote] : [remote, local]
    fc.pre(left.index + left.remove < right.index)
    const start = points.join('')
    const both = applyEdit(applyEdit(start, right), left)
    assert.equal(applyEdits(applyEdit(start, remote), rebaseEdit(local, editToDelta(remote))), both)
  }))
})
