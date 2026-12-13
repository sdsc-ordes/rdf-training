# Knowledge graphs course

Slides, hands-on material and checks for an introductory course on RDF knowledge graphs:
triples, SHACL, SPARQL, LLM-assisted KG building and graph RAG, using a recipe knowledge graph.

Formats: 2 h workshop · 2×3 h in two parts · 6 h day — assembled from the same slide modules.

## Course contents

- **Building blocks:** triples, IRIs, Turtle, Linked Data
- **The RDF stack:** what a knowledge graph contains and the W3C standards (RDFS, OWL, SKOS, SHACL, SPARQL)
- **Property graphs:** the other common graph model, compared with RDF, and when it fits better
- **Modelling:** competency questions, classes and properties, SKOS value lists, reuse of vocabularies
- **Validation:** SHACL shapes and validation reports
- **LLMs build graphs:** drafting, extraction, the generate–validate–repair loop
- **Querying:** SPARQL patterns, property paths, aggregates, federation
- **Architectures** (full day): mapping, storage, serving the graph
- **Graph RAG:** LLM-built graphs, text-to-SPARQL, hybrid vector and graph retrieval
- **Use cases and tools** (full day): industry, health and public-sector examples

Hands-on, in the browser: model the recipe domain · generate, validate and repair data with an LLM · query the recipe graph.

## Quickstart

```sh
direnv allow         # or: just shell  (nix dev shell: Node 24, uv, just, Chromium)
just setup           # uv sync + npm ci (also of the room server)
just dev             # live slides (or: just dev src/slides/full-day.md)
just build           # site + decks + lab → _site/
just export          # PDFs → _site/pdf/
just refs            # after editing src/slides/references.toml or Sources lines
just check           # everything CI runs; `just` lists the recipes
```

Once the checks on `main` pass, `.github/workflows/pages.yml` publishes `_site/` to
<https://sdsc-ordes.github.io/rdf-training/>: hub, `decks/`, and the RETE lab at `lab/`.

## Layout

| Path | Contents |
|---|---|
| `src/slides/` | Slidev decks (one `.md` per format, one per part for 2×3 h) and `modules/` |
| `src/site/` | VitePress course hub: links to the decks and the RETE lab |
| `src/hands-on/` | exercise files: starter model, LLM prompts, buggy data, queries |
| `src/data/` | `ontology/` (classes and properties, SKOS value lists, SHACL Core shapes), `instances.ttl` (countries, units, foods, people, recipes), `shacl-advanced.ttl` (SHACL-SPARQL and rules) |
| `src/kgcourse/` | Python helpers behind the tests and generators |
| `tests/` | checks for data, shapes, queries, slide code and bibliographies |
| `src/rete/` | RETE lab: script that builds the `.rete` file and the self-contained query page |
| `src/room/` | class room of the lab: `client/` (shared sections, bundled into the page) and `server/` (Yjs room server, a Hugging Face Space) |
| `docs/` | RETE lab as built by `just rete`: `index.html` (one self-contained page, with its guide), `data/recipes.rete`; published at `lab/` |
| `docs/course-design/` | course design brief: modules, minutes per format, errata |
| `external/sdsc-slides/` | SDSC slide kit (update: `uv run tools/scripts/update-sdsc-kit.py`) |
| `tools/` | `nix/` dev shell, `images/` room server image, `scripts/` build, export and slide checks |
