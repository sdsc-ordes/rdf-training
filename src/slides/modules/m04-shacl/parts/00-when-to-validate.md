---
minutes: 2
---

# When to validate

<div class="sdsc-features">
  <div class="sdsc-feature">
    <h3>1 · On the way in</h3>
    <p>Data from people, scripts and LLMs, before it enters the graph</p>
  </div>
  <div class="sdsc-feature">
    <h3>2 · On every change</h3>
    <p>To the ontology, or to the code that generates data or ontology (CI)</p>
  </div>
  <div class="sdsc-feature">
    <h3>3 · Ad hoc</h3>
    <p>On the whole graph, with the shapes or a SPARQL query</p>
  </div>
</div>

<p class="fine">Sources: W3C SHACL</p>

<!--
Ask the room first: in your own work, where does bad data get caught today, if at all?
1. On the way in: every import, form and LLM output is checked before it reaches the graph; reject it or keep it apart until it is fixed. This is the generate, validate, repair loop of hands-on 3.
2. On every change to the ontology, the shapes or the code that generates data or ontology: run the shapes in CI like unit tests. This course does it in tests/ with pySHACL.
3. Ad hoc: on the whole graph, e.g. after a large merge or before a release. A SPARQL query can do the same check as a shape: SELECT ?r WHERE { ?r a schema:Recipe FILTER NOT EXISTS { ?r schema:name ?n } } lists the recipes without a name.
Why validate: a query does not fail on a wrong value, it returns fewer rows. Example: recipe:pizza-margherita schema:totalTime "25 min". "Which recipes take less than 30 minutes?" leaves the pizza out: the string cannot be compared with a duration, so the FILTER drops the pizza without an error (checked in Oxigraph). The later an error is found, the more queries and copies it has reached.
Validation needs the closed-world view, which is the next slide.
-->
