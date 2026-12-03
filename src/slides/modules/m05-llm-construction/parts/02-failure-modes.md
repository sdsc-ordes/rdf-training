---
minutes: 2
---

# How LLMs get RDF wrong

<div class="sdsc-features">
  <div class="sdsc-feature">
    <h3>Invented terms</h3>
    <p><code>schema:PescatarianDiet</code> sounds right but does not exist. Closed shapes and lists of allowed values catch it.</p>
  </div>
  <div class="sdsc-feature">
    <h3>Broken syntax</h3>
    <p>Undeclared prefixes and unescaped quotes: the file does not even parse. The parser stops it before validation.</p>
  </div>
  <div class="sdsc-feature">
    <h3>Wrong datatypes</h3>
    <p><code>"25 min"</code> instead of a duration; <code>30.5</code> is a decimal, not a double. <code>sh:datatype</code> catches both.</p>
  </div>
  <div class="sdsc-feature">
    <h3>Plausible but false</h3>
    <p>Coordinates for a site in Switzerland that point to San Francisco. Only checks that know the domain catch this.</p>
  </div>
</div>

<div class="sdsc-takeaway">
  <h3>LLMs can't think</h3>
  <ul>
    <li><b>Implicit knowledge:</b> vegan is a stricter diet than vegetarian</li>
    <li><b>Reasoning and logic:</b> so vegetarians can eat vegan recipes too</li>
  </ul>
</div>

<p class="fine">Sources: schema.org</p>

<!--
Never trust Wikidata IDs an LLM writes from memory: look them up.
The vegan example is b11 under Broken data to try in the RETE lab (Validate KG): an LLM's first attempt tags the gazpacho schema:VeganDiet without schema:VegetarianDiet, so a query for the vegetarian tag misses it. No course shape asks for the vegetarian tag, so validation does not report it; q09 works the diet out from the ingredients.
-->
