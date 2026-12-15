// Tests of joinRoom against the room server, run as its own process as on the Space.
import { after, before, test } from 'node:test'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import WebSocket from 'ws'
import fc from 'fast-check'
import { ROOM_NAME, WRONG_PASSWORD, inviteHash, joinRoom, joinSections, newRoomName, roomName, splitTableRoom, tableFile, tableName, tableRoom, takeKey } from './room.mjs'

const MAIN = new URL('../server/main.mjs', import.meta.url).pathname
/** WebSocket that sends an Origin header, as a browser on the lab's page does. */
class BrowserLike extends WebSocket {
  constructor(url, protocols) { super(url, protocols, { origin: 'http://localhost:5173' }) }
}

const KEY = 'tulip anchor'
let server
let url
before(async () => {
  server = spawn(process.execPath, [MAIN], { env: { ...process.env, PORT: '0', HOST: '127.0.0.1', ROOM_ORIGINS: 'http://localhost:*', ROOM_PASSWORD: ` ${KEY}\n` }, stdio: ['ignore', 'pipe', 'inherit'] })
  url = await new Promise((resolve, reject) => {
    server.once('exit', (code) => reject(new Error(`room server exited (${code})`)))
    server.stdout.on('data', (chunk) => {
      const m = /listening on ([\d.]+):(\d+)/.exec(String(chunk))
      if (m) resolve(`ws://${m[1]}:${m[2]}`)
    })
  })
})
after(() => server.kill())

async function until(check, ms = 5000) {
  const end = Date.now() + ms
  while (!check()) {
    if (Date.now() > end) throw new Error(`timed out waiting for ${check}`)
    await new Promise((r) => setTimeout(r, 20))
  }
}
const join = (room, name, key = ` ${KEY} `) => joinRoom({ server: url, room, name, key, WebSocketPolyfill: BrowserLike })

test('room names are cleaned, checked and made unique', () => {
  assert.equal(roomName('  KG Day 1 '), 'kg-day-1')
  assert.equal(roomName('a'), null)
  assert.match(newRoomName('kg', new Date(2026, 11, 8)), /^kg-1208-[a-z0-9]{4}$/)
  assert.throws(() => join('Bad Name', 'ann'), /Room names/)
  assert.throws(() => joinRoom({ server: 'http://x', room: 'kg-ok', name: 'ann' }), /ws:\/\//)
  assert.throws(() => join('kg-ok', '  '), /your name/)
})

// room names as roomName makes them, and tables as tableName makes them
const rooms = fc.stringMatching(ROOM_NAME).map(roomName).filter(Boolean)
const tables = fc.stringMatching(/^[a-z0-9]{1,12}$/)

test('a table gets a room of its own inside the class room, and the room name gives both back', () => {
  assert.equal(tableRoom('kg-1208-x7f2', ' Table 3 '), 'kg-1208-x7f2-table-3')
  assert.equal(tableRoom('kg-1208-x7f2', ''), 'kg-1208-x7f2')
  assert.equal(tableRoom('a', '3'), null)
  assert.equal(tableRoom('k'.repeat(45), '3'), null)
  assert.equal(tableName('Table 12'), '12')
  assert.deepEqual(splitTableRoom('kg-1208-x7f2'), { room: 'kg-1208-x7f2', table: '' })
  fc.assert(fc.property(rooms, tables, (room, table) => {
    const name = tableRoom(room, table)
    if (room.length + '-table-'.length + table.length > 48) return name === null
    return ROOM_NAME.test(name) && name !== room && JSON.stringify(splitTableRoom(name)) === JSON.stringify({ room, table })
  }))
  // any room name, also one that already holds a table, or `-table-` in the class room's own name
  const named = fc.oneof(rooms, fc.tuple(rooms, tables).map(([r, t]) => `${r}-table-${t}`).filter((n) => ROOM_NAME.test(n)))
  fc.assert(fc.property(named, (name) => {
    const { room, table } = splitTableRoom(name)
    return tableRoom(room, table) === name
  }))
})

test('an invite link holds the class room and the password, and gives them back', () => {
  assert.equal(inviteHash({ room: 'kg-1208-x7f2-table-3', key: ' tulip anchor ' }), 'room=kg-1208-x7f2&key=tulip+anchor')
  assert.equal(inviteHash({ room: 'kg-1208-x7f2', key: 'k', server: 'wss://a.hf.space', defaultServer: 'wss://a.hf.space' }), 'room=kg-1208-x7f2&key=k')
  assert.deepEqual(takeKey('#room=kg-1208-x7f2&q=SELECT'), { key: '', rest: 'room=kg-1208-x7f2&q=SELECT' })
  const lab = 'wss://rete-lab-room.hf.space'
  const servers = fc.constantFrom('', lab, 'ws://localhost:7860')
  // any password a person can type, with the characters a link gives a meaning to: & = # + % and spaces
  const keys = fc.oneof(fc.string({ unit: 'grapheme' }), fc.string({ unit: fc.constantFrom('&', '=', '#', '+', '%', '?', ' ', 'a', 'é', '🍅') }))
  fc.assert(fc.property(rooms, fc.option(tables, { nil: '' }), keys, servers, fc.string({ unit: 'grapheme' }), (room, table, key, server, q) => {
    const hash = inviteHash({ room: tableRoom(room, table) ?? room, key, server, defaultServer: lab })
    const { key: back, rest } = takeKey(`#${hash}&q=${encodeURIComponent(q)}`)
    const p = new URLSearchParams(rest)
    return back === key.trim() && !p.has('key') && p.get('room') === room && p.get('q') === q &&
      (p.get('server') ?? '') === (server === lab ? '' : server)
  }))
})

test('two people share sections, their names and texts, and see each other', async () => {
  const room = newRoomName('kg-test')
  const ann = join(room, 'Ann')
  const bob = join(room, 'Bob')
  try {
    assert.throws(() => ann.create('data', 'early'), /not loaded/)
    await Promise.all([ann.synced, bob.synced])
    assert.equal(ann.status.state, 'online')
    const changes = []
    bob.onChange((c) => changes.push(c))
    const id = ann.create('data', 'Pasta', '@prefix ex: <http://example.org/> .\r\nex:a ex:p ex:o .')
    const second = bob.create('data', 'Pasta') // the same name, at the same time: two sections, none lost
    ann.create('query', 'Recipes')
    await until(() => bob.list('data').length === 2 && ann.list('data').length === 2 && bob.list('query').length === 1)
    assert.equal(bob.get(id).text.toString(), '@prefix ex: <http://example.org/> .\nex:a ex:p ex:o .')
    assert.equal(bob.get(id).author, 'Ann')
    assert.ok(changes.some((c) => c.ids.has(id) && !c.local))
    bob.trash(id)
    await until(() => ann.get(id).trashed)
    assert.deepEqual(ann.list('data').map((s) => s.id), [second, id], 'trashed sections last')
    ann.restore(id)
    ann.rename(id, 'Pasta and sauces')
    await until(() => bob.get(id).name === 'Pasta and sauces' && !bob.get(id).trashed)
    ann.setFocus({ mode: 'create', section: id })
    await until(() => bob.people().length === 2 && bob.people().some((p) => p.focus && p.focus.section === id))
    assert.deepEqual(bob.people().map((p) => [p.name, p.me]), [['Bob', true], ['Ann', false]])
    assert.equal(joinSections(ann.list('data').filter((s) => s.id === id).map((s) => ({ name: s.name, text: s.text.toString() }))),
      '# ---- Pasta and sauces ----\n@prefix ex: <http://example.org/> .\nex:a ex:p ex:o .\n')
  } finally {
    ann.leave()
    bob.leave()
  }
})

test('a table shares one file and its shapes, which the teacher sees with the files of the other tables', async () => {
  assert.deepEqual(tableFile(' Table 3 '), { key: 'table-3', name: 'Table 3' })
  assert.equal(tableFile(''), null)
  const room = newRoomName('kg-test')
  const ann = join(room, 'Ann')
  const bob = join(room, 'Bob')
  const teacher = join(room, 'Robin')
  try {
    assert.throws(() => ann.file('table-3'), /not loaded/)
    assert.throws(() => ann.shapes('table-3'), /not loaded/)
    await Promise.all([ann.synced, bob.synced, teacher.synced])
    assert.throws(() => ann.file('Table 3'), /File keys/)
    assert.throws(() => ann.shapes('Table 3'), /File keys/)
    let updates = 0
    teacher.onUpdate(() => { updates++ })
    // both open table 3 at the same moment: one text, nothing lost
    const a = ann.file('table-3', 'Table 3')
    const b = bob.file('table-3', 'Table 3')
    a.insert(0, 'ex:a ex:p ex:o .\n')
    b.insert(0, '@prefix ex: <http://example.org/> .\n')
    bob.file('table-12', 'Table 12').insert(0, '# table 12\n')
    await until(() => a.toString() === b.toString() && a.toString().includes('ex:a') && a.toString().includes('@prefix'))
    await until(() => teacher.files().length === 2)
    assert.deepEqual(teacher.files().map((f) => [f.key, f.name]), [['table-3', 'Table 3'], ['table-12', 'Table 12']], 'tables by number')
    assert.equal(teacher.files()[0].text.toString(), a.toString())
    // the shapes are a text of their own: they never end up in the data
    ann.shapes('table-3').insert(0, '# shapes of table 3\n')
    await until(() => bob.shapes('table-3').toString() === '# shapes of table 3\n' && teacher.files()[0].shapes.toString() === '# shapes of table 3\n')
    assert.equal(b.toString(), a.toString())
    assert.ok(!a.toString().includes('shapes'))
    assert.equal(teacher.files()[1].shapes.toString(), '')
    assert.ok(updates > 0)
  } finally {
    ann.leave()
    bob.leave()
    teacher.leave()
  }
})

test('what another client writes is read safely: names as text, colours only as #rrggbb', async () => {
  const room = newRoomName('kg-test')
  const ann = join(room, 'Ann')
  const rogue = join(room, 'Rogue')
  try {
    await Promise.all([ann.synced, rogue.synced])
    const id = rogue.create('data', 'fine')
    rogue.doc.getMap('sections').get(id).set('name', 42)
    rogue.awareness.setLocalStateField('user', { name: { evil: true }, colour: 'red; background-image: url(https://evil.example/)' })
    rogue.awareness.setLocalStateField('focus', 'not an object')
    await until(() => ann.get(id)?.name === '42' && ann.people().some((p) => p.name === '[object Object]'))
    const other = ann.people().find((p) => !p.me)
    assert.match(other.colour, /^#[0-9a-f]{6}$/)
    assert.equal(other.focus, null)
    assert.deepEqual(ann.list('data').map((s) => s.name), ['42'])
  } finally {
    ann.leave()
    rogue.leave()
  }
})

test('a missing or wrong class password is refused with its own code', async () => {
  for (const [key, reason] of [['', /asks for the class password/], ['tulip', /password is wrong/]]) {
    const eve = join('kg-test-locked', 'Eve', key)
    await assert.rejects(eve.synced, reason)
    assert.equal(eve.status.code, WRONG_PASSWORD)
    eve.leave()
  }
})

test('a refused room says why and stops', async () => {
  const stranger = joinRoom({ server: url, room: 'kg-test-refused', name: 'Eve', WebSocketPolyfill: class extends WebSocket {
    constructor(u, p) { super(u, p, { origin: 'https://evil.example' }) }
  } })
  const seen = []
  stranger.onStatus((s) => seen.push(s.state))
  await assert.rejects(stranger.synced, /may not use this room server/)
  assert.equal(stranger.status.state, 'closed')
  assert.deepEqual(seen, ['closed'])
  stranger.leave()
})
