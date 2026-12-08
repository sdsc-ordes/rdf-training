---
minutes: 4
---

# Where triples live

<table class="compact tight">
  <thead><tr><th>Triplestore</th><th>Known for</th></tr></thead>
  <tbody>
    <tr><td>GraphDB (Graphwise)</td><td>Workbench UI, reasoning, free edition, LLM integrations</td></tr>
    <tr><td>Apache Jena Fuseki</td><td>Open-source SPARQL server, Java</td></tr>
    <tr><td>Oxigraph</td><td>Open source, Rust, embeddable; runs this course's tests</td></tr>
    <tr><td>QLever</td><td>Open source, very large graphs such as all of Wikidata</td></tr>
    <tr><td>Virtuoso</td><td>Long-running workhorse behind DBpedia</td></tr>
    <tr><td>Stardog</td><td>Virtual graphs over other sources, reasoning</td></tr>
    <tr><td>Amazon Neptune</td><td>Managed cloud service, RDF and property graphs</td></tr>
    <tr><td>RDFox</td><td>In-memory, fast rule-based reasoning</td></tr>
    <tr><td>Tentris</td><td>Tensor-based joins, from Paderborn University research</td></tr>
  </tbody>
</table>

<p class="more-link">And more than 80 others: <a href="https://veleda.github.io/rdf-vendor-landscape/" target="_blank">RDF Vendor Landscape ↗</a> by Veronika Heimsbakk</p>

<p class="fine">Sources: Graphwise GraphDB 11 · Bast & Buchhold 2017 · Lehmann et al. 2015 · Bigerl et al. 2020 · Tentris · RDF Vendor Landscape</p>

<!--
Tentris came out of the DICE group at Paderborn University (ISWC 2020): it stores the graph as a tensor and answers queries with tensor operations. Today it is a disk-based database from tentris.io, with a CLI, Python bindings and Docker; its repository has no open-source licence file.
The link at the bottom: Veronika Heimsbakk's interactive guide to more than 80 RDF databases, frameworks and tools, with filters and comparisons. Its data is itself an RDF file.
Pick by scale, reasoning needs, licence and operations. Blazegraph, which powered Wikidata for years,
is no longer maintained; Wikidata is moving to QLever.
-->
