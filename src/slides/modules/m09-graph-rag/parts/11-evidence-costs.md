---
minutes: 3
---

# Evidence and costs

<div class="wins">
  <div><span>multi-hop</span><i>→</i><b>graph RAG</b></div>
  <div><span>aggregation</span><i>→</i><b>graph RAG</b></div>
  <div><span>single-hop detail</span><i>→</i><b>vector RAG</b></div>
</div>

<div class="costs">
  <div>
    <h3>Paid when building</h3>
    <p><b>LLM-built graph</b> an LLM call per chunk, again when text changes</p>
    <p><b>Hybrid</b> an embedding index kept in step with the graph</p>
    <p><b>Text-to-SPARQL</b> a schema description and examples</p>
    <p><b>Curated KG</b> modelling and data work, as in this course</p>
  </div>
  <div>
    <h3>Paid per question</h3>
    <p><b>Agents</b> several LLM calls, so more latency</p>
    <p><b>Text-to-SPARQL</b> a retry loop</p>
  </div>
</div>

<p class="fine">Sources: Han et al. 2025</p>

<!--
Top row, paraphrasing Han et al. (RAG vs. GraphRAG: A Systematic Evaluation and Key Insights, arXiv 2502.11371): graph-based RAG does better on multi-hop and aggregation questions,
vector RAG stays strong on single-hop detail, and the two are complementary.
Fill in figures from your own run of notebook 03 (tokens to index, calls and seconds per answer).
Benchmarks also exist (e.g. GraphRAG-Bench); results depend heavily on the question mix.
-->
