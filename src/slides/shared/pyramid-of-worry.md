---
minutes: 2
---

# The pyramid of worry

<div class="pyr-wrap">
  <div class="pyramid">
    <div v-click="3" class="pyr-tier pyr-apex">
      <span>Maintenance</span>
      <span>Serialisation format</span>
      <span>Alignment to external ontologies</span>
    </div>
    <div v-click="2" class="pyr-tier pyr-upper">
      <b>IRI strategy</b>
      <b>Choice of triple store</b>
      <b>Mapping source systems and application data</b>
    </div>
    <div v-click="1" class="pyr-tier pyr-mid">
      <b>Modelling those things and properties</b>
      <small>RDF, RDFS, SKOS, SHACL · reusing existing ontologies</small>
    </div>
    <div class="pyr-tier pyr-base">
      <b>Use cases and competency questions</b>
      <small>which things and properties need to exist</small>
    </div>
  </div>
</div>

<!--
Build it from the base, one click per layer.
Base: the use cases, and the competency questions they raise, say which things and properties the graph needs.
Second: model those with RDF, RDFS, SKOS and SHACL, and reuse existing ontologies where they fit ("(Re)using vocabularies" in the modelling section).
Third: the IRI strategy, the triple store, and the mappings from source systems and application data. These follow from the model. RDF and SPARQL are standards, so the data and most queries move with you if you change triple store later.
Top: these can be decided late. Tools convert between Turtle, JSON-LD and the other formats without loss. Links to external ontologies (skos:exactMatch, owl:equivalentClass) can be added once your own terms are stable. Maintenance (who updates the data and the model, and how often) matters once the graph is in use.
Projects often start in the upper layers, for example by choosing a triple store before anyone has written a competency question.
Ask the room: which layer did your last data project start with?
-->
