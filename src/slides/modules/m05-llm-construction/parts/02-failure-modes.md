---
minutes: 2
---

# How LLMs get RDF wrong

<div class="catch-rows">
  <div class="catch-head"><span></span><span>The LLM writes</span><span></span><span>Caught by</span></div>
  <div><b>Invented term</b><code class="no">schema:PescatarianDiet</code><i>→</i><span class="ok">closed shape, <code>sh:in</code> list</span></div>
  <div><b>Broken syntax</b><code class="no">"the "best" rösti"</code><i>→</i><span class="ok">the parser</span></div>
  <div><b>Wrong datatype</b><code class="no">"25 min"</code><i>→</i><span class="ok"><code>sh:datatype xsd:duration</code></span></div>
  <div><b>Plausible but false</b><span class="no"><code>37.77, -122.42</code> <small>San Francisco, for a Swiss site</small></span><i>→</i><span class="ok">only a check that knows the domain</span></div>
</div>

<div class="sdsc-takeaway">
  <h3>What LLMs miss</h3>
  <ul>
    <li><b>Implicit knowledge:</b> vegan is a stricter diet than vegetarian</li>
    <li><b>Reasoning and logic:</b> so vegetarians can eat vegan recipes too</li>
  </ul>
</div>

<p class="fine">Sources: schema.org</p>

<!--
The rows: an invented class that sounds right; unescaped quotes and undeclared prefixes, so the file does not even parse; a duration written as text (and 30.5, which Turtle reads as an xsd:decimal, where the shape asks for xsd:double); coordinates that parse and validate but point to the wrong continent.
Never trust Wikidata IDs an LLM writes from memory: look them up.
The vegan example is b11 in the RETE lab (Hands-on 3 tab, Add the LLM's first attempt): an LLM's first attempt tags the gazpacho schema:VeganDiet without schema:VegetarianDiet, so a query for the vegetarian tag misses it. No course shape asks for the vegetarian tag, so validation does not report it; q09 works the diet out from the ingredients.
-->
