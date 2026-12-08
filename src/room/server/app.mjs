// The room server of the RETE lab: one Yjs document per room, shared over WebSocket and kept in memory.
// The sync protocol is y-websocket's (`setupWSConnection`); this module adds what a public server needs:
// an Origin allow-list, an optional class password, room names, limits on rooms and people, and dropping
// rooms nobody used for a day.
// The documents live in the module-level `docs` map of @y/websocket-server, so run one server per process.
import { createHash, timingSafeEqual } from 'node:crypto'
import http from 'node:http'
import { WebSocketServer } from 'ws'
import { docs, setupWSConnection } from '@y/websocket-server/utils'

/** Room names: 3 to 48 lower-case letters, digits and dashes (the lab makes the same check). */
export const ROOM_NAME = /^[a-z0-9][a-z0-9-]{2,47}$/

/**
 * Close codes. y-websocket clients stop reconnecting after a code from 4400 to 4499, so a refusal is
 * sent as accept-then-close: a refused upgrade would make the client retry forever.
 */
export const CLOSE = { password: 4401, forbidden: 4403, full: 4429 }

/**
 * Return true when a browser at `origin` may connect: an exact entry of `allowed`, or an entry
 * ending in ":*" (any port). Pages opened from disk send the origin "null", allowed only with `allowFile`.
 */
export function originAllowed(origin, allowed, allowFile = false) {
  if (origin === 'null') return allowFile
  if (!origin) return false
  return allowed.some((entry) => (entry.endsWith(':*') ? new RegExp(`^${escape(entry.slice(0, -2))}:\\d+$`).test(origin) || origin === entry.slice(0, -2) : origin === entry))
}
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

const digest = (s) => createHash('sha256').update(s).digest()
/**
 * Return true when `given` is the class `password`, or when there is no password. Both are hashed first, so
 * the comparison takes the same time whatever the length or the first wrong character.
 */
export function keyMatches(given, password) {
  if (!password) return true
  return typeof given === 'string' && timingSafeEqual(digest(given), digest(password))
}

/** Return the class password a WebSocket URL carries ("/room?key=..."), or null. */
export function keyOf(url) {
  try {
    return new URL(url, 'http://room').searchParams.get('key')
  } catch {
    return null
  }
}

/** Return the room a WebSocket URL path names ("/kg-1208-x7f2?..." -> "kg-1208-x7f2"); "" if it is malformed. */
export function roomOf(url) {
  try {
    return decodeURIComponent(new URL(url, 'http://room').pathname.slice(1))
  } catch {
    return ''
  }
}

/**
 * Create a room server. Nothing listens until `listen` is called.
 * `origins`: browser origins allowed to connect; `allowFile`: also pages opened from disk;
 * `password`: the class password every connection must give as `?key=`, refused with 4401 ('' for none);
 * `maxRooms`, `maxClients` (per room): limits, refused with close code 4429;
 * `idleHours`: drop a room nobody has been in for this long; `maxPayload`: largest message in bytes,
 * above the size of a whole room, since a client resends all it holds after a server restart.
 * Return { listen(port, host) -> Promise<port>, close() -> Promise, stats() }.
 */
export function createRoomServer({
  origins = [],
  allowFile = false,
  password = '',
  maxRooms = 100,
  maxClients = 80,
  idleHours = 24,
  maxPayload = 16 * 1024 * 1024,
  sweepMs = 60_000,
  log = console,
} = {}) {
  const wss = new WebSocketServer({ noServer: true, maxPayload })
  const emptySince = new Map()

  const stats = () => ({ rooms: docs.size, clients: [...docs.values()].reduce((n, doc) => n + doc.conns.size, 0) })

  const server = http.createServer((req, res) => {
    const path = new URL(req.url, 'http://room').pathname
    if (req.method === 'GET' && path === '/health') {
      res.writeHead(200, { 'content-type': 'application/json', 'access-control-allow-origin': '*', 'cache-control': 'no-store' })
      res.end(JSON.stringify({ status: 'ok', password: Boolean(password), ...stats() }))
    } else if (req.method === 'GET' && path === '/') {
      res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' })
      res.end('<!doctype html><meta charset="utf-8"><title>RETE lab room server</title><p>The room server of the RETE lab is awake. Join a room from the lab.</p>\n')
    } else {
      res.writeHead(404, { 'content-type': 'text/plain' })
      res.end('not found\n')
    }
  })

  /** Return why a connection is refused ({ code, reason }), or null to let it in. */
  function refusal(req, room) {
    if (!originAllowed(req.headers.origin, origins, allowFile)) return { code: CLOSE.forbidden, reason: 'This page may not use this room server' }
    const key = keyOf(req.url)
    if (!keyMatches(key, password)) return { code: CLOSE.password, reason: key ? 'The class password is wrong' : 'This room server asks for the class password' }
    if (!ROOM_NAME.test(room)) return { code: CLOSE.forbidden, reason: 'Room names are 3 to 48 lower-case letters, digits and dashes' }
    const doc = docs.get(room)
    if (!doc && docs.size >= maxRooms) return { code: CLOSE.full, reason: 'The server has too many rooms: try again later' }
    if (doc && doc.conns.size >= maxClients) return { code: CLOSE.full, reason: `The room is full (${maxClients} people)` }
    return null
  }

  server.on('upgrade', (req, socket, head) => {
    wss.handleUpgrade(req, socket, head, (ws) => {
      // ws reports a message above maxPayload as an error event, then closes with 1009;
      // without a listener the error would stop the whole server.
      ws.on('error', (err) => log.info(`connection error: ${err.message}`))
      const room = roomOf(req.url)
      const no = refusal(req, room)
      if (no) {
        log.info(`refused ${req.headers.origin || 'no origin'} for "${room.slice(0, 60)}": ${no.reason}`)
        ws.close(no.code, no.reason)
        return
      }
      setupWSConnection(ws, req, { docName: room })
    })
  })

  function sweep(now = Date.now()) {
    for (const [room, doc] of docs) {
      if (doc.conns.size > 0) {
        emptySince.delete(room)
      } else if (!emptySince.has(room)) {
        emptySince.set(room, now)
      } else if (now - emptySince.get(room) >= idleHours * 3_600_000) {
        docs.delete(room)
        emptySince.delete(room)
        doc.destroy()
        log.info(`dropped room "${room}", empty for ${idleHours} h`)
      }
    }
  }
  const timer = setInterval(sweep, sweepMs)
  timer.unref()

  return {
    stats,
    sweep,
    listen(port = 7860, host = '0.0.0.0') {
      return new Promise((resolve, reject) => {
        server.once('error', reject)
        server.listen(port, host, () => resolve(server.address().port))
      })
    },
    /** Stop: close every connection and forget every room, as a restart of the Space does. */
    close() {
      clearInterval(timer)
      for (const ws of wss.clients) ws.terminate()
      for (const doc of docs.values()) doc.destroy()
      docs.clear()
      return new Promise((resolve) => {
        wss.close()
        server.close(() => resolve())
        server.closeAllConnections()
      })
    },
  }
}
