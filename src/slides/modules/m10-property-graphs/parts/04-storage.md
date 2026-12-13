---
minutes: 2
---

# Where a knowledge graph is stored

<div class="tbox tbox-1 store">
  <b>Graph database</b>
  <div class="terms-row">
    <div class="tbox tbox-2"><b>Triplestore</b><small>RDF, queried with SPARQL</small>
      <div class="tbox-logos">
        <span class="tlogo"><img src="/logos/apache-jena.svg" alt="Apache Jena" /><i class="lic lic-foss">FOSS</i></span>
        <span class="tlogo"><img src="/logos/graphdb.png" alt="Graphwise GraphDB" /><i class="lic lic-closed">not FOSS</i></span>
        <span class="tlogo"><img src="/logos/amazon-neptune.svg" alt="Amazon Neptune" /><i class="lic lic-closed">not FOSS</i></span>
        <span class="tlogo"><img src="/logos/virtuoso.png" alt="Virtuoso" /><i class="lic lic-foss">FOSS</i></span>
        <span class="tlogo"><img src="/logos/oxigraph.svg" alt="Oxigraph" /><i class="lic lic-foss">FOSS</i></span>
      </div>
    </div>
    <div class="tbox tbox-2"><b>Property graph database</b><small>queried with Cypher or GQL</small>
      <div class="tbox-logos">
        <span class="tlogo"><img src="/logos/neo4j.png" alt="Neo4j" /><i class="lic lic-foss">FOSS</i></span>
        <span class="tlogo"><img src="/logos/memgraph.png" alt="Memgraph" /><i class="lic lic-closed">not FOSS</i></span>
        <span class="tlogo"><img src="/logos/amazon-neptune.svg" alt="Amazon Neptune" /><i class="lic lic-closed">not FOSS</i></span>
        <span class="tlogo"><img src="/logos/janusgraph.png" alt="JanusGraph" /><i class="lic lic-foss">FOSS</i></span>
      </div>
    </div>
  </div>
</div>

<p class="store-note">A knowledge graph also works without a graph database: Turtle files in Git, or a virtual graph over a SQL database.</p>

<p class="fine">Sources: Jena licence · Oxigraph licence · Virtuoso licence · Neo4j licence · Memgraph licence · JanusGraph licence · GraphDB · Neptune · Calvanese et al. 2017</p>

<!--
Logos are trademarks of their owners, shown as examples only. FOSS = free and open-source software licence.
Logos, left to right: Apache Jena, Graphwise GraphDB, Amazon Neptune, Virtuoso, Oxigraph (triplestores); Neo4j, Memgraph, Amazon Neptune, JanusGraph (property graph databases). Neptune serves both models, so it appears in both boxes. FOSS badges: Jena, Virtuoso, Oxigraph, JanusGraph are open source; Neo4j is open source only in its Community edition; GraphDB, Neptune and Memgraph are not (Memgraph's BSL is source-available).
A box inside a box is a kind of it: a triplestore is a graph database for RDF.
Without a database: small graphs live well as Turtle files in Git (IKEA keeps its ontology that way). A virtual graph maps a SQL database to RDF and answers SPARQL by rewriting it to SQL (Ontop, R2RML; the benchmark on "Why this course now?").
-->
