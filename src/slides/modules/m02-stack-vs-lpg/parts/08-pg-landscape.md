---
minutes: 3
class: nerd
---

# Property graphs in 2026

- **Databases:** Neo4j, Memgraph, FalkorDB, Google Spanner Graph; Amazon Neptune serves both models
- **Standard query language:** GQL, ISO/IEC 39075:2024; Neo4j's Cypher 25 is converging on it
- **Bridges:** Neo4j's neosemantics plugin imports and exports RDF
- **Dependency risk:** Kùzu, a popular embedded graph database, was archived in October 2025; its users now rely on community forks or must migrate

<p class="fine">Sources: ISO GQL 2024 · Neo4j Cypher 25 · Neo4j neosemantics · Kùzu repository</p>

<!--
GQL portability is still limited in practice: vendors use "compatible" loosely.
After Kùzu was archived, community forks appeared. The point is dependency risk, which applies to any single-vendor database.
Each property graph database has its own query dialect and storage, so moving to another one means rewriting queries; GQL is meant to fix this.
RDF data (Turtle, N-Triples) and SPARQL are W3C standards with many interchangeable stores: export the triples, load them elsewhere, and most queries keep working.
Extensions such as full-text search and reasoning differ between stores, so some queries still need changes. Wikidata is moving its query service from Blazegraph to QLever.
-->
