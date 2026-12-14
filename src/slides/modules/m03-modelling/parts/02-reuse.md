---
minutes: 2
---

# (Re)using vocabularies

<div class="vocab-mix">
<pre class="vocab-code">recipe:rosti a <span class="vc vc-1">schema:Recipe</span> ;
    <span class="vc vc-1">schema:name</span> "Rösti"@en ;
    <span class="vc vc-1">schema:suitableForDiet</span> <span class="vc vc-1">schema:VegetarianDiet</span> ;
    <span class="vc vc-5">rec:cuisine</span> <span class="vc vc-2">cuisine:swiss</span> ;
    <span class="vc vc-5">rec:hasIngredientUsage</span> recipe:rosti-u2 .
<span></span>
recipe:rosti-u2 <span class="vc vc-5">rec:food</span> food:butter ;
    <span class="vc vc-5">rec:quantity</span> 40.0 ;
    <span class="vc vc-5">rec:unit</span> <span class="vc vc-3">unit:GM</span> .
<span></span>
food:lemon <span class="vc vc-5">rec:grownIn</span> <span class="vc vc-4">wd:Q29</span> .   <span class="cm"># Spain</span></pre>
<div class="vocab-legend">
  <div><i class="vc-1"></i><b>schema.org</b><span>recipes, names, diets</span></div>
  <div><i class="vc-2"></i><b>SKOS schemes</b><span>cuisines, allergens, courses</span></div>
  <div><i class="vc-3"></i><b>QUDT</b><span>units</span></div>
  <div><i class="vc-4"></i><b>Wikidata</b><span>countries</span></div>
  <div><i class="vc-5"></i><b><code>rec:</code> our own</b><span>ingredients, quantities, “grown in”</span></div>
</div>
</div>

<p class="fine">Sources: schema.org Recipe · W3C SKOS · QUDT · Vrandečić & Krötzsch 2014</p>

<div v-click="[1, 2]" class="quote-overlay mco">
  <img src="/img/mars-climate-orbiter.jpg" alt="Artist's rendering of the Mars Climate Orbiter above Mars" />
  <div>
    <p><b>Mars Climate Orbiter, lost in 1999</b></p>
    <p>Ground software did not convert English units to metric.</p>
    <p class="fine">Sources: NASA 1999</p>
    <p class="fine">Image: NASA/JPL/Corby Waste, public domain</p>
  </div>
</div>

<!--
Why our own rec:hasIngredient? schema:recipeIngredient is plain text ("400 g Gruyère, grated"):
fine for search engines, useless for "which recipes contain cheese?".
The colours mark where each term comes from; only the rec: terms are ours.
Click once to show the Mars Climate Orbiter, lost because ground software used pound-force seconds where newton-seconds were expected. Click again to hide it.
NASA's press release (10 November 1999) quotes the board chair, Arthur Stephenson: the root cause was "the failed translation of English units into metric units in a segment of ground-based, navigation-related mission software".
QUDT started in NASA's NExIOM project at Ames; no source says the crash triggered it.
-->
