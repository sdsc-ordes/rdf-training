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
-->
