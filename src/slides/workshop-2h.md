---
theme: default
title: Knowledge Graphs in 2 Hours
info: Interactive workshop on RDF knowledge graphs, validation, SPARQL and graph RAG.
footer: Knowledge graphs · 2 h workshop
layout: cover
colorSchema: light
routerMode: hash
fonts:
  sans: Switzer
  serif: Switzer
  mono: Fira Code
  provider: none
exportFilename: kg-workshop-2h
---

<img class="sdsc-cover-logo" src="/SDSC_logo_horizontal_rgb_white.png" alt="Swiss Data Science Center" />

# Knowledge Graphs in 2 Hours

RDF, SHACL, SPARQL and graph RAG

<div class="sdsc-meta">Robin Franken · Swiss Data Science Center · Interactive workshop</div>

---

# Today

<table class="compact">
  <tbody>
    <tr><td>14:00</td><td>Welcome · Building blocks · <b>Hands-on 1: sentences to triples</b> · The RDF stack · Property graphs</td></tr>
    <tr><td>14:30</td><td>Modelling · <b>Hands-on 2: model the recipe domain</b> · Validating data</td></tr>
    <tr><td>15:00</td><td><i>Break</i></td></tr>
    <tr><td>15:40</td><td>LLMs build graphs · <b>Hands-on 3: generate, validate, repair</b></td></tr>
    <tr><td>16:05</td><td>SPARQL · <b>Hands-on 4: ask the recipe graph</b> · Graph RAG</td></tr>
    <tr><td>16:35</td><td>Wrap-up and questions</td></tr>
    <tr><td>16:45</td><td>End</td></tr>
  </tbody>
</table>

<!--
Adjust the times per event.
-->

---
minutes: 1
---

# Hands-on in the RETE lab

<p class="lab-url">sdsc-ordes.github.io/rdf-training/lab</p>

<table class="compact">
  <thead><tr><th></th><th>Hands-on</th><th>Pairs</th><th>In the lab</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>Sentences to triples</td><td>4 min</td><td>Hands-on 1 tab</td></tr>
    <tr><td>2</td><td>Model the recipe domain</td><td>12 min</td><td>Hands-on 2 tab</td></tr>
    <tr><td>3</td><td>Generate, validate, repair</td><td>17 min</td><td>Hands-on 3 tab and an LLM chat of your choice</td></tr>
    <tr><td>4</td><td>Ask the recipe graph</td><td>10 min</td><td>Hands-on 4 tab</td></tr>
  </tbody>
</table>

- The lab is one web page with the recipe graph built in. It runs in your browser and needs no install.
- Each hands-on slide lists the steps. The lab's tab for each hands-on has them too.

<!--
Ask everyone to open the lab now: the Hands-on 1 tab draws the starter. Sort out browser problems before hands-on 1.
The lab keeps one data file for all four hands-on in the browser (local storage), so hands-on 3 starts from the model of hands-on 2 after the break.
No LLM in hands-on 3: pairs write two recipes and one shape by hand, or press Add the LLM's first attempt (b11) in the Hands-on 3 tab and fix it.
-->

---
src: ./modules/m00-why-now/core.md
---

---
layout: section
---

<div class="sdsc-section-num">01</div>

# Building blocks

Nodes, edges, triples and IRIs

---
src: ./modules/m01-building-blocks/core.md
---

---
layout: section
---

<div class="sdsc-section-num">02</div>

# The RDF stack

What a knowledge graph contains and the W3C standards for each part

---
src: ./modules/m02-stack-vs-lpg/core.md
---

---
layout: section
---

<div class="sdsc-section-num">03</div>

# Property graphs

The other common graph model, compared with RDF

---
src: ./modules/m10-property-graphs/core.md
---

---
layout: section
---

<div class="sdsc-section-num">04</div>

# Modelling a domain

Competency questions, classes and properties

---
src: ./modules/m03-modelling/core.md
---

---
src: ./modules/h1-model/core.md
---

---
layout: section
---

<div class="sdsc-section-num">05</div>

# Validating data

SHACL

---
src: ./modules/m04-shacl/core.md
---

---
layout: section
---

# Break

---
layout: section
---

<div class="sdsc-section-num">06</div>

# LLMs build graphs

Generate, validate, repair

---
src: ./modules/m05-llm-construction/core.md
---

---
src: ./modules/h2-generate-validate/core.md
---

---
layout: section
---

<div class="sdsc-section-num">07</div>

# Asking questions

SPARQL in five minutes

---
src: ./modules/m06-sparql/core.md
---

---
src: ./modules/h3-query/core.md
---

---
layout: section
---

<div class="sdsc-section-num">08</div>

# Graphs ground LLMs

Graph RAG

---
src: ./modules/m09-graph-rag/core.md
---

---
minutes: 5
---

# What you can do now

- Read and write triples in Turtle
- Choose between RDF and a property graph, with reasons
- Validate data with SHACL and let an LLM repair it
- Ask a knowledge graph questions with SPARQL
- Judge when graph RAG is worth it

<div class="exercise-meta">
  <span>Slides and data: <b>github.com/sdsc-ordes/rdf-training</b> · RETE lab: <b>sdsc-ordes.github.io/rdf-training/lab</b></span>
</div>

---
layout: cover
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
src: ./references/workshop-2h.md
---
