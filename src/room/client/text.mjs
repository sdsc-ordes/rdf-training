// Pure text helpers for binding a <textarea> to a shared Y.Text: no DOM, no Yjs.
// Indexes count UTF-16 code units, as JavaScript strings and Y.Text do.
// An edit is { index, remove, insert }: remove `remove` units at `index`, then insert `insert` there.
// A delta is a Y.Text event delta: a list of { retain: n }, { delete: n } and { insert: "text" } ops.

const isHigh = (code) => code >= 0xd800 && code <= 0xdbff
const isLow = (code) => code >= 0xdc00 && code <= 0xdfff

/**
 * Return the one edit that turns `prev` into `next`.
 * The caret (selection end in `next`) breaks ties: typed text ends at the caret, so "aa" -> "aaa"
 * with the caret at 1 inserts at 0, where the person typed, not at 2.
 * The edit never starts or ends inside a surrogate pair, because Yjs turns a lone half into U+FFFD.
 */
export function diff(prev, next, caret = next.length) {
  const at = Number.isInteger(caret) ? Math.min(Math.max(caret, 0), next.length) : next.length
  const maxSuffix = Math.min(prev.length, next.length - at)
  let suffix = 0
  while (suffix < maxSuffix && prev.charCodeAt(prev.length - 1 - suffix) === next.charCodeAt(next.length - 1 - suffix)) suffix++
  const maxPrefix = Math.min(prev.length, next.length) - suffix
  let prefix = 0
  while (prefix < maxPrefix && prev.charCodeAt(prefix) === next.charCodeAt(prefix)) prefix++
  if (prefix > 0 && isHigh(prev.charCodeAt(prefix - 1))) prefix--
  if (suffix > 0 && isLow(prev.charCodeAt(prev.length - suffix))) suffix--
  return { index: prefix, remove: prev.length - prefix - suffix, insert: next.slice(prefix, next.length - suffix) }
}

/** Apply one edit to a string. */
export function applyEdit(text, { index, remove, insert }) {
  return text.slice(0, index) + insert + text.slice(index + remove)
}

/** Apply a list of edits in order, each one relative to the text the previous one left. */
export function applyEdits(text, edits) {
  return edits.reduce(applyEdit, text)
}

/** Apply a Y.Text delta to a string. */
export function applyDelta(text, delta) {
  let out = ''
  let at = 0
  for (const op of delta) {
    if (op.retain !== undefined) {
      out += text.slice(at, at + op.retain)
      at += op.retain
    } else if (op.delete !== undefined) {
      at += op.delete
    } else if (typeof op.insert === 'string') {
      out += op.insert
    }
  }
  return out + text.slice(at)
}

/** Return the delta that performs one edit. */
export function editToDelta({ index, remove, insert }) {
  return [
    ...(index ? [{ retain: index }] : []),
    ...(remove ? [{ delete: remove }] : []),
    ...(insert ? [{ insert }] : []),
  ]
}

/**
 * Rebase an edit made on a text onto the same text after a concurrent `delta`.
 * Return the edits to apply, in order, to the text the delta produced.
 * Text the delta inserted inside the edit's range is kept, so the removal is split around it,
 * as Yjs does: a deletion removes the characters that were there, never text added since.
 * Text the edit inserts goes after text the delta inserted at the same index.
 */
export function rebaseEdit(edit, delta) {
  const start = edit.index
  const end = edit.index + edit.remove
  const runs = [] // [index in the new text, length] of the characters of [start, end) the delta kept
  let old = 0
  let now = 0
  let insertAt = null
  const keep = (from, length) => {
    const lo = Math.max(from, start)
    const hi = Math.min(from + length, end)
    if (hi > lo) runs.push([now + lo - from, hi - lo])
  }
  for (const op of delta) {
    if (insertAt === null && old > start) insertAt = now - (old - start)
    if (op.retain !== undefined) {
      keep(old, op.retain)
      old += op.retain
      now += op.retain
    } else if (op.delete !== undefined) {
      if (insertAt === null && old + op.delete > start) insertAt = now // the edit's index was deleted
      old += op.delete
    } else if (typeof op.insert === 'string') {
      now += op.insert.length
    }
  }
  if (insertAt === null) insertAt = now + (start - old)
  keep(old, Infinity)
  // Remove from the last run back to the first, so earlier indexes stay valid. Every kept run lies at or
  // after insertAt, so the removals leave insertAt where it is.
  const edits = runs.reverse().map(([index, remove]) => ({ index, remove, insert: '' }))
  if (edit.insert) edits.push({ index: insertAt, remove: 0, insert: edit.insert })
  return edits
}
