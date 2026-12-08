// Property tests of the textarea binding: two people, two Y.Docs, a network that delivers late.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fc from 'fast-check'
import * as Y from 'yjs'
import { bindTextarea } from './textarea.mjs'

/** A stand-in for <textarea>: value, selection and setRangeText as the HTML standard defines them. */
class FakeTextarea extends EventTarget {
  #value = ''
  selectionStart = 0
  selectionEnd = 0
  scrollTop = 0
  get value() { return this.#value }
  set value(v) {
    this.#value = String(v)
    this.selectionStart = this.selectionEnd = this.#value.length
  }
  setSelectionRange(start, end) {
    this.selectionEnd = Math.min(end, this.#value.length)
    this.selectionStart = Math.min(start, this.selectionEnd)
  }
  setRangeText(text, start, end, mode = 'preserve') {
    if (start > end) throw new RangeError('start > end')
    start = Math.min(start, this.#value.length)
    end = Math.min(end, this.#value.length)
    this.#value = this.#value.slice(0, start) + text + this.#value.slice(end)
    const newEnd = start + text.length
    if (mode === 'end') {
      this.selectionStart = this.selectionEnd = newEnd
    } else if (mode === 'preserve') {
      const delta = text.length - (end - start)
      if (this.selectionStart > end) this.selectionStart += delta
      else if (this.selectionStart > start) this.selectionStart = start
      if (this.selectionEnd > end) this.selectionEnd += delta
      else if (this.selectionEnd > start) this.selectionEnd = newEnd
    }
  }
}

const inputEvent = (isComposing = false) => Object.assign(new Event('input'), { isComposing })

/** One person: a doc, a textarea bound to its text, and an outbox of updates not yet delivered. */
function person(initial) {
  const doc = new Y.Doc()
  if (initial) Y.applyUpdate(doc, initial, 'net')
  const ta = new FakeTextarea()
  const outbox = []
  doc.on('update', (update, origin) => { if (origin !== 'net') outbox.push(update) })
  const binding = bindTextarea(ta, doc.getText('t'))
  return { doc, ta, outbox, binding, composing: false }
}
const deliver = (from, to, count = from.outbox.length) => {
  for (const update of from.outbox.splice(0, count)) Y.applyUpdate(to.doc, update, 'net')
}

/** Type `text` over the selection [a, b], as the browser does, then fire input. */
function type(p, a, b, text) {
  const n = p.ta.value.length
  const [lo, hi] = [Math.min(a, b) % (n + 1), Math.max(a, b) % (n + 1)]
  p.ta.setRangeText(text, Math.min(lo, hi), Math.max(lo, hi), 'end')
  p.ta.dispatchEvent(inputEvent(p.composing))
}

const action = (alphabet) => fc.oneof(
  fc.tuple(fc.constant('type'), fc.nat(40), fc.nat(40), fc.array(fc.constantFrom(...alphabet), { maxLength: 3 }).map((cs) => cs.join(''))),
  fc.tuple(fc.constant('deliver'), fc.nat(3)),
  fc.tuple(fc.constant('compose')),
  fc.tuple(fc.constant('undo')),
)

function play(steps) {
  const seed = new Y.Doc()
  seed.getText('t').insert(0, '0123456789')
  const start = Y.encodeStateAsUpdate(seed)
  const a = person(start)
  const b = person(start)
  const pair = { a: [a, b], b: [b, a] }
  for (const [who, [kind, x, y, text]] of steps) {
    const [me, other] = pair[who]
    if (kind === 'type') type(me, x, y, text)
    else if (kind === 'deliver') deliver(me, other, x)
    else if (kind === 'undo' && !me.composing) me.binding.undo()
    else if (kind === 'compose') {
      me.composing = !me.composing
      me.ta.dispatchEvent(new Event(me.composing ? 'compositionstart' : 'compositionend'))
    }
  }
  for (const p of [a, b]) if (p.composing) { p.composing = false; p.ta.dispatchEvent(new Event('compositionend')) }
  deliver(a, b); deliver(b, a); deliver(a, b)
  return { a, b }
}

const steps = fc.array(fc.oneof(
  fc.tuple(fc.constant('a'), action(['a', 'b', 'c'])),
  fc.tuple(fc.constant('b'), action(['X', 'Y', 'Z'])),
), { maxLength: 30 })

test('two people end with the same text in both textareas and both docs', () => {
  fc.assert(fc.property(steps, (s) => {
    const { a, b } = play(s)
    assert.equal(a.ta.value, a.doc.getText('t').toString())
    assert.equal(b.ta.value, b.doc.getText('t').toString())
    assert.equal(a.ta.value, b.ta.value)
  }), { numRuns: 300 })
})

// Only a undoes here: when b undoes deleting a's text, Yjs adds that text back as b's, beyond a's undo.
const stepsUndoneByA = steps.map((s) => s.filter(([who, [kind]]) => !(who === 'b' && kind === 'undo')))

test('undo takes back only your own typing', () => {
  fc.assert(fc.property(stepsUndoneByA, (s) => {
    const { a, b } = play(s)
    for (let i = 0; i < 100; i++) a.binding.undo()
    deliver(a, b)
    assert.equal(a.ta.value, b.ta.value)
    assert.doesNotMatch(a.ta.value, /[abc]/, 'nothing a typed is left')
  }), { numRuns: 200 })
})

test('an edit by someone else above the caret keeps the caret on the same character', () => {
  const a = person()
  const other = person(Y.encodeStateAsUpdate(a.doc))
  type(a, 0, 0, 'line one\nline two')
  deliver(a, other)
  a.ta.setSelectionRange(15, 15) // in "line two", after "line t"
  type(other, 0, 0, 'NEW ')
  deliver(other, a)
  assert.equal(a.ta.value, 'NEW line one\nline two')
  assert.equal(a.ta.value.slice(0, a.ta.selectionEnd), 'NEW line one\nline t')
})

test('text composed while others type lands where it was typed', () => {
  const seed = new Y.Doc()
  seed.getText('t').insert(0, '0123456789')
  const a = person(Y.encodeStateAsUpdate(seed))
  const b = person(Y.encodeStateAsUpdate(seed))
  a.ta.dispatchEvent(new Event('compositionstart'))
  a.composing = true
  type(a, 5, 5, 'ab') // before "5"
  type(b, 1, 3, 'XY') // "12" -> "XY"
  type(b, 7, 7, 'Q') // before "7"
  deliver(b, a)
  assert.equal(a.ta.value, '01234ab56789', 'held while composing')
  a.composing = false
  a.ta.dispatchEvent(new Event('compositionend'))
  deliver(a, b)
  assert.equal(a.ta.value, '0XY34ab56Q789')
  assert.equal(b.ta.value, a.ta.value)
})

test('binding takes the shared text and leaves the room alone', () => {
  const a = person()
  type(a, 0, 0, 'shared')
  const late = new Y.Doc()
  Y.applyUpdate(late, Y.encodeStateAsUpdate(a.doc))
  const ta = new FakeTextarea()
  ta.value = 'private text that must not leak'
  const pushed = []
  late.on('update', (u) => pushed.push(u))
  bindTextarea(ta, late.getText('t'))
  assert.equal(ta.value, 'shared')
  assert.equal(pushed.length, 0)
})
