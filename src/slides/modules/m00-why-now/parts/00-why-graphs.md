---
minutes: 4
---

# Why graphs?

<div class="sdsc-features why-graphs">
  <div class="sdsc-feature">
    <h3>Many hops</h3>
    <p class="q">Which pumps stop if this substation fails?</p>
    <div class="chips"><span>substation</span><i>→</i><span>cable</span><i>→</i><span>pump</span><i>→</i><span>…</span></div>
    <p class="cmp"><b>Tables</b>a JOIN per hop</p>
    <p class="cmp"><b>Graph</b>follow the edges, any depth</p>
  </div>
  <div class="sdsc-feature">
    <h3>Many sources</h3>
    <p class="q">Which recipes use an ingredient grown in Spain?</p>
    <div class="chips"><span>grocer</span><i>+</i><span>recipe site</span><i>→</i><span class="hl">one graph</span></div>
    <p class="cmp"><b>Tables</b>map keys between systems</p>
    <p class="cmp"><b>Graph</b>nodes with the same IRI merge</p>
  </div>
  <div class="sdsc-feature">
    <h3>Changing structure</h3>
    <p class="q">Robin also likes pears, grown in Valais.</p>
    <div class="chips"><span>+ a second food</span><span>+ a canton</span></div>
    <p class="cmp"><b>Tables</b>ALTER TABLE, migrate rows</p>
    <p class="cmp"><b>Graph</b>add triples</p>
  </div>
  <div class="sdsc-feature">
    <h3>Meaning in the data</h3>
    <p class="q">What does "grown in" mean?</p>
    <div class="chips"><span><code>rec:grownIn</code></span><i>→</i><span>"where a food grows"</span></div>
    <p class="cmp"><b>Tables</b>column names</p>
    <p class="cmp"><b>Graph</b>terms with definitions that people, programs and LLMs can look up</p>
  </div>
</div>

<p class="why-else">Tables fit fixed records, transactions and totals over many rows. Document stores fit one self-contained record, such as an order.</p>

<p class="fine">Sources: Hogan et al. 2021 · W3C SPARQL 1.1</p>

<!--
Ask first: which of these four problems do you have at work? Hands up per card.
Graphs are old: graph theory starts with Euler's bridges of Königsberg (1736). Relational databases (Codd, 1970) were built for records with fixed columns; they compute links at query time with joins.
Many hops: in SQL each hop is another JOIN; recursive SQL (WITH RECURSIVE) can go to any depth, but the query is hard to write and to tune. Graph query languages have paths built in: SPARQL property paths (ex:feeds+), Cypher variable-length patterns.
The substation question is a typical asset-management question: which assets depend on this one? Ask the room for one from their own work.
Many sources: two RDF graphs merge by set union; the same IRI is the same node (slide "Merging two graphs" later). Tables need a key mapping per pair of systems.
Changing structure: the hands-on 1 twist. In tables a second favourite food needs a join table, a canton breaks the country table. In RDF it is two more triples (slide "The same sentences as tables").
Meaning: rdfs:label and rdfs:comment live in the same graph as the data, so a query or an LLM can read what a property means.
Relational databases now borrow graph queries too: SQL:2023 added property graph queries (SQL/PGQ, ISO/IEC 9075-16).
Where tables win: fixed structure, many writes with transactions, aggregates over millions of rows. Document stores (MongoDB…): one self-contained record per document, read and written whole.
-->
