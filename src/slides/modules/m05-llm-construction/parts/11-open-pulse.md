---
minutes: 3
class: no-prefixes
---

# Open Pulse: where each fact came from

<div class="op">
<div class="op-pipe">
  <div class="op-step"><b>Sources</b><small>GitHub, ORCID, ROR, OpenAlex, Zenodo…</small></div>
  <i>↓</i>
  <div class="op-step"><b>Extraction</b><small>git-metadata-extractor → JSON-LD</small></div>
  <i>↓</i>
  <div class="op-step graph"><b>Draft graph</b><small>one named graph per source and run · append-only · open shapes</small></div>
  <i>↓</i>
  <div class="op-step"><b>Unifier</b><small>same ORCID, ROR or GitHub handle → one entity</small></div>
  <i>↓</i>
  <div class="op-pair">
    <div class="op-step graph"><b>Canonical graph</b><small>rebuilt each pass · closed shapes</small></div>
    <div class="op-step prov"><b>Provenance graph</b><small>contested values only</small></div>
  </div>
  <p class="op-store">All in one Oxigraph store, queried with SPARQL</p>
</div>
<div class="op-ladder">
  <p class="op-head">Four questions, from coarse to fine</p>
  <div><b>1</b><span class="q">Which source said this, in which run?</span><span class="how">The named graph <code>urn:pulse:output:&lt;run&gt;:&lt;platform&gt;</code></span><span class="tag">named graph</span></div>
  <div><b>2</b><span class="q">When, with which tool version? Did the source answer?</span><span class="how">PROV-O: <code>pulse:ExtractionRun</code>, <code>pulse:retrievalStatus</code></span><span class="tag">PROV-O</span></div>
  <div><b>3</b><span class="q">Which step and which API call made this triple?</span><span class="how">An evidence graph: one <code>rdf:Statement</code> per triple</span><span class="tag">classic reification</span></div>
  <div><b>4</b><span class="q">Why this value and not another?</span><span class="how">An annotation in <code>urn:pulse:graph:prov</code></span><span class="tag">RDF-star</span></div>
</div>
</div>

<div v-click class="popup code-popup">
<p><b>Example data, in TriG with RDF-star</b></p>

<!-- check: skip (TriG with RDF-star) -->
```turtle
<urn:pulse:output:run-b:github> {                     # what GitHub said in run b
  <https://orcid.org/0000-0002-1825-0097> schema:name "Jane Doe" . }

<urn:pulse:run:run-b#meta> {                          # PROV-O description of that slice
  <urn:pulse:output:run-b:github> a pulse:ExtractionOutput ;
      pulse:platform pulse:GitHub ;
      pulse:retrievalStatus pulse:AnsweredRetrieval ;
      prov:wasGeneratedBy <urn:pulse:run:run-b> . }

<urn:pulse:graph:prov> {                              # why the canonical graph chose this value
  << <https://orcid.org/0000-0002-1825-0097> schema:name "Jane Doe" >>
      prov:wasDerivedFrom <urn:pulse:output:run-b:github> ;
      pulse:observationKind "most-complete-source" ;
      pulse:observationCount 2 . }
```

</div>

<p class="fine">Sources: Open Pulse 2026 · Open Pulse Ontology 2026 · git-metadata-extractor · W3C PROV-O</p>

<!--
Open Pulse is a knowledge graph of the Swiss research-software ecosystem, focused on EPFL and ETH: repositories, people, organizations, articles, memberships and contributions.
Its ontology (Open Pulse Ontology v3.0.0, prefix pulse: = https://open-pulse.epfl.ch/ontology#) reuses schema.org, W3C ORG, PROV-O, OWL-Time and SKOS, and is checked with SHACL shapes.
Left, the pipeline. Sources: the GitHub API, live, and scholarly registries (ORCID, ROR, Infoscience, OpenAlex, Zenodo, ETH Research Collection, Hugging Face, SNSF and others); open-pulse-sources indexes the registries for search.
git-metadata-extractor takes a GitHub URL and returns JSON-LD. It runs rule-based agents by default; LLM agents are optional. YAML mappings turn source fields into ontology properties.
Draft graph: one named graph per source per run, never rewritten. Its shapes are open: they report problems and never reject data.
Unifier: groups records about the same entity, matching on ORCID, then ROR, then GitHub handle. Each property has a merge rule: union for lists (an organization's units), one winner (a name), max or min (contribution counts), latest observation wins for values that drift (stars, the licence).
Identity links use skos:exactMatch. owl:sameAs would let a reasoner merge two people's per-source facts, which the draft graph exists to keep apart.
Canonical graph: computed from the draft graph alone and rebuilt on every pass. It is checked against closed shapes before it replaces the old one, so a bad pass leaves the previous valid graph in place.
Right, the four questions, each with a different mechanism. Three of them are approaches from the statements-about-statements slide in module 2.
1: the named graph's IRI is itself a pulse:ExtractionOutput. An entity described by two sources is split into one copy per source.
2: a pulse:ExtractionRun with start and end times and seeds, pulse:extractedBy a versioned prov:SoftwareAgent, prov:used a pulse:SourceSnapshot. pulse:retrievalStatus is answered, partially answered, refused or skipped, so "the source has no record" differs from "the source refused to answer".
3: the evidence graph urn:pulse:run:<run>#evidence links each triple to the pipeline stage that made it and the provider call it used. A matching query result shows the source was asked; only a checked citation shows a value was copied from it.
4: written only for contested or withdrawn values: the winning output, the selection rule, observation counters. A value that a newer answer from the same source stops asserting gets prov:invalidatedAtTime and prov:wasInvalidatedBy.
Named graphs cost nothing extra; RDF-star is kept for the few derived facts. Only properties the ontology names, no key/value bags, so shapes and queries can rely on every term.
Numbers, 119-run corpus, September 2026: all 119 runs conform to the draft-graph shapes; 670 source records grouped into 633 entities, 16 seen in more than one run; the canonical graph has 3,278 triples and 0 SHACL violations; three unification passes give byte-identical output.
Be careful with claims. On the real corpus no value was contested, so the provenance graph is empty in practice: the RDF-star path is tested on purpose-built fixtures, and the snippet is example data.
An entity that a source stops describing altogether is not withdrawn yet. A run does not yet record whether rule-based or LLM agents produced it.
Today there is one canonical graph; the team plans to split it into a rule-based and an AI-enriched graph, and to add RDFS inferencing.
The draft graph and the store are opt-in on the extraction service; its default response is the canonical JSON-LD.
-->
