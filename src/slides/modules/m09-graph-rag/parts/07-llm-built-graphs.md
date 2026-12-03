---
minutes: 3
---

# A · LLM-built graph

```mermaid {scale: 0.6}
graph TB
  subgraph before [Before any question]
    direction LR
    T[Text chunks]:::plain --> X[LLM extracts<br/>entities, relations]:::llmBlackBox
    X --> G[(Graph)]:::graphStep
    G --> C[Communities of<br/>related entities]:::graphStep
    C --> S[LLM summarises<br/>each community]:::llmBlackBox
  end
  subgraph each [For each question]
    direction LR
    Q[Question]:::plain -- local --> V[Vector search:<br/>nearest entities]:::vecBlackBox
    V --> N[Graph adds<br/>their neighbours]:::graphStep
    N --> A[LLM answers]:::llmStep
    Q -- global --> W[LLM reads the<br/>community summaries]:::llmStep
    W --> A
  end
  before --> each
  %% step colours mirror .fn-graph, .fn-vec, .fn-llm and .fn.bb in styles/index.css
  classDef plain fill:#FFFFFF,stroke:#848484,color:#26235C
  classDef graphStep fill:#E7E8F5,stroke:#4A5598,color:#26235C
  classDef vecStep fill:#FBEFD9,stroke:#94560A,color:#26235C
  classDef llmStep fill:#E8F3DC,stroke:#2F6B2A,color:#26235C
  classDef vecBlackBox fill:#FBEFD9,stroke:#C62828,stroke-width:2px,stroke-dasharray:5 3,color:#26235C
  classDef llmBlackBox fill:#E8F3DC,stroke:#C62828,stroke-width:2px,stroke-dasharray:5 3,color:#26235C
```

<div class="legend">
  <span class="lg lg-step-graph">graph step</span>
  <span class="lg lg-step-vec">vector step</span>
  <span class="lg lg-step-llm">LLM step</span>
  <span class="lg lg-bb">black box: output varies or cannot be traced</span>
</div>

- Answers "what are the main themes?" over a large pile of text
- Costs many LLM calls to build, and again when the text changes

<p class="fine">Sources: Edge et al. 2024 · Guo et al. 2024 · Gutiérrez et al. 2025</p>

<!--
The LLM builds the graph, so the graph is only as good as the extraction: no shapes, no shared IRIs by default.
Both LLM steps in the top row are black boxes: another run, or another model, gives a different graph and different summaries.
Local search starts from the entities whose description vectors are nearest the question's vector (the descriptions are embedded once, when indexing), then adds their relations, neighbours and source text.
Global search runs over the community summaries without vectors: the LLM answers from each summary, then combines the partial answers.
GraphRAG: arXiv 2404.16130. LightRAG: arXiv 2410.05779 (dual-level retrieval, incremental updates).
Examples: Microsoft GraphRAG; LightRAG and HippoRAG 2 are lighter variants.
HippoRAG: arXiv 2405.14831, HippoRAG 2: arXiv 2502.14802 (personalised PageRank over the graph).
-->
