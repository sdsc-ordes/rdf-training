// Join a class room: one shared Y.Doc per room, synced through the room server, holding sections of
// Turtle data, SHACL shapes and SPARQL queries, plus who is online and where they are typing.
import * as Y from 'yjs'
import { WebsocketProvider } from 'y-websocket'
import { bindTextarea } from './textarea.mjs'

export { bindTextarea }
export { sectionFormat, unionSections, validateEach } from './classgraph.mjs'

export const KINDS = ['data', 'shapes', 'query']
/** Keys of shared files: a table's file is `table-<table>` (see tableFile). */
export const FILE_KEY = /^[a-z0-9][a-z0-9-]{0,39}$/
/** Room names, as the server accepts them: 3 to 48 lower-case letters, digits and dashes. */
export const ROOM_NAME = /^[a-z0-9][a-z0-9-]{2,47}$/
/** The close code of a missing or wrong class password (the server's CLOSE.password). */
export const WRONG_PASSWORD = 4401
const MAX_NAME = 40

// Distinct on white and in the editor colours; a person keeps one colour for the whole room.
const COLOURS = ['#c0392b', '#2471a3', '#1e8449', '#b9770e', '#7d3c98', '#117a65', '#a04000', '#5d6d7e']

/** Return a room name from free text (lower case, spaces as dashes), or null if none can be made. */
export function roomName(text) {
  const name = String(text).trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '')
  return ROOM_NAME.test(name) ? name : null
}

/** Return a new room name: `prefix`, the day and a random suffix, so an old tab cannot refill a new room. */
export function newRoomName(prefix = 'kg', now = new Date(), random = randomId) {
  const day = `${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`
  return roomName(`${prefix}-${day}-${random(4)}`)
}

// A table's room is the class room's name, `-table-` and the table: kg-1208-x7f2-table-3. The server sees
// an ordinary room, so a table needs no link of its own and the class password still applies.
const TABLE_ROOM = /^(.+)-table-([a-z0-9]{1,12})$/
const MAX_TABLE = 12

/** Return a table from free text: its letters and digits, without a leading word "table"; '' for none. */
export function tableName(text) {
  return String(text ?? '').trim().toLowerCase().replace(/^table\s+/, '').replace(/[^a-z0-9]+/g, '')
}

/**
 * Return the room of table `table` in class room `room`, or the class room itself when `table` is empty.
 * Return null when no valid room name can be made: a bad room name, or one too long with the table.
 */
export function tableRoom(room, table) {
  const base = roomName(room), t = tableName(table)
  if (!base || !t) return base
  return t.length > MAX_TABLE ? null : roomName(`${base}-table-${t}`)
}

/** Return the key and the name of the shared file of table `table`, or null when the table is empty. */
export function tableFile(table) {
  const t = tableName(table)
  return t && t.length <= MAX_TABLE ? { key: `table-${t}`, name: `Table ${t}` } : null
}

/** Split a room name into its class room and its table, which is '' for a class room. */
export function splitTableRoom(name) {
  const text = String(name ?? ''), m = TABLE_ROOM.exec(text)
  return m && roomName(m[1]) === m[1] ? { room: m[1], table: m[2] } : { room: text, table: '' }
}

/**
 * Return the hash of an invite link: the class room, the class password `key`, and the room server when it is
 * not `defaultServer`. A table's room gives its class room, so each person types their own table.
 * The link holds the password: send it to the class directly, never on a slide or a public page.
 */
export function inviteHash({ room, key, server = '', defaultServer = '' }) {
  const p = new URLSearchParams({ room: splitTableRoom(room).room })
  const password = String(key ?? '').trim()
  if (password) p.set('key', password)
  if (server && server !== defaultServer) p.set('server', server)
  return p.toString()
}

/** Split a link's hash into the class password it holds ('' for none) and the rest of the hash. */
export function takeKey(hash) {
  const p = new URLSearchParams(String(hash ?? '').replace(/^#/, ''))
  const key = (p.get('key') ?? '').trim()
  p.delete('key')
  return { key, rest: p.toString() }
}

function randomId(length = 10) {
  const bytes = crypto.getRandomValues(new Uint8Array(length))
  return Array.from(bytes, (b) => 'abcdefghijklmnopqrstuvwxyz0123456789'[b % 36]).join('')
}

/** Return the colour of a person's name. */
export function colourOf(name) {
  let h = 0
  for (const c of name) h = (h * 31 + c.codePointAt(0)) >>> 0
  return COLOURS[h % COLOURS.length]
}

/** Join sections into one text, each under a `# ---- name ----` line: the class file of one kind. */
export function joinSections(sections) {
  return sections.map((s) => `# ---- ${s.name} ----\n${s.text.replace(/\n*$/, '\n')}`).join('\n')
}

/**
 * Join `room` on the room server at `server` (ws:// or wss://) as `name`, giving the class password `key`
 * when the server asks for one. The password travels in the address of the connection, which wss:// encrypts.
 * Return the room: its sections, their texts and who is online. Nothing is written to the room until
 * the person creates, renames or trashes a section or types in one.
 * Status is one of: connecting (first contact; the server may be waking up), online, offline (edits are
 * kept and sent when the connection is back), closed (the server refused the room; `detail` says why and
 * `code` is the close code, WRONG_PASSWORD for a missing or wrong password).
 */
export function joinRoom({ server, room, name, key = '', WebSocketPolyfill = globalThis.WebSocket }) {
  if (!/^wss?:\/\/[^\s/]+/.test(server || '')) throw new Error(`Room server must be a ws:// or wss:// address, not "${server}"`)
  if (!ROOM_NAME.test(room || '')) throw new Error(`Room names are 3 to 48 lower-case letters, digits and dashes, not "${room}"`)
  const me = String(name || '').trim().slice(0, MAX_NAME)
  if (!me) throw new Error('Give your name to join a room')

  const doc = new Y.Doc()
  const sections = doc.getMap('sections')
  const password = String(key).trim()
  const provider = new WebsocketProvider(server, room, doc, { WebSocketPolyfill, params: password ? { key: password } : {} })
  const awareness = provider.awareness
  awareness.setLocalStateField('user', { name: me, colour: colourOf(me) })

  let status = { state: 'connecting', detail: '', code: 0 }
  let everSynced = false
  const statusListeners = new Set()
  const setStatus = (state, detail = '', code = 0) => {
    if (status.state === state && status.detail === detail) return
    status = { state, detail, code }
    for (const cb of statusListeners) cb(status)
  }
  let resolveSynced
  let rejectSynced
  const synced = new Promise((resolve, reject) => { resolveSynced = resolve; rejectSynced = reject })
  synced.catch(() => {}) // a refusal is reported through the status too
  provider.on('sync', (isSynced) => {
    if (isSynced) {
      everSynced = true
      resolveSynced()
      setStatus('online')
    }
  })
  provider.on('status', ({ status: s }) => {
    if (s === 'disconnected' && status.state !== 'closed') setStatus(everSynced ? 'offline' : 'connecting')
  })
  provider.on('closed', ({ code, reason }) => {
    const detail = reason || `the server closed the connection (${code})`
    setStatus('closed', detail, code)
    rejectSynced(new Error(detail))
  })

  // Every client can write anything into the room: names are read as text, never trusted to be strings.
  const view = (id, m) => ({ id, kind: m.get('kind'), name: String(m.get('name') ?? '').slice(0, MAX_NAME) || id, author: String(m.get('author') ?? '').slice(0, MAX_NAME), trashed: !!m.get('trashed'), text: m.get('text') })
  const section = (id) => {
    const m = sections.get(id)
    return m instanceof Y.Map && KINDS.includes(m.get('kind')) && m.get('text') instanceof Y.Text ? view(id, m) : null
  }
  const mustGet = (id) => {
    const m = sections.get(id)
    if (!(m instanceof Y.Map)) throw new Error(`No section ${id} in this room`)
    return m
  }
  const mustBeFileKey = (key) => {
    if (!FILE_KEY.test(key)) throw new Error(`File keys are lower-case letters, digits and dashes, not "${key}"`)
  }
  const mustBeSynced = () => {
    if (!everSynced) throw new Error('The room is not loaded yet: wait until it is online')
  }

  return {
    room,
    name: me,
    doc,
    awareness,
    synced,
    get status() { return status },
    /** Call `cb(status)` on every status change; return a function that stops it. */
    onStatus(cb) { statusListeners.add(cb); return () => statusListeners.delete(cb) },
    /** Return the sections of a kind: those in use first, then the trashed ones, each by name. */
    list(kind) {
      const all = [...sections.keys()].map(section).filter((s) => s && s.kind === kind)
      return all.sort((a, b) => Number(a.trashed) - Number(b.trashed) || a.name.localeCompare(b.name, undefined, { numeric: true }) || a.id.localeCompare(b.id))
    },
    /** Return one section, or null when there is no such section. */
    get: section,
    /** Add a section; return its id. Ids are random, so two people adding "main" at once get two sections. */
    create(kind, title, text = '') {
      if (!KINDS.includes(kind)) throw new Error(`Unknown kind of section: ${kind}`)
      mustBeSynced()
      const id = `${kind[0]}-${randomId()}`
      const m = new Y.Map()
      m.set('kind', kind)
      m.set('name', String(title).trim().slice(0, MAX_NAME) || me)
      m.set('author', me)
      m.set('trashed', false)
      m.set('text', new Y.Text(String(text).replace(/\r\n?/g, '\n')))
      sections.set(id, m)
      return id
    },
    rename(id, title) {
      const clean = String(title).trim().slice(0, MAX_NAME)
      if (clean) mustGet(id).set('name', clean)
    },
    /** Hide a section from the class graph and the lists; restore brings it back with its text. */
    trash(id) { mustGet(id).set('trashed', true) },
    restore(id) { mustGet(id).set('trashed', false) },
    /** Call `cb({ ids, local })` when sections change: `ids` are the sections touched, `local` is true for this page's own edits. */
    onChange(cb) {
      const observer = (events, transaction) => {
        const ids = new Set()
        for (const event of events) {
          if (event.target === sections) for (const key of event.keysChanged) ids.add(key)
          else ids.add(event.path[0])
        }
        cb({ ids, local: transaction.local })
      }
      sections.observeDeep(observer)
      return () => sections.unobserveDeep(observer)
    },
    /**
     * Return the shared file `key`, a Y.Text that everyone in the room can edit, and list it as `name`.
     * A file is a top-level type of the doc, so two people opening the same file at once get one text.
     */
    file(key, name = key) {
      mustBeFileKey(key)
      mustBeSynced()
      const files = doc.getMap('files')
      if (!files.has(key)) files.set(key, { name: String(name).trim().slice(0, MAX_NAME) || key })
      return doc.getText(`file:${key}`)
    },
    /** Return the shared SHACL shapes that go with file `key`: a Y.Text of their own, so the file holds only data. */
    shapes(key) {
      mustBeFileKey(key)
      mustBeSynced()
      return doc.getText(`shapes:${key}`)
    },
    /** Return the shared files, { key, name, text, shapes }, by name; entries others wrote are checked, not trusted. */
    files() {
      const out = []
      for (const [key, value] of doc.getMap('files').entries()) {
        if (!FILE_KEY.test(key)) continue
        let text, shapes
        try { text = doc.getText(`file:${key}`); shapes = doc.getText(`shapes:${key}`) } catch { continue } // someone made one of them another type
        const name = String((value && typeof value === 'object' && value.name) ?? '').slice(0, MAX_NAME) || key
        out.push({ key, name, text, shapes })
      }
      return out.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }) || a.key.localeCompare(b.key))
    },
    /** Call `cb()` after every change to the room's content, by anyone; return a function that stops it. */
    onUpdate(cb) {
      const handler = () => cb()
      doc.on('update', handler)
      return () => doc.off('update', handler)
    },
    /** Bind a textarea to a section's text; return the binding ({ undo, redo, destroy }). */
    bind(textarea, id, opts) {
      const s = section(id)
      if (!s) throw new Error(`No section ${id} in this room`)
      return bindTextarea(textarea, s.text, opts)
    },
    /** Tell the others what this person is looking at: the lab tab and the section. */
    setFocus(focus) { awareness.setLocalStateField('focus', focus) },
    /** Return who is online: { id, name, colour, focus, me }, this person first. */
    people() {
      const out = []
      for (const [id, state] of awareness.getStates()) {
        if (!state || !state.user) continue
        // the colour goes into a style attribute: only a plain #rrggbb is taken from others
        const name = String(state.user.name ?? '').slice(0, MAX_NAME) || '?'
        const colour = /^#[0-9a-f]{6}$/i.test(state.user.colour) ? state.user.colour : colourOf(name)
        const focus = state.focus && typeof state.focus === 'object' ? { mode: String(state.focus.mode ?? ''), section: typeof state.focus.section === 'string' ? state.focus.section : null } : null
        out.push({ id, name, colour, focus, me: id === doc.clientID })
      }
      return out.sort((a, b) => Number(b.me) - Number(a.me) || a.name.localeCompare(b.name))
    },
    /** Call `cb()` when someone joins, leaves or moves; return a function that stops it. */
    onPeople(cb) {
      const handler = () => cb()
      awareness.on('change', handler)
      return () => awareness.off('change', handler)
    },
    /** Leave the room: close the connection and drop this page's copy of it. */
    leave() {
      statusListeners.clear()
      provider.destroy()
      doc.destroy()
    },
  }
}
