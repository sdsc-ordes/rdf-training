---
minutes: 4
---

# A knowledge graph is a pipeline

```mermaid {scale: 0.66}
graph LR
  S[Sources<br/>CSV · JSON<br/>PDFs<br/>databases] --> M[Map, extract<br/>RML · Ontop<br/>JSON-LD<br/>LLMs]
  M --> Q{Quality gate<br/>SHACL}
  Q --> T[(Triplestore)]
  T --> A[Access<br/>SPARQL<br/>APIs · MCP]
  A --> U[Apps<br/>search<br/>dashboards<br/>graph RAG]
  W[(Wikidata,<br/>other<br/>endpoints)] -. federation .-> A
```

<!--
Example: a canteen allergen graph built from supplier CSV files (RML), recipe pages (JSON-LD),
recipe PDFs (LLM extraction) and Wikidata (federation), checked with SHACL, served to a menu app and a chatbot.
-->
