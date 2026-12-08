---
minutes: 2
---

# Where text retrieval breaks

<div class="sdsc-features breaks">
  <div class="sdsc-feature">
    <h3>Multi-hop</h3>
    <p class="q">“Which dishes contain nuts?”</p>
    <div class="chips"><span>dish</span><i>→</i><span>sauce</span><i>→</i><span>nut</span></div>
  </div>
  <div class="sdsc-feature">
    <h3>Lists and counts</h3>
    <p class="q">“How many recipes are vegan?”</p>
    <div class="squares"><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
    <p class="cap">top 5 passages retrieved</p>
  </div>
  <div class="sdsc-feature">
    <h3>Hard constraints</h3>
    <p class="q">“Is it safe for a guest with coeliac disease?”</p>
    <div class="chips"><span class="no">a ranking</span><span class="ok">yes or no</span></div>
  </div>
  <div class="sdsc-feature">
    <h3>Whole corpus</h3>
    <p class="q">“What are the main themes of this cookbook?”</p>
    <div class="squares all"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
    <p class="cap">no single passage says</p>
  </div>
</div>

<!--
Vector RAG puts the few passages most similar to the question into the prompt. Four kinds of question need more.
Multi-hop: the answer is two links away, dish → sauce → ingredient; the sauce's passage never mentions the dish.
Lists and counts: "which dishes" or "how many" needs every match; retrieval returns the top 5 or 10 passages.
Hard constraints: the guest needs "no gluten", and similarity only ranks passages.
Whole corpus: the themes of a cookbook are in no single passage.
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
    <p class="lbl">built by</p>
    <div class="chips"><span>documents</span><i>→</i><span>LLM</span><i>→</i><span>graph</span></div>
    <p class="lbl">facts found by</p>
    <div class="chips"><span>communities</span><i>→</i><span>LLM reports</span></div>
    <p class="eg">Microsoft GraphRAG, LightRAG</p>
  </div>
  <div class="sdsc-feature">
    <h3>B · Curated KG</h3>
    <p class="lbl">built by</p>
    <div class="chips"><span>people, mappings</span><i>→</i><span>KG + SHACL</span></div>
    <p class="lbl">facts found by</p>
    <div class="chips"><span>LLM</span><i>→</i><span>SPARQL or MCP tools</span></div>
    <p class="eg">Text-to-SPARQL, SPARQL MCP servers</p>
  </div>
  <div class="sdsc-feature">
    <h3>C · Hybrid</h3>
    <p class="lbl">built by</p>
    <div class="chips"><span>graph from A or B</span><i>→</i><span>entity vectors</span></div>
    <p class="lbl">facts found by</p>
    <div class="chips"><span>vector search</span><i>→</i><span>graph links</span></div>
    <p class="eg">HybridRAG</p>
  </div>
</div>

<div class="chips ways-end"><span>facts found</span><i>→</i><span class="hl">LLM writes the answer</span></div>

<p class="fine">Sources: Edge et al. 2024 · Guo et al. 2024 · Pan et al. 2024 · Sarmah et al. 2024</p>

<!--
A suits large unstructured corpora and "global" questions, at a high indexing cost.
B suits structured, governed data: answers can cite IRIs. Shapes (SHACL) describe the schema to the LLM.
C is what most production systems end up with.
"Built by" is the top row of each diagram on the next slides, "Facts found by" the bottom row.
-->