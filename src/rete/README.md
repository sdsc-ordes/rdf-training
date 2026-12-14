# RETE lab

Sources of the lab built into `docs/` and published at `lab/` of the course site: a self-contained HTML page that runs SPARQL over
[rete](https://github.com/caviri/rete) files in the browser.

| File | Role |
|---|---|
| `build-rete.sh` | builds `docs/data/recipes.rete` from `src/data/` with the rete CLI, then calls `build-lab.mjs` |
| `build-lab.mjs` | inlines the engine, the class room client (`src/room/client/`, bundled with esbuild), the graph, the course queries, the course shapes, the broken files, the hands-on starters and prompts and a world outline into `lab.html` → `docs/index.html` |
| `lab.html` | the page template: Welcome, Create KG (Turtle/JSON-LD, graph preview, dataset card, Hands-on 1 and 2 starters), Validate KG (SHACL), Query KG (SPARQL; table, cards, map), the class room and the Guide (the four hands-on, more exercises, AI disclosure) |
| `check-lab.mjs` | browser checks of `docs/index.html`, then two windows in one class room through a local room server; `--shots` rewrites `docs/img/` |

```sh
just rete         # bash src/rete/build-rete.sh
just check-rete   # node src/rete/check-lab.mjs; needs just room-setup
```

`RETE_VERSION` in `build-rete.sh` and `rete-graph` in `package.json` must be the same version.
Everything is in the one page: the four hands-on of the slides, more exercises and the AI disclosure are its Guide tab.
The Create KG text is kept in the browser's local storage, so hands-on 3 can start from the model of hands-on 2.

Hands-on numbering on the slides and in the lab differs from the folder names, which predate the warm-up becoming hands-on 1:

| Hands-on | Slides module | Files |
|---|---|---|
| 1 · Sentences to triples | `m01-building-blocks/parts/03-warm-up.md` | starter in `build-lab.mjs` |
| 2 · Model the recipe domain | `h1-model` | `src/hands-on/h1-model/` |
| 3 · Generate, validate, repair | `h2-generate-validate` | `src/hands-on/h2-validate/` |
| 4 · Ask the recipe graph | `h3-query` | `src/hands-on/h3-query/` |

## Class room

**Class room** in the top bar joins a room on the room server (`src/room/server/`, a Hugging Face Space).
In a room, each editor shows the person's own text or one shared section, which everyone can edit at once
(Yjs). Starters, course queries, broken files and opened files always go to the person's own text.
Each data section is parsed on its own: the class graph (dataset `class`) joins those that parse, and
Validate KG can check a graph against every shared shapes section, each on its own.
Nothing connects until someone joins: a link with `#room=<name>` opens the join dialog.
A table number in the dialog's **Table** field joins `<name>-table-<number>`, an ordinary room of the server behind the
same password, so each table can work in a room of its own from the one class link (`tableRoom` in `room.mjs`).

| Where | What |
|---|---|
| `src/room/client/` | `text.mjs` (diff and rebase), `textarea.mjs` (binding), `classgraph.mjs` (class graph, merged reports), `room.mjs` (sections, people) |
| `src/room/server/` | the room server and the Space card (its `README.md`) |
| `tools/images/room.Containerfile` | the Space's Dockerfile |

The lab offers the room server named by `ROOM_SERVER` at build time; the Pages workflow takes it from the
repository variable `ROOM_SERVER`, e.g. `wss://<user>-rete-lab-room.hf.space`. Without it, the join
dialog asks for the address. For a local run: `just room-serve`, then join with server `ws://localhost:7860`.

Before a class: set the class password as the Space secret `ROOM_PASSWORD` (this restarts the Space), check
`https://<space>.hf.space/health` (it wakes the Space and shows `"password":true`), then in the join dialog
pick a room name (**make a new name**), type the password and press **Copy invite link**. The invite link
(`#room=<name>&key=<password>`, `inviteHash` in `room.mjs`) holds the password, so people only type their name and
table. Send it by chat or email, never on a slide or a public page, and change `ROOM_PASSWORD` after the course.
The lab takes the password out of the address bar at once and keeps it in the tab (sessionStorage).
At the end, download the sections from the sidebar: the server keeps rooms in memory only, and drops a room
nobody used for a day.
