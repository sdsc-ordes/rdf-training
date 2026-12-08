---
minutes: 2
---

# IKEA: accessories for every sofa

<div class="dsci case">
  <div class="case-triples">
    <p class="case-step">An interior designer writes a rule about groups of products</p>
    <Triple s="Cushion for indoors" p="makes it comfortable" o="Indoor sofa" />
    <p class="case-step">Product attributes, such as "suitable for indoor", put each product in a group</p>
    <Triple s="SVARTHÖ cushion" p="is a" o="Cushion for indoors" />
    <Triple s="SÖDERHAMN sofa" p="is a" o="Indoor sofa" />
    <p class="case-step">The graph adds a link for every matching pair</p>
    <Triple class="spo-gen" s="SVARTHÖ cushion" p="goes well with" o="SÖDERHAMN sofa" />
  </div>
  <div class="dsci-text">
    <h3>Problem</h3>
    <p>IKEA.com has 1,587 sofas with 10 accessories each: 15,870 pairs, too many to pick by hand. Recommendations came from statistics on what other customers did.</p>
    <h3>Why a knowledge graph</h3>
    <p>Fewer customers accept cookies, so the statistics get less data. They cannot say why two products go together, and their mistakes are hard to vet. One rule from a designer covers every matching product, and each recommendation it produces carries the rule as its reason.</p>
    <h3>Stack</h3>
    <p>Turtle files in Git, SHACL checks, a triplestore, and a property graph for path queries</p>
  </div>
</div>

<p class="fine">Sources: Kari 2023a · Kari 2023b</p>

<!--
The rule and the product names are from Katariina Kari's 2023 talk. In a store the same problem is small: about 25 sofas with 3 accessories each, 75 pairs.
Other rules in the talk: a throw also makes an indoor sofa comfortable, a lint roller helps in caring for it. Tens of such rules give hundreds of recommendations for all indoor sofas.
Kari's point about the reason: once captured, it can be reused elsewhere, for example in image recognition.
The 2023 talk asked whether LLMs could suggest such rules for experts to check; nothing has been published on that since.
The use-case module has a second IKEA slide with the three layers of the graph.
-->
