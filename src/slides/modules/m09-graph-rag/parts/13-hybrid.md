---
minutes: 3
---

# C · Hybrid of vector search and graph

```mermaid {scale: 0.6}
graph TB
  subgraph before [Before any question]
    direction LR
    K[(Knowledge<br/>graph)]:::graphStep --> E[Embedding model<br/>turns labels and<br/>descriptions<br/>into vectors]:::vecStep
    E --> I[(Vector index)]:::vecStep
  end
  subgraph each [For each question]
    direction LR
    Q[Question]:::plain --> QV[Question<br/>as a vector]:::vecStep
    QV --> V[Vector search<br/>finds the<br/>nearest entities]:::vecBlackBox
    V --> G[Graph follows<br/>their links]:::graphStep
    G --> A[LLM answers<br/>from the<br/>linked facts]:::llmStep
  end
  before --> each
  %% step colours mirror .fn-graph, .fn-vec, .fn-llm and .fn.bb in styles/index.css
  classDef plain fill:#FFFFFF,stroke:#848484,color:#26235C
  classDef graphStep fill:#E7E8F5,stroke:#4A5598,color:#26235C
  classDef vecStep fill:#FBEFD9,stroke:#94560A,color:#26235C
  classDef llmStep fill:#E8F3DC,stroke:#2F6B2A,color:#26235C
  classDef vecBlackBox fill:#FBEFD9,stroke:#C62828,stroke-width:2px,stroke-dasharray:5 3,color:#26235C
```

<div class="legend">
  <span class="lg lg-step-graph">graph step</span>
  <span class="lg lg-step-vec">vector step</span>
  <span class="lg lg-step-llm">LLM step</span>
  <span class="lg lg-bb">black box: output varies or cannot be traced</span>
</div>

- Vector search matches the question's wording to entity labels, synonyms included
- When the data changes, both the graph and the vectors need updating
- HybridRAG, tested on earnings-call transcripts, scored higher than vector or graph retrieval alone

<p class="fine">Sources: Peng et al. 2024 · Sarmah et al. 2024</p>

<!--
Recipe example: "Is that salad with the anchovy dressing safe for a fish allergy?" Vector search matches the wording to Caesar salad.
The graph then follows rec:hasIngredient/rec:containsIngredient* to Worcestershire sauce, anchovy and allergen:fish.
The graph can be curated (B) or LLM-built (A). A pretrained embedding model turns text into vectors; nothing is trained on your data.
The vector matches are a black box: they come from a similarity score, not a rule you can check, and shift when the embedding model or index changes.
The papers call the matches entry points. The graph expands from them along their edges, with a hop limit or a query; the prompt gets the question, the matched text and the triples found.
Peng et al. survey graph RAG in three stages: graph-based indexing, graph-guided retrieval, graph-enhanced generation. Retrieval can return nodes, triples, paths or subgraphs.
HybridRAG (arXiv 2408.04948): context from a vector database and a knowledge graph, on Q&A from financial earnings calls.
It beat each method alone on retrieval accuracy and answer generation. The abstract gives no numbers and the paper names no venue.
-->
