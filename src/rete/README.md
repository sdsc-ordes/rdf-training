# RETE lab

Sources of the lab built into `docs/` and published at `lab/` of the course site: a self-contained HTML page that runs SPARQL over
[rete](https://github.com/caviri/rete) files in the browser.

| File | Role |
|---|---|
| `build-rete.sh` | builds `docs/data/recipes.rete` from `src/data/` with the rete CLI, then calls `build-lab.mjs` |
| `build-lab.mjs` | inlines the engine, the graph, the course queries, the course shapes, the broken files, the hands-on starters and prompts and a world outline into `lab.html` → `docs/index.html` |
| `lab.html` | the page template: Welcome, Create KG (Turtle/JSON-LD, graph preview, dataset card, Hands-on 1 and 2 starters), Validate KG (SHACL), Query KG (SPARQL; table, cards, map) and the Guide (the four hands-on, more exercises, AI disclosure) |
| `check-lab.mjs` | browser checks of `docs/index.html`; `--shots` rewrites `docs/img/` |

```sh
just rete         # bash src/rete/build-rete.sh
just check-rete   # node src/rete/check-lab.mjs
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
