---
minutes: 3
---

# Generate, validate, repair

```mermaid
graph LR
  P[Prompt with<br/>the shapes,<br/>classes and<br/>properties] --> L[LLM writes<br/>Turtle]
  L --> V{Valid?<br/>SHACL}
  V -- "no · max 3 rounds" --> R[Send the<br/>report back]
  R --> L
  V -- yes --> H[Human review]
  H --> K[(Knowledge<br/>graph)]
```

<!--
The same loop works for ontology drafting, entity extraction from text and synthetic test data.
Cap the retries; if it still fails, a person looks at it. Label synthetic data as synthetic.
Extraction errors are worse than errors in generated data, because they look like real facts: each extracted fact should point back to the sentence it came from.
Structured output: a JSON Schema holds the LLM to a fixed JSON shape and a fixed JSON-LD @context turns it into triples (the JSON-LD slide in Building blocks); LinkML and OntoGPT do this.
-->
