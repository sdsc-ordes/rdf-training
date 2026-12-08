// Start the room server from environment variables. On a Hugging Face Space, PORT is 7860.
//   PORT, HOST              where to listen (7860, 0.0.0.0); PORT=0 picks a free port
//   ROOM_ORIGINS            comma-separated browser origins allowed to connect; "host:*" allows any port
//   ROOM_ALLOW_FILE=1       also allow labs opened from disk (origin "null")
//   ROOM_PASSWORD           the class password every person must give to join a room; unset: no password
//   ROOM_MAX_ROOMS, ROOM_MAX_CLIENTS, ROOM_IDLE_HOURS   limits (100 rooms, 80 people a room, 24 h)
import { createRoomServer } from './app.mjs'

const env = process.env
const DEFAULT_ORIGINS = 'https://sdsc-ordes.github.io,http://localhost:*,http://127.0.0.1:*'

function int(name, fallback, min = 1) {
  const value = env[name]
  if (value === undefined || value === '') return fallback
  const n = Number(value)
  if (!Number.isInteger(n) || n < min) throw new Error(`${name} must be a whole number of at least ${min}, not "${value}"`)
  return n
}

const host = env.HOST || '0.0.0.0'
// spaces at either end are dropped here and in the lab, so a pasted password still matches
const password = (env.ROOM_PASSWORD || '').trim()
const room = createRoomServer({
  origins: (env.ROOM_ORIGINS || DEFAULT_ORIGINS).split(',').map((s) => s.trim()).filter(Boolean),
  allowFile: env.ROOM_ALLOW_FILE === '1',
  password,
  maxRooms: int('ROOM_MAX_ROOMS', 100),
  maxClients: int('ROOM_MAX_CLIENTS', 80),
  idleHours: int('ROOM_IDLE_HOURS', 24),
})
const port = await room.listen(int('PORT', 7860, 0), host)
console.info(`room server listening on ${host}:${port}${password ? ', class password required' : ''}`)
for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, () => room.close().then(() => process.exit(0)))
