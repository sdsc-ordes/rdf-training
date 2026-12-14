---
theme: default
title: Knowledge Graphs in Two Parts, part 2
info: Two-part course on RDF knowledge graphs, part 2. LLM-built data, SPARQL and graph RAG.
footer: Knowledge graphs · 2×3 h course, part 2
layout: cover
colorSchema: light
routerMode: hash
fonts:
  sans: Switzer
  serif: Switzer
  mono: Fira Code
  provider: none
exportFilename: kg-two-parts-2
---

<img class="sdsc-cover-logo" src="/SDSC_logo_horizontal_rgb_white.png" alt="Swiss Data Science Center" />

# Knowledge Graphs in Two Parts

Part 2: LLM-built data, SPARQL and graph RAG

<div class="sdsc-meta">Robin Franken · Swiss Data Science Center · 2×3 h course, part 2</div>

---
minutes: 2
---

# Agenda — part 2

<table class="agenda">
  <thead><tr><th>Time</th><th>Session</th><th>Format</th></tr></thead>
  <tbody>
    <tr class="pause"><td>14:00–14:10</td><td>Welcome back and recap of part 1</td><td></td></tr>
    <tr><td>14:10–14:45</td><td><b>Hands-on 3: generate, validate, repair</b><small>Validate LLM-written recipe data with SHACL and send the report back, at most three rounds.</small></td><td><span class="fmt fmt-hands-on">Hands-on</span></td></tr>
    <tr><td>14:45–15:05</td><td><b>Asking questions with SPARQL</b><small>Graph patterns, filters, aggregates and queries across federated endpoints.</small></td><td><span class="fmt">Lecture &amp; Q&amp;A</span></td></tr>
    <tr><td>15:05–15:30</td><td><b>Hands-on 4: query the recipe graph</b><small>Run and change the SPARQL queries that answer the competency questions.</small></td><td><span class="fmt fmt-hands-on">Hands-on</span></td></tr>
    <tr><td>15:30–16:00</td><td><b>Graph RAG: grounding LLMs in knowledge graphs</b><small>Retrieval over entities and relations to give LLM answers context and traceable sources.</small></td><td><span class="fmt">Lecture &amp; Q&amp;A</span></td></tr>
    <tr class="pause"><td>16:00–16:15</td><td>Coffee break</td><td></td></tr>
    <tr><td>16:15–16:30</td><td><b>Knowledge graph architectures: from sources to applications</b><small>Mapping and ETL, triplestores, federated SPARQL endpoints and ways to serve the graph.</small></td><td><span class="fmt">Lecture &amp; Q&amp;A</span></td></tr>
    <tr><td>16:30–16:45</td><td><b>Use cases and tools</b><small>How knowledge graphs are used across domains, and the tooling that supports them.</small></td><td><span class="fmt">Lecture &amp; Q&amp;A</span></td></tr>
    <tr class="pause"><td>16:45–17:00</td><td>Wrap-up and questions</td><td></td></tr>
  </tbody>
</table>

<!--
Times are rough estimates per session; adjust them per event.
One running example in both parts: a recipe knowledge graph.
All four hands-on run in the RETE lab, sdsc-ordes.github.io/rdf-training/lab. The steps are on the hands-on slides and in the lab's tab for each hands-on.
-->

---
minutes: 8
---

# Part 1 in brief

- Facts are triples: subject, predicate, object, with IRIs as global names
- RDF comes with a stack of W3C standards; a property graph puts properties on edges
- A model starts from competency questions; value lists are SKOS concepts
- SHACL shapes check data and report every break with a message
- An LLM can draft RDF, and SHACL checks it before it enters the graph

<p class="nerd-legend"><span class="nerd-tag">NERD</span> marks slides with technical detail. Skip them if you are here for the main ideas.</p>

---
src: ./modules/h2-generate-validate/full.md
---

---
layout: section
---

<div class="sdsc-section-num">07</div>

# Asking questions

SPARQL

---
src: ./modules/m06-sparql/full.md
---

---
src: ./modules/h3-query/full.md
---

---
layout: section
---

<div class="sdsc-section-num">08</div>

# Graphs ground LLMs

Graph RAG

---
src: ./modules/m09-graph-rag/full.md
---

---
layout: section
minutes: 15
---

# Coffee break

Back at 16:15

---
layout: section
---

<div class="sdsc-section-num">09</div>

# Architectures

Mapping, storage and access

---
src: ./modules/m07-architectures/full.md
---

---
layout: section
---

<div class="sdsc-section-num">10</div>

# Use cases and tools

Industry, health and public-sector cases; tools

---
src: ./modules/m08-use-cases/full.md
---

---
minutes: 5
---

# What you can do now

- Read and write triples in Turtle, and choose between RDF and a property graph
- Model a domain from questions, and validate data with SHACL
- Let an LLM build data, and keep it in check
- Ask a knowledge graph questions with SPARQL, and sketch the pipeline that serves it
- Judge when a graph helps an LLM, and when it doesn't

<div class="exercise-meta">
  <span>Slides and data: <b>github.com/sdsc-ordes/rdf-training</b> · RETE lab: <b>sdsc-ordes.github.io/rdf-training/lab</b></span>
</div>

---
layout: cover
minutes: 10
---

<img class="sdsc-cover-logo" src="/SDSC_logo_horizontal_rgb_white.png" alt="Swiss Data Science Center" />

# Questions?

<div class="sdsc-contact">
  <p class="sdsc-contact-name">Robin Franken</p>
  <p>datascience.ch</p>
  <p>github.com/sdsc-ordes/rdf-training</p>
</div>

<div class="sdsc-partners">
  <img src="/partners/ETH_Zurich_logo_white.png" alt="ETH Zürich" />
  <img src="/partners/EPFL_logo_white.png" alt="EPFL" />
  <img src="/partners/PSI_logo_white.png" alt="PSI" />
</div>

---
src: ./references/two-parts-2.md
---
