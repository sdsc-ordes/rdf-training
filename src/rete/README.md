# RETE lab

Sources of the lab built into `docs/` and published at `lab/` of the course site: a self-contained HTML page that runs SPARQL over
[rete](https://github.com/caviri/rete) files in the browser.

| File | Role |
|---|---|
| `build-rete.sh` | builds `docs/data/recipes.rete` from `src/data/` with the rete CLI, then calls `build-lab.mjs` |
| `build-lab.mjs` | inlines the engine, the class room client (`src/room/client/`, bundled with esbuild), the example recipes (Turtle), the course queries, the course shapes, the broken files, the hands-on starters and prompts and a world outline into `lab.html` → `docs/index.html` |
| `lab.html` | the page template: one tab per hands-on (steps, the file, a drawing, the SHACL report or the SPARQL answer as table, cards or map), the teacher's Class tab and About (prompts, links, AI disclosure) |
| `check-lab.mjs` | browser checks of `docs/index.html`, then two windows in one class room through a local room server; `--shots` rewrites `docs/img/` |

```sh
just rete         # bash src/rete/build-rete.sh
just check-rete   # node src/rete/check-lab.mjs; needs just room-setup
```

`RETE_VERSION` in `build-rete.sh` and `rete-graph` in `package.json` must be the same version.
Every tab works on one Turtle file, kept in the browser's local storage, so hands-on 3 starts from the model of hands-on 2.
Validate checks the file against the shapes in it; Run queries it. Buttons add and remove the example recipes, the course
shapes and the LLM's first attempt (`b11`) as marked blocks at the end of the file.

Hands-on numbering on the slides and in the lab differs from the folder names, which predate the warm-up becoming hands-on 1:

| Hands-on | Slides module | Files |
|---|---|---|
| 1 · Sentences to triples | `m01-building-blocks/parts/03-warm-up.md` | starter in `build-lab.mjs` |
| 2 · Model the recipe domain | `h1-model` | `src/hands-on/h1-model/` |
| 3 · Generate, validate, repair | `h2-generate-validate` | `src/hands-on/h2-validate/` |
| 4 · Ask the recipe graph | `h3-query` | `src/hands-on/h3-query/` |

## Class room

**Join your table** in the top bar joins the class room on the room server (`src/room/server/`, a Hugging Face Space).
Everyone at a table types the same table number and edits one file together (Yjs text `file:table-<n>`, `file` in
`room.mjs`); it replaces the person's own file until they leave. Each browser keeps a copy of its table's file, and
**Put back your table's file** returns it when the server has forgotten the room.
The teacher joins with **Teacher** ticked and no table: the Class tab lists the tables' files live, shows one read-only,
and merges the ticked ones into one graph (each file parsed on its own; the example recipes and course shapes left out),
which can go into the teacher's file or be downloaded.
Nothing connects until someone joins: a link with `#room=<name>` opens the join dialog.

| Where | What |
|---|---|
| `src/room/client/` | `text.mjs` (diff and rebase), `textarea.mjs` (binding), `classgraph.mjs` (class graph, merged reports), `room.mjs` (table files, sections, people) |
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
At the end, download the merged graph from the Class tab: the server keeps rooms in memory only, and drops a room
nobody used for a day.
