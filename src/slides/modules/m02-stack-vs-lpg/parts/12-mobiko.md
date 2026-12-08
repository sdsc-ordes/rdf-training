---
minutes: 2
---

# Mobiko, a knowledge graph of biodiversity papers

<div class="dsci mobiko">
  <img src="/img/mobiko-schema.png" alt="Mobiko schema: entities, processes and properties, each typed as abiotic, biotic, anthropogenic, spatial or temporal, linked by is_affecting, located_in and has_property" />
  <div class="dsci-text">
    <h3>Data</h3>
    <p>Scientific papers on biodiversity, as unstructured text</p>
    <h3>Graph</h3>
    <p>Entities, processes and properties, typed as biotic, abiotic, anthropogenic, spatial or temporal. Relations include is_affecting, located_in and has_property.</p>
    <h3>Project</h3>
    <p>SDSC project with the University of Bern and SIB Literature Services. The goal is a question-answering service using GraphRAG, for questions such as "Which mammal species' populations are reported to be decreasing in the Alps?"</p>
  </div>
</div>

<p class="fine">Sources: Remlinger 2026</p>

<!--
SIB Literature Services runs BiodiversityPMC, a search over biodiversity literature; the example question is typed into its search box in the project deck.
Ask the room: given the vote slide, would you store this graph as RDF or as a property graph?
Species have Latin names, and Wikidata and GBIF already give each species an identifier: a case for reusing IRIs.
-->

---
minutes: 1
---

# How Mobiko builds its graph

<div class="dsci mobiko">
  <div class="mobiko-example">
    <p class="mobiko-sentence">"As subalpine forest contract under accelerating warming trends, wolf populations in the central Alps face increasing prey scarcity, with chamois distribution shifting upslope."</p>
    <Triple s="Canis lupus" p="preysOn" o="Rupicapra rupicapra" />
    <Triple s="Canis lupus" p="hasHabitat" o="subalpine forest" />
    <Triple s="Canis lupus" p="hasConservationStatus" o="Least Concern (Alps)" />
    <Triple s="subalpine forest" p="affectedBy" o="Temperature increase" />
    <Triple s="Temperature increase" p="hasTrend" o="+1.5°C/decade" literal />
  </div>
  <div class="dsci-text">
    <h3>Extraction</h3>
    <p>An LLM reads a sentence together with the graph schema and returns triples. The two tasks are recognising entities and extracting the relations between them.</p>
    <h3>Evaluation</h3>
    <p>Domain experts annotate sentences by hand. A dashboard compares the entities and triples from the LLMs with these annotations.</p>
  </div>
</div>

<p class="fine">Sources: Remlinger 2026</p>

<!--
The sentence and the triples describe the same situation; the triples are a two-hop sample around Canis lupus from the project deck (its neighbours, then what affects its habitat).
Conservation status and the temperature trend are not in the sentence.
The two tasks are called named entity recognition and relation extraction. LLM extraction comes back in the LLM section, GraphRAG in the graph RAG section.
-->
