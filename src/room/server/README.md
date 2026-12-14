---
title: RETE lab room server
sdk: docker
app_port: 7860
pinned: false
license: apache-2.0
short_description: Shared table files for the class room of the RETE lab
---

# RETE lab room server

Yjs WebSocket server for the class room of the [RETE lab](https://sdsc-ordes.github.io/rdf-training/lab/):
the people at each table of the knowledge graph course co-edit one Turtle file, and the teacher merges the tables' files.
The sync protocol is y-websocket's; `app.mjs` adds an Origin allow-list, an optional class password,
room names, limits and dropping idle rooms. Rooms live in memory only: a restart empties them, and the labs still open send
their copy back when they reconnect.

| Path | Answer |
|---|---|
| `/` | a page saying the server is awake |
| `/health` | `{"status":"ok","password":true,"rooms":n,"clients":n}`; `password` says whether one is set |
| `/<room>?key=<password>` | the WebSocket of a room (3 to 48 lower-case letters, digits and dashes) |

| Variable | Default | Meaning |
|---|---|---|
| `PORT`, `HOST` | `7860`, `0.0.0.0` | where to listen; `PORT=0` picks a free port |
| `ROOM_ORIGINS` | `https://sdsc-ordes.github.io,http://localhost:*,http://127.0.0.1:*` | browser origins allowed to connect; `:*` is any port |
| `ROOM_ALLOW_FILE` | unset | `1` also lets labs opened from disk connect |
| `ROOM_PASSWORD` | unset | the class password every person gives to join; a wrong or missing one is refused with close code 4401. On the Space, a **secret** |
| `ROOM_MAX_ROOMS` | `100` | rooms at once; one more is refused with close code 4429 |
| `ROOM_MAX_CLIENTS` | `80` | people in a room |
| `ROOM_IDLE_HOURS` | `24` | a room nobody joined for this long is dropped |

From the repository root:

```sh
just room-setup                         # npm ci of this folder
just test-js                            # tests, with the client's
just room-serve                         # ws://localhost:7860
just room-login                         # once: a Hugging Face token that may write to the Space
just room-deploy <user>/rete-lab-room   # stage _space/ and upload it
```

Docker Spaces need a paid Hugging Face plan (PRO, Team or Enterprise). Create the Space on the website first
(SDK Docker, CPU basic, Public): an upload to a missing Space creates a Gradio Space, and browsers cannot send
a token to a private one. A Space on free CPU sleeps after 48 hours without visits: open its page before a
class to wake it. Each upload, and each change of a variable or secret, restarts the Space and empties its rooms.
The password is checked over wss:// only, with no limit on tries: make it a few words long.
