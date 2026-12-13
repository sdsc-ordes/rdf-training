---
minutes: 2
---

# Which would you pick?

<p class="poll">Hands up if you have used: <span>SQL</span><span>Neo4j or another graph database</span><span>a triplestore</span><span>JSON-LD or schema.org markup</span></p>

1. Merge allergen data from five food suppliers <span v-click>→ **RDF**: shared IRIs and vocabularies</span>
2. Real-time recommendations inside one shop app <span v-click>→ **Property graph**: fast local traversal</span>
3. Publish open nutrition data for anyone to reuse <span v-click>→ **RDF / JSON-LD**: open standards, linkable</span>

<div v-click>
<div class="sdsc-features pick">
  <div class="sdsc-feature">
    <h3>RDF fits best when</h3>
    <ol>
      <li>Data from several sources is merged</li>
      <li>Others will reuse or link to the data</li>
      <li>Several tools check the same schema</li>
    </ol>
  </div>
  <div class="sdsc-feature">
    <h3>A property graph fits best when</h3>
    <ol>
      <li>One application owns the data</li>
      <li>Queries filter on edge values over many hops</li>
      <li>You run weighted graph algorithms</li>
    </ol>
  </div>
</div>

<div class="sdsc-takeaway">Ask whether people outside your application will use the data.</div>
</div>

<div v-click class="popup code-popup path-popup">
<p><b>Money from account A in 1 to 4 transfers, each over 1,000 CHF</b></p>
<div class="popup-pair">
<div>
<p class="lbl">Property graph (Cypher)</p>

```cypher
MATCH p = (:Account {id: 'A'})-[:TRANSFER*1..4]->(x)
WHERE all(t IN relationships(p) WHERE t.amount > 1000)
RETURN p
```

</div>
<div>
<p class="lbl">RDF (SPARQL): each length written out</p>

```sparql
PREFIX ex: <http://example.org/>
SELECT * WHERE {
  { ?t1 ex:from ex:A ; ex:to ?y ; ex:amount ?a1 .
    FILTER(?a1 > 1000) }
  UNION
  { ?t1 ex:from ex:A ; ex:to ?x1 ; ex:amount ?a1 .
    ?t2 ex:from ?x1 ; ex:to ?y ; ex:amount ?a2 .
    FILTER(?a1 > 1000 && ?a2 > 1000) }
  UNION
  { ?t1 ex:from ex:A ; ex:to ?x1 ; ex:amount ?a1 .
    ?t2 ex:from ?x1 ; ex:to ?x2 ; ex:amount ?a2 .
    ?t3 ex:from ?x2 ; ex:to ?y ; ex:amount ?a3 .
    FILTER(?a1 > 1000 && ?a2 > 1000 && ?a3 > 1000) }
  UNION
  { ?t1 ex:from ex:A ; ex:to ?x1 ; ex:amount ?a1 .
    ?t2 ex:from ?x1 ; ex:to ?x2 ; ex:amount ?a2 .
    ?t3 ex:from ?x2 ; ex:to ?x3 ; ex:amount ?a3 .
    ?t4 ex:from ?x3 ; ex:to ?y ; ex:amount ?a4 .
    FILTER(?a1 > 1000 && ?a2 > 1000 && ?a3 > 1000 && ?a4 > 1000) }
}
```

</div>
</div>
</div>

<p class="fine">Sources: W3C RDF 1.1 Concepts · W3C JSON-LD 1.1 · W3C SHACL · W3C SPARQL 1.1 · Neo4j Cypher 25 · Neo4j GDS</p>

<!--
Start with the poll on top: who has used SQL, a graph database, a triplestore, JSON-LD? It tells you which comparisons will land.
Show of hands before each reveal. There are no wrong answers if people can give a reason.
The fourth click shows the summary cards; the fifth, the same path query in Cypher and SPARQL.
RDF: shared IRIs mean no key mapping when merging; W3C standards and JSON-LD for reuse; SHACL shapes run on any SHACL engine.
Property graph: the app team defines labels and constraints; edge filters over many hops suit fraud rings and recommendations;
algorithm libraries (shortest path, PageRank, community detection) ship with Neo4j GDS and Memgraph MAGE, rarely with triplestores.
Why the last two property-graph points hold:
1. Edge values sit on the edge. In RDF they need an extra node, so each hop becomes about three triple patterns.
2. Neo4j and Memgraph store direct links from each node to its edges ("index-free adjacency"): a hop follows a pointer. A triplestore looks up a sorted index and joins; for broad analytical queries modern triplestores can be faster.
3. Cypher and GQL put a condition on every hop and return the path. SPARQL property paths (ex:transfer+) follow predicates only: no filter along the way, no hop range, no path returned (fifth click).
4. Algorithm libraries (Neo4j GDS, Memgraph MAGE) copy the graph into compact in-memory arrays, weights included, and run in parallel. SPARQL is not built for iterative algorithms such as PageRank; with RDF, export to NetworkX or igraph.
Mixed setups exist: keep the shared model in RDF and load a copy into Neo4j with neosemantics for app queries.
-->
