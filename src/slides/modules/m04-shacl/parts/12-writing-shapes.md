---
minutes: 2
---

# Tools for writing shapes

<div class="toolgrid">
  <div class="tgroup">
    <h3>Web editors, commercial</h3>
    <div class="tools">
      <span class="tool"><img src="/logos/topquadrant.svg" alt="" /><b>TopBraid EDG</b><small>now TQ Data Foundation</small></span>
      <span class="tool"><img src="/logos/metaphactory.svg" alt="" /><b>metaphactory</b></span>
    </div>
  </div>
  <div class="tgroup">
    <h3>From a spreadsheet</h3>
    <div class="tools">
      <span class="tool"><b>SHACL Play!</b><small>Excel template</small></span>
      <span class="tool"><b>DCTAP</b><small>tap2shacl, beta</small></span>
    </div>
  </div>
  <div class="tgroup">
    <h3>From a model</h3>
    <div class="tools">
      <span class="tool"><img src="/logos/linkml.png" alt="" /><b>LinkML</b><small>YAML, gen-shacl</small></span>
      <span class="tool"><img src="/logos/astrea.png" alt="" /><b>Astrea</b><small>OWL, research prototype</small></span>
    </div>
  </div>
  <div class="tgroup">
    <h3>From existing data</h3>
    <div class="tools">
      <span class="tool"><b>sheXer</b></span>
      <span class="tool"><b>QSE</b></span>
      <span class="tool"><b>SHACL Play!</b><small>generator</small></span>
    </div>
  </div>
  <div class="tgroup">
    <h3>Docs and forms</h3>
    <div class="tools">
      <span class="tool"><b>SHACL Play!</b><small>pages and UML diagrams</small></span>
      <span class="tool"><b>shacl-form</b><small>data entry forms</small></span>
    </div>
  </div>
</div>

<p class="fine">Sources: TopBraid EDG · metaphactory · SHACL Play! · DCTAP · LinkML · Cimmino et al. 2020 · Fernández-Álvarez et al. 2022 · Rabbani et al. 2023 · shacl-form</p>

<!--
Most shapes are written by hand in Turtle, as in this course. These tools help with a first draft, or when domain experts work in spreadsheets.
Generated shapes are a draft: shapes derived from data describe the data as it is, errors included. Review them before you validate with them.
TopBraid EDG is documented as TQ Data Foundation from version 9.2; every class you create there is also a node shape.
Astrea (ESWC 2020) has not changed since 2023. SHACL Play! ships rules that convert OWL to SHACL (open, semi-closed and closed variants).
DCTAP is a DCMI specification for application profiles in a spreadsheet, 12 columns; tap2shacl converts it and is still in beta.
QSE is built for very large graphs; SHACL Play!'s generator does not handle Wikidata-sized endpoints.
Also: the SHACL4Protégé plugin (edit and validate SHACL inside Protégé), the Mentor extension for VS Code. LLMs can draft shapes too (module 5).
-->
