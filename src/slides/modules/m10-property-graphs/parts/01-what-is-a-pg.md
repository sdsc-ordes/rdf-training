---
minutes: 2
---

# What is a property graph?

<svg class="pg-svg" viewBox="0 0 880 200" role="img" aria-label="A property graph: a Person node with the property name Alice, a RATED edge with the properties stars 5 and date 2 November 2026, pointing to a Recipe node with the properties name Rösti and minutes 40">
  <defs><marker id="pg-arrow" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="9" markerHeight="9" orient="auto"><path d="M0,0 L10,5 L0,10 z" /></marker></defs>
  <line class="edge" x1="250" y1="100" x2="628" y2="100" marker-end="url(#pg-arrow)" />
  <g class="node"><rect x="30" y="45" width="220" height="110" rx="18" /><text class="lb" x="140" y="88">:Person</text><text class="pr" x="140" y="122">name: "Alice"</text></g>
  <g class="node"><rect x="630" y="30" width="220" height="140" rx="18" /><text class="lb" x="740" y="72">:Recipe</text><text class="pr" x="740" y="106">name: "Rösti"</text><text class="pr" x="740" y="134">minutes: 40</text></g>
  <text class="lb" x="439" y="86">:RATED</text>
  <g class="eprops"><rect x="352" y="114" width="174" height="62" rx="8" /><text class="pr" x="439" y="140">stars: 5</text><text class="pr" x="439" y="164">date: 2026-11-02</text></g>
</svg>

- **Nodes** have labels (`:Person`) and properties (`name: "Alice"`)
- **Edges** have a type (`:RATED`), a direction and properties of their own
- IDs are local to one database; queries are written in Cypher or GQL (ISO, 2024)

<p class="fine">Sources: ISO GQL 2024 · Neo4j Cypher 25</p>

<!--
Section 02 was RDF: everything is a triple, and names are global IRIs. A property graph is the other common graph model, used by graph databases such as Neo4j, Memgraph and Amazon Neptune.
Ask the room: who has used Neo4j or written a Cypher query?
Full name: labelled property graph (LPG). A node can have several labels; an edge has exactly one type.
Property values are strings, numbers, dates or lists of them. A value cannot point to another node; that needs an edge.
Where it comes from: graph databases for applications, not the web. Neo4j 1.0 came out in 2010 and Cypher in 2011; GQL became an ISO standard (ISO/IEC 39075) in April 2024.
The next slides put the same fact in both models, then compare where each is stored and when each fits.
-->
