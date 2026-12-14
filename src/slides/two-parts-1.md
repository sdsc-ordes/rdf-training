---
theme: default
title: Knowledge Graphs in Two Parts, part 1
info: Two-part course on RDF knowledge graphs, part 1. RDF, modelling, SHACL and LLMs.
footer: Knowledge graphs · 2×3 h course, part 1
layout: cover
colorSchema: light
routerMode: hash
fonts:
  sans: Switzer
  serif: Switzer
  mono: Fira Code
  provider: none
exportFilename: kg-two-parts-1
---

<img class="sdsc-cover-logo" src="/SDSC_logo_horizontal_rgb_white.png" alt="Swiss Data Science Center" />

# Knowledge Graphs in Two Parts

Part 1: RDF, modelling, SHACL and LLMs

<div class="sdsc-meta">Robin Franken · Swiss Data Science Center · 2×3 h course, part 1</div>

---
src: ./shared/about-me.md
---

---
minutes: 2
---

# Agenda — part 1

<table class="agenda">
  <thead><tr><th>Time</th><th>Session</th><th>Format</th></tr></thead>
  <tbody>
    <tr class="pause"><td>14:00–14:10</td><td>Welcome, introductions and why graphs</td><td></td></tr>
    <tr><td>14:10–14:30</td><td><b>Building blocks: nodes, edges, triples and IRIs</b><small>What RDF is, triples and global identifiers. Hands-on 1: three sentences as triples.</small></td><td><span class="fmt">Lecture &amp; Q&amp;A</span><span class="fmt fmt-hands-on">Hands-on</span></td></tr>
    <tr><td>14:30–14:40</td><td><b>The RDF stack</b><small>What a knowledge graph contains and the W3C standards: RDF, RDFS, OWL, SKOS, SHACL, SPARQL.</small></td><td><span class="fmt">Lecture &amp; Q&amp;A</span></td></tr>
    <tr><td>14:40–14:55</td><td><b>Property graphs</b><small>The other common graph model, how it compares with RDF and when it suits the data better.</small></td><td><span class="fmt">Lecture &amp; Q&amp;A</span></td></tr>
    <tr><td>14:55–15:20</td><td><b>Modelling a domain: from questions to classes and properties</b><small>Competency questions, schema design, SKOS lists and reuse of existing vocabularies.</small></td><td><span class="fmt">Lecture &amp; Q&amp;A</span></td></tr>
    <tr class="pause"><td>15:20–15:35</td><td>Coffee break</td><td></td></tr>
    <tr><td>15:35–16:05</td><td><b>Hands-on 2: model the recipe domain</b><small>Recipe data for two competency questions, then the classes and properties it uses; groups present.</small></td><td><span class="fmt fmt-hands-on">Hands-on</span></td></tr>
    <tr><td>16:05–16:35</td><td><b>Validating data with SHACL</b><small>Shapes and constraints that catch inconsistent data before it reaches applications.</small></td><td><span class="fmt">Lecture &amp; Q&amp;A</span></td></tr>
    <tr><td>16:35–16:55</td><td><b>How LLMs can help build knowledge graphs</b><small>Ontology drafting, entity and relation extraction, triple generation and validation in the loop.</small></td><td><span class="fmt">Lecture &amp; Q&amp;A</span></td></tr>
    <tr class="pause"><td>16:55–17:00</td><td>Questions and outlook on part 2</td><td></td></tr>
  </tbody>
</table>

<!--
Times are rough estimates per session; adjust them per event.
One running example in both parts: a recipe knowledge graph.
All four hands-on run in the RETE lab, sdsc-ordes.github.io/rdf-training/lab. The steps are on the hands-on slides and in the lab's tab for each hands-on.
-->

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

Back at 15:35 for hands-on 2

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
minutes: 2
---

# What you can do now

- Read and write triples in Turtle, and choose between RDF and a property graph
- Model a domain from questions, and validate data with SHACL
- Describe how an LLM drafts data and how SHACL checks it

<div class="exercise-meta">
  <span>Part 2: hands-on 3 with an LLM, SPARQL, architectures, graph RAG, use cases</span>
</div>

---
src: ./shared/pyramid-of-worry.md
---

---
layout: cover
minutes: 3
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
src: ./shared/owl-shacl.md
---

---
src: ./shared/shape-toolbox.md
---

---
src: ./references/two-parts-1.md
---
