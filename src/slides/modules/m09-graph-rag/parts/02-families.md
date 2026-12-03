---
minutes: 2
---

# Where text retrieval breaks

Vector RAG puts the few passages most similar to the question into the prompt. Four kinds of question need more.

<div class="sdsc-features">
  <div class="sdsc-feature">
    <h3>Multi-hop</h3>
    <p>The answer is two links away: dish → sauce → ingredient. The sauce's label never mentions the dish.</p>
  </div>
  <div class="sdsc-feature">
    <h3>Lists and counts</h3>
    <p>"Which dishes" or "how many" needs every match. Retrieval returns the top 5 or 10 passages.</p>
  </div>
  <div class="sdsc-feature">
    <h3>Hard constraints</h3>
    <p>A guest with coeliac disease needs "no gluten", not "probably none". Similarity gives a ranking, not a yes or no.</p>
  </div>
  <div class="sdsc-feature">
    <h3>Whole corpus</h3>
    <p>What are the main themes of this cookbook? No single passage says.</p>
  </div>
</div>

<!--
Vector RAG: chunk documents, embed them, retrieve the top-k most similar chunks, paste them into the prompt.
It is good at single-hop lookups in text and remains the right tool for those.
-->

---
minutes: 2
---

# Three ways to bring in a graph

<div class="sdsc-features ways">
  <div class="sdsc-feature">
    <h3>A · LLM-built graph</h3>
    <p><b>Built by</b> an LLM, from your documents</p>
    <p><b>Facts found by</b> a clustering algorithm, then an LLM report on each community</p>
    <p class="eg">Microsoft GraphRAG, LightRAG</p>
  </div>
  <div class="sdsc-feature">
    <h3>B · Curated KG</h3>
    <p><b>Built by</b> people and mappings, checked with SHACL</p>
    <p><b>Facts found by</b> a SPARQL query the LLM writes, or graph tools it calls (MCP)</p>
    <p class="eg">Text-to-SPARQL, SPARQL MCP servers</p>
  </div>
  <div class="sdsc-feature">
    <h3>C · Hybrid</h3>
    <p><b>Built by</b> either way, plus a vector index of the entities</p>
    <p><b>Facts found by</b> vector search, then the links in the graph</p>
    <p class="eg">HybridRAG</p>
  </div>
</div>

All three end with an LLM writing the answer from the facts found.

<p class="fine">Sources: Edge et al. 2024 · Guo et al. 2024 · Pan et al. 2024 · Sarmah et al. 2024</p>

<!--
A suits large unstructured corpora and "global" questions, at a high indexing cost.
B suits structured, governed data: answers can cite IRIs. Shapes (SHACL) describe the schema to the LLM.
C is what most production systems end up with.
"Built by" is the top row of each diagram on the next slides, "Facts found by" the bottom row.
-->
