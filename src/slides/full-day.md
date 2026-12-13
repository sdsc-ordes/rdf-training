---
theme: default
title: Knowledge Graphs in a Day
info: One-day course on RDF knowledge graphs, modelling, validation, SPARQL, architectures and graph RAG.
footer: Knowledge graphs · 1-day course
layout: cover
colorSchema: light
routerMode: hash
fonts:
  sans: Switzer
  serif: Switzer
  mono: Fira Code
  provider: none
exportFilename: kg-full-day
---

<img class="sdsc-cover-logo" src="/SDSC_logo_horizontal_rgb_white.png" alt="Swiss Data Science Center" />

# Knowledge Graphs in a Day

RDF, SHACL, SPARQL and graph RAG

<div class="sdsc-meta">Robin Franken · Swiss Data Science Center · 1-day course</div>

---
src: ./shared/about-me.md
---

---
minutes: 2
---

# Agenda — morning

<table class="agenda">
  <thead><tr><th>Time</th><th>Session</th><th>Format</th></tr></thead>
  <tbody>
    <tr class="pause"><td>09:30–09:40</td><td>Welcome, introductions and why graphs</td><td></td></tr>
    <tr><td>09:40–10:00</td><td><b>Building blocks: nodes, edges, triples and IRIs</b><small>What RDF is and where it comes from, how facts become subject–predicate–object statements, and why global identifiers matter. Hands-on 1: three sentences as triples.</small></td><td><span class="fmt">Lecture &amp; Q&amp;A</span><span class="fmt fmt-hands-on">Hands-on</span></td></tr>
    <tr><td>10:00–10:10</td><td><b>The RDF stack</b><small>What a knowledge graph contains and the W3C standards for each part: RDF, RDFS, OWL, SKOS, SHACL, SPARQL.</small></td><td><span class="fmt">Lecture &amp; Q&amp;A</span></td></tr>
    <tr><td>10:10–10:30</td><td><b>Property graphs</b><small>The other common graph model, how it compares with RDF and when it suits the data better.</small></td><td><span class="fmt">Lecture &amp; Q&amp;A</span></td></tr>
    <tr><td>10:30–10:55</td><td><b>Modelling a domain: from questions to classes and properties</b><small>Competency questions, schema design, SKOS lists and reuse of existing vocabularies.</small></td><td><span class="fmt">Lecture &amp; Q&amp;A</span></td></tr>
    <tr class="pause"><td>10:55–11:10</td><td>Coffee break</td><td></td></tr>
    <tr><td>11:10–11:45</td><td><b>Hands-on 2: model the recipe domain</b><small>Write recipe data for two competency questions, then define the classes and properties it uses; groups present their models.</small></td><td><span class="fmt fmt-hands-on">Hands-on</span></td></tr>
    <tr><td>11:45–12:20</td><td><b>Validating data with SHACL</b><small>Shapes and constraints that catch inconsistent data before it reaches applications.</small></td><td><span class="fmt">Lecture &amp; Q&amp;A</span></td></tr>
    <tr><td>12:20–12:45</td><td><b>How LLMs can help build knowledge graphs</b><small>Ontology drafting, entity and relation extraction, triple generation and validation in the loop.</small></td><td><span class="fmt">Lecture &amp; Q&amp;A</span></td></tr>
    <tr class="pause"><td>12:45–13:45</td><td>Lunch</td><td></td></tr>
  </tbody>
</table>

<!--
Times are rough estimates per session; adjust them per event.
One running example all day: a recipe knowledge graph.
All four hands-on run in the RETE lab, sdsc-ordes.github.io/rdf-training/lab. The steps are on the hands-on slides and in the lab's Guide tab.
-->

---
minutes: 1
---

# Agenda — afternoon

<table class="agenda">
  <thead><tr><th>Time</th><th>Session</th><th>Format</th></tr></thead>
  <tbody>
    <tr><td>13:45–14:20</td><td><b>Hands-on 3: generate, validate, repair</b><small>Validate LLM-written recipe data with SHACL and send the report back, at most three rounds.</small></td><td><span class="fmt fmt-hands-on">Hands-on</span></td></tr>
    <tr><td>14:20–14:40</td><td><b>Asking questions with SPARQL</b><small>Graph patterns, filters, aggregates and queries across federated endpoints.</small></td><td><span class="fmt">Lecture &amp; Q&amp;A</span></td></tr>
    <tr><td>14:40–15:10</td><td><b>Hands-on 4: query the recipe graph</b><small>Run and change the SPARQL queries that answer the competency questions.</small></td><td><span class="fmt fmt-hands-on">Hands-on</span></td></tr>
    <tr class="pause"><td>15:10–15:25</td><td>Coffee break</td><td></td></tr>
    <tr><td>15:25–15:45</td><td><b>Knowledge graph architectures: from sources to applications</b><small>Mapping and ETL, triplestores, federated SPARQL endpoints and ways to serve the graph.</small></td><td><span class="fmt">Lecture &amp; Q&amp;A</span></td></tr>
    <tr><td>15:45–16:15</td><td><b>Graph RAG: grounding LLMs in knowledge graphs</b><small>Retrieval over entities and relations to give LLM answers context and traceable sources.</small></td><td><span class="fmt">Lecture &amp; Q&amp;A</span></td></tr>
    <tr><td>16:15–16:45</td><td><b>Use cases and tools</b><small>How knowledge graphs are used across domains, and the tooling that supports them.</small></td><td><span class="fmt">Lecture &amp; Q&amp;A</span></td></tr>
    <tr class="pause"><td>16:45–17:00</td><td>Wrap-up and questions</td><td></td></tr>
  </tbody>
</table>

---
minutes: 5
---

# Who's here?

Hands up if you have…

- written a SQL query
- used an LLM this week
- heard of RDF before today
- had to combine data from multiple sources

<p class="nerd-legend"><span class="nerd-tag">NERD</span> marks slides with technical detail. Skip them if you are here for the main ideas.</p>

<!--
Use the answers to pitch the day: many SQL users → lean on comparisons; many LLM users → tease module 5 and 8.
-->

---
src: ./modules/m00-why-now/full.md
---

---
layout: section
---

<div class="sdsc-section-num">01</div>

# Building blocks

Nodes, edges, triples and IRIs

---
src: ./modules/m01-building-blocks/full.md
---

---
layout: section
---

<div class="sdsc-section-num">02</div>

# The RDF stack

What a knowledge graph contains and the W3C standards for each part

---
src: ./modules/m02-stack-vs-lpg/full.md
---

---
layout: section
---

<div class="sdsc-section-num">03</div>

# Property graphs

The other common graph model, compared with RDF

---
src: ./modules/m10-property-graphs/full.md
---

---
layout: section
---

<div class="sdsc-section-num">04</div>

# Modelling a domain

Competency questions, classes and properties

---
src: ./modules/m03-modelling/full.md
---

---
layout: section
minutes: 15
---

# Coffee break

Back at 10:40 for hands-on 2

---
src: ./modules/h1-model/full.md
---

---
layout: section
---

<div class="sdsc-section-num">05</div>

# Validating data

SHACL

---
src: ./modules/m04-shacl/full.md
---

---
layout: section
---

<div class="sdsc-section-num">06</div>

# LLMs build graphs

Generate, validate, repair

---
src: ./modules/m05-llm-construction/full.md
---

---
layout: section
---

# Lunch

Back at 13:15 for hands-on 3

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
minutes: 15
---

# Coffee break

Back at 14:55

---
layout: section
---

<div class="sdsc-section-num">08</div>

# Architectures

Mapping, storage and access

---
src: ./modules/m07-architectures/full.md
---

---
layout: section
---

<div class="sdsc-section-num">09</div>

# Graphs ground LLMs

Graph RAG

---
src: ./modules/m09-graph-rag/full.md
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
layout: section
---

# Backup

---
src: ./shared/iri-anatomy.md
---

---
src: ./shared/inference.md
---

---
src: ./references/full-day.md
---
