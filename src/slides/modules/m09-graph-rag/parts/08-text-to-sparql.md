---
minutes: 3
---

# Curated KG queried with SPARQL

```mermaid {scale: 0.6}
graph TB
  subgraph before [Before any question]
    direction LR
    D[Sources:<br/>tables, APIs,<br/>documents]:::plain --> M[Mappings<br/>write RDF]:::graphStep
    M --> V[SHACL<br/>validates]:::graphStep
    V --> K[(Curated KG)]:::graphStep
  end
  subgraph each [For each question]
    direction LR
    Q[Question]:::plain --> P[Prompt adds<br/>shapes and<br/>example queries]:::plain
    P --> L[LLM writes<br/>SPARQL]:::llmStep
    L --> R[Endpoint runs<br/>the query<br/>on the KG]:::graphStep
    R -- "error or<br/>no rows" --> L
    R -- rows --> A[LLM answers,<br/>citing IRIs]:::llmStep
  end
  before --> each
  %% step colours mirror .fn-graph, .fn-vec, .fn-llm and .fn.bb in styles/index.css
  classDef plain fill:#FFFFFF,stroke:#848484,color:#26235C
  classDef graphStep fill:#E7E8F5,stroke:#4A5598,color:#26235C
  classDef llmStep fill:#E8F3DC,stroke:#2F6B2A,color:#26235C
```

<div class="legend">
  <span class="lg lg-step-graph">graph step</span>
  <span class="lg lg-step-vec">vector step</span>
  <span class="lg lg-step-llm">LLM step</span>
  <span class="lg lg-bb">black box: output varies or cannot be traced</span>
</div>

- Answers are exact and traceable: every fact is a triple you can show
- Fails when the LLM guesses IRIs or prefixes: give it example queries, and retry

<p class="fine">Sources: Emonet et al. 2024 · Pan et al. 2024</p>

<!--
People own the model and the data here; an LLM may draft the RDF, as in hands-on 3, but SHACL and a person check it first.
No step is a black box: the SPARQL is LLM-written, but you can read it and it returns the same rows every time it runs.
The final answer is LLM-written here and in the hybrid approach, so it is not marked.
Variant: an agent calls graph tools over MCP instead of writing one query (next slide in the full-day course).
Our q01–q11 queries double as examples for few-shot prompting.
SIB's federated assistant (arXiv 2410.06062) checks generated queries against dataset descriptions before running them.
-->
