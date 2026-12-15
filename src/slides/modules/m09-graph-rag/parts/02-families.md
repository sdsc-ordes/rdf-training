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
