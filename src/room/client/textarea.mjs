// Bind a <textarea> to a Y.Text, so that several people can type in the same text.
import * as Y from 'yjs'
import { diff, rebaseEdit } from './text.mjs'

/**
 * Keep `ta` and `ytext` equal. Local typing becomes one Y.Text edit per input event; edits by others
 * are applied in place with setRangeText, so the caret, the selection and the scroll stay put.
 * The textarea takes the shared text on binding: a fresh page never overwrites the room.
 * Undo and redo (keys and the browser's history input) undo only this person's edits.
 * `onRemote` runs after the text changed because of someone else (or an undo), when no input event fires.
 * Return `{ undo, redo, destroy }`; destroy leaves the textarea with its current text.
 */
export function bindTextarea(ta, ytext, { onRemote = () => {}, origin = Symbol('textarea') } = {}) {
  const doc = ytext.doc
  if (!doc) throw new Error('bindTextarea: the Y.Text is not part of a Y.Doc yet')
  const undoManager = new Y.UndoManager(ytext, { trackedOrigins: new Set([origin]) })
  // `shadow` is the shared text as the textarea last showed it; `held` are the deltas of edits by others
  // that arrived since, while this person was composing (IME, dead keys) or had typing not yet sent.
  let shadow = ytext.toString()
  let held = []
  let composing = false
  ta.value = shadow

  /** Send local typing to the Y.Text, after rebasing it over held edits; return true if others changed the text. */
  function sync() {
    if (composing) return false
    const typed = ta.value === shadow ? [] : [diff(shadow, ta.value, ta.selectionEnd)]
    const edits = held.reduce((acc, delta) => acc.flatMap((edit) => rebaseEdit(edit, delta)), typed)
    const others = held.length > 0
    held = []
    if (edits.length) {
      doc.transact(() => {
        for (const { index, remove, insert } of edits) {
          if (remove) ytext.delete(index, remove)
          if (insert) ytext.insert(index, insert)
        }
      }, origin)
    }
    shadow = ytext.toString()
    if (ta.value !== shadow) {
      const fix = diff(ta.value, shadow, ta.selectionEnd)
      ta.setRangeText(fix.insert, fix.index, fix.index + fix.remove, 'preserve')
    }
    return others
  }

  function observer(event, transaction) {
    if (transaction.origin === origin) return
    held.push(event.delta)
    if (composing) return
    if (ta.value !== shadow) { // typing not sent yet: send it rebased over this edit
      sync()
      onRemote()
      return
    }
    held = []
    const top = ta.scrollTop
    let at = 0
    let end = null
    for (const op of event.delta) {
      if (op.retain !== undefined) {
        at += op.retain
      } else if (op.delete !== undefined) {
        ta.setRangeText('', at, at + op.delete, 'preserve')
        end = at
      } else if (typeof op.insert === 'string') {
        ta.setRangeText(op.insert, at, at, 'preserve')
        at += op.insert.length
        end = at
      }
    }
    shadow = ytext.toString()
    if (ta.value !== shadow) ta.value = shadow // never expected: resync rather than drift
    if (transaction.origin === undoManager && end !== null) ta.setSelectionRange(end, end) // put the caret on what was undone
    ta.scrollTop = top
    onRemote()
  }

  const onInput = (e) => { if (!e.isComposing) sync() }
  const onCompositionStart = () => { composing = true }
  const onCompositionEnd = () => {
    composing = false
    if (sync()) onRemote()
  }
  const undo = () => { sync(); undoManager.undo() }
  const redo = () => { sync(); undoManager.redo() }
  const onKeydown = (e) => {
    if (!(e.ctrlKey || e.metaKey) || e.altKey) return
    const key = e.key.toLowerCase()
    if (key === 'z' && !e.shiftKey) { e.preventDefault(); undo() }
    else if ((key === 'z' && e.shiftKey) || key === 'y') { e.preventDefault(); redo() }
  }
  const onBeforeInput = (e) => {
    if (e.inputType === 'historyUndo') { e.preventDefault(); undo() }
    else if (e.inputType === 'historyRedo') { e.preventDefault(); redo() }
  }

  ytext.observe(observer)
  ta.addEventListener('input', onInput)
  ta.addEventListener('compositionstart', onCompositionStart)
  ta.addEventListener('compositionend', onCompositionEnd)
  ta.addEventListener('keydown', onKeydown)
  ta.addEventListener('beforeinput', onBeforeInput)

  return {
    undo,
    redo,
    destroy() {
      sync()
      ytext.unobserve(observer)
      ta.removeEventListener('input', onInput)
      ta.removeEventListener('compositionstart', onCompositionStart)
      ta.removeEventListener('compositionend', onCompositionEnd)
      ta.removeEventListener('keydown', onKeydown)
      ta.removeEventListener('beforeinput', onBeforeInput)
      undoManager.destroy()
    },
  }
}
