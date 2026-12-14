---
minutes: 2
---

# Graph RAG against vector RAG

<table class="compact better">
  <thead><tr><th>Question type</th><th>Example</th><th>Answers better</th></tr></thead>
  <tbody>
    <tr><td>Multi-hop</td><td>“Which dishes contain nuts?”</td><td><span class="win">graph RAG</span></td></tr>
    <tr><td>Counting, aggregation</td><td>“How many recipes are vegan?”</td><td><span class="win">graph RAG</span></td></tr>
    <tr><td>Single-hop detail</td><td>“How long does rösti take?”</td><td><span class="win alt">vector RAG</span></td></tr>
  </tbody>
</table>

<p class="fine">Sources: Han et al. 2025</p>

<!--
Han et al. (RAG vs. GraphRAG: A Systematic Evaluation and Key Insights, arXiv 2502.11371) ran both on the same benchmarks:
graph-based RAG does better on multi-hop and aggregation questions, vector RAG stays strong on single-hop detail, and they conclude the two complement each other.
The examples are ours, from the recipe graph; the first two are the question types of the earlier "Where text retrieval breaks" slide.
Benchmarks also exist (e.g. GraphRAG-Bench); results depend heavily on the question mix.
-->
