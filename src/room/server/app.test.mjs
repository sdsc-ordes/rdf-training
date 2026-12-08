// Tests of the room server with real y-websocket clients.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import WebSocket from 'ws'
import * as Y from 'yjs'
import { WebsocketProvider } from 'y-websocket'
import fc from 'fast-check'
import { CLOSE, createRoomServer, keyMatches, keyOf, originAllowed, roomOf } from './app.mjs'

const ORIGIN = 'http://localhost:5173'
const quiet = { info() {} }
/** A WebSocket class for y-websocket that sends an Origin header, as browsers do. */
const from = (origin) => class extends WebSocket {
  constructor(url, protocols) { super(url, protocols, origin ? { origin } : {}) }
}

async function until(check, ms = 5000) {
  const end = Date.now() + ms
  while (!check()) {
    if (Date.now() > end) throw new Error(`timed out waiting for ${check}`)
    await new Promise((r) => setTimeout(r, 20))
  }
}

async function start(opts = {}, port = 0) {
  const server = createRoomServer({ origins: ['http://localhost:*'], log: quiet, ...opts })
  const at = await server.listen(port, '127.0.0.1')
  return { server, url: `ws://127.0.0.1:${at}`, port: at }
}

function client(url, room, origin = ORIGIN, params = {}) {
  const doc = new Y.Doc()
  const provider = new WebsocketProvider(url, room, doc, { WebSocketPolyfill: from(origin), disableBc: true, maxBackoffTime: 100, params })
  const closed = []
  provider.on('closed', (event) => closed.push(event))
  return { doc, provider, closed, text: () => doc.getText('t').toString() }
}
const stop = (...clients) => clients.forEach((c) => { c.provider.destroy(); c.doc.destroy() })

test('originAllowed takes exact origins, any port for ":*", and files only when asked', () => {
  const allowed = ['https://sdsc-ordes.github.io', 'http://localhost:*']
  assert.ok(originAllowed('https://sdsc-ordes.github.io', allowed))
  assert.ok(originAllowed('http://localhost:5173', allowed))
  assert.ok(originAllowed('http://localhost', allowed))
  assert.ok(!originAllowed('http://localhost.evil.example', allowed))
  assert.ok(!originAllowed('https://sdsc-ordes.github.io.evil.example', allowed))
  assert.ok(!originAllowed(undefined, allowed))
  assert.ok(!originAllowed('null', allowed))
  assert.ok(originAllowed('null', allowed, true))
  assert.equal(roomOf('/kg-1208-ab?x=1'), 'kg-1208-ab')
  assert.equal(roomOf('/%E0%A4%A'), '')
})

test('health answers with the number of rooms and people', async () => {
  const { server, port } = await start()
  try {
    const res = await fetch(`http://127.0.0.1:${port}/health`)
    assert.equal(res.status, 200)
    assert.equal(res.headers.get('access-control-allow-origin'), '*')
    assert.deepEqual(await res.json(), { status: 'ok', password: false, rooms: 0, clients: 0 })
    assert.equal((await fetch(`http://127.0.0.1:${port}/nope`)).status, 404)
  } finally {
    await server.close()
  }
})

test('two people in a room see each other\'s text', async () => {
  const { server, url } = await start()
  const a = client(url, 'kg-test-one')
  const b = client(url, 'kg-test-one')
  try {
    a.doc.getText('t').insert(0, 'ex:a ex:p ex:o .')
    await until(() => b.text() === 'ex:a ex:p ex:o .')
    b.doc.getText('t').insert(0, '# hi\n')
    await until(() => a.text() === '# hi\nex:a ex:p ex:o .')
    assert.deepEqual(server.stats(), { rooms: 1, clients: 2 })
  } finally {
    stop(a, b)
    await server.close()
  }
})

test('after a restart the people still connected bring the room back', async () => {
  let { server, url, port } = await start()
  const a = client(url, 'kg-test-restart')
  try {
    await until(() => a.provider.synced)
    a.doc.getText('t').insert(0, 'kept')
    await until(() => server.stats().rooms === 1)
    await server.close() // the Space restarts: every room is gone from memory
    ;({ server } = await start({}, port))
    await until(() => server.stats().clients === 1, 10000)
    const late = client(url, 'kg-test-restart')
    await until(() => late.text() === 'kept', 10000)
    stop(late)
  } finally {
    stop(a)
    await server.close()
  }
})

test('the server refuses other origins and bad room names, and the client stops trying', async () => {
  const { server, url } = await start()
  const stranger = client(url, 'kg-test-two', 'https://evil.example')
  const noOrigin = client(url, 'kg-test-two', null)
  const badName = client(url, 'Bad_Name')
  try {
    await until(() => stranger.closed.length && noOrigin.closed.length && badName.closed.length)
    for (const c of [stranger, noOrigin, badName]) assert.equal(c.closed[0].code, CLOSE.forbidden)
    await new Promise((r) => setTimeout(r, 400))
    for (const c of [stranger, noOrigin, badName]) assert.equal(c.closed.length, 1, 'no new attempt')
    assert.equal(server.stats().rooms, 0)
  } finally {
    stop(stranger, noOrigin, badName)
    await server.close()
  }
})

test('keyMatches accepts exactly the password, and anything when there is none', () => {
  fc.assert(fc.property(fc.string(), fc.string(), (given, password) => keyMatches(given, password) === (password === '' || given === password)))
  fc.assert(fc.property(fc.string({ minLength: 1 }), (password) => !keyMatches(null, password) && keyMatches(password, password)))
  assert.equal(keyOf('/kg-1208-ab?key=tulip%20anchor'), 'tulip anchor')
  assert.equal(keyOf('/kg-1208-ab'), null)
})

test('with a class password, only those who give it get in, and the others stop trying', async () => {
  const { server, url, port } = await start({ password: 'tulip anchor' })
  const none = client(url, 'kg-test-key')
  const wrong = client(url, 'kg-test-key', ORIGIN, { key: 'tulip' })
  const ann = client(url, 'kg-test-key', ORIGIN, { key: 'tulip anchor' })
  const bob = client(url, 'kg-test-key', ORIGIN, { key: 'tulip anchor' })
  try {
    await until(() => none.closed.length && wrong.closed.length)
    assert.deepEqual([none, wrong].map((c) => [c.closed[0].code, c.closed[0].reason]),
      [[CLOSE.password, 'This room server asks for the class password'], [CLOSE.password, 'The class password is wrong']])
    ann.doc.getText('t').insert(0, 'ex:a ex:p ex:o .')
    await until(() => bob.text() === 'ex:a ex:p ex:o .')
    await new Promise((r) => setTimeout(r, 400))
    assert.equal(none.closed.length + wrong.closed.length, 2, 'no new attempt')
    assert.equal(none.text(), '')
    assert.deepEqual(server.stats(), { rooms: 1, clients: 2 })
    assert.equal((await (await fetch(`http://127.0.0.1:${port}/health`)).json()).password, true)
  } finally {
    stop(none, wrong, ann, bob)
    await server.close()
  }
})

test('the server refuses a room too many and a person too many', async () => {
  const { server, url } = await start({ maxRooms: 1, maxClients: 1 })
  const first = client(url, 'kg-test-full')
  try {
    await until(() => first.provider.synced)
    const second = client(url, 'kg-test-full')
    const other = client(url, 'kg-test-other')
    await until(() => second.closed.length && other.closed.length)
    assert.equal(second.closed[0].code, CLOSE.full)
    assert.equal(other.closed[0].code, CLOSE.full)
    assert.match(second.closed[0].reason, /full/)
    stop(second, other)
  } finally {
    stop(first)
    await server.close()
  }
})

test('a message above maxPayload closes the connection', async () => {
  const { server, url } = await start({ maxPayload: 1024 })
  const ws = new WebSocket(`${url}/kg-test-big`, { origin: ORIGIN })
  try {
    await new Promise((resolve, reject) => { ws.once('open', resolve); ws.once('error', reject) })
    const code = await new Promise((resolve) => {
      ws.once('close', resolve)
      ws.send(new Uint8Array(4096))
    })
    assert.equal(code, 1009)
  } finally {
    ws.terminate()
    await server.close()
  }
})

test('a room nobody was in for idleHours is dropped', async () => {
  const { server, url } = await start({ idleHours: 1 })
  const a = client(url, 'kg-test-idle')
  try {
    await until(() => a.provider.synced)
    stop(a)
    await until(() => server.stats().clients === 0)
    const now = Date.now()
    server.sweep(now)
    server.sweep(now + 3_599_000)
    assert.equal(server.stats().rooms, 1, 'kept before an hour')
    server.sweep(now + 3_600_000)
    assert.equal(server.stats().rooms, 0)
  } finally {
    await server.close()
  }
})
