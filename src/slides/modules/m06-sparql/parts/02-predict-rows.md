---
class: no-prefixes
minutes: 3
---

# Predict the rows

Which recipes contain dairy?

<div class="food-demo">
<div class="food-map">
  <div class="food-row">
    <b class="food-box food-recipe">Rösti<i v-click="1">✓</i></b>
    <span class="food-link">hasIngredient</span>
    <span class="food-box">Butter<small>a DairyProduct</small></span>
  </div>
  <div class="food-row">
    <b class="food-box food-recipe">Fondue<i v-click="2">✓</i></b>
    <span class="food-link">hasIngredient</span>
    <span class="food-box">Gruyère<small>a HardCheese</small></span>
  </div>
  <div class="food-row">
    <b class="food-box food-recipe">Spaghetti with pesto<i v-click="2">✓</i></b>
    <span class="food-link">hasIngredient</span>
    <span class="food-box">Pesto<small>a Product</small></span>
    <span class="food-link">containsIngredient</span>
    <span class="food-box">Parmesan<small>a HardCheese</small></span>
  </div>
  <div class="food-row food-classes">
    <span class="food-box">HardCheese</span>
    <span class="food-link">subClassOf</span>
    <span class="food-box">Cheese</span>
    <span class="food-link">subClassOf</span>
    <span class="food-box">DairyProduct</span>
  </div>
</div>
<div>

````md magic-move {at: 2}
```sparql
SELECT ?recipe WHERE {
  ?recipe rec:hasIngredient ?food .
  ?food a rec:DairyProduct .
}
```
```sparql
SELECT ?recipe WHERE {
  ?recipe rec:hasIngredient
          /rec:containsIngredient* ?food .
  ?food a/rdfs:subClassOf* rec:DairyProduct .
}
```
````

<table class="compact tight">
  <thead><tr><th>?recipe</th></tr></thead>
  <tbody>
    <tr v-click="1"><td><code>recipe:rosti</code></td></tr>
    <tr v-click="2"><td><code>recipe:fondue-moitie-moitie</code></td></tr>
    <tr v-click="2"><td><code>recipe:spaghetti-al-pesto</code></td></tr>
  </tbody>
</table>

<div class="swap">
<p v-click="[1, 2]">The query does not follow <code>rdfs:subClassOf</code>, and it does not look inside the pesto.</p>
<div v-click="3" class="sdsc-takeaway"><b>RDFS inference:</b> some SPARQL engines, such as Stardog and Virtuoso, can follow <code>rdfs:subClassOf</code> at query time. The first query then also finds the fondue.</div>
</div>

</div>
</div>

<p class="fine">Sources: Stardog inference · Virtuoso inference</p>

<!--
Ask the room to predict before revealing. Most people expect all three recipes.
First click: one row. Rösti matches because butter is typed rec:DairyProduct itself.
Fondue: Gruyère is a rec:HardCheese. The subclass triples are in the graph, but by default a query matches only the triples written there and does no inference. Validation behaves the same way (the vegan rule in the SHACL section).
Spaghetti: the Parmesan is an ingredient of the pesto, two steps from the recipe.
Second click: the query follows both paths and finds all three. The star means zero or more steps. The spaghetti needs both paths, because the Parmesan in the pesto is a rec:HardCheese.
Third click: with RDFS inference the engine treats Gruyère as a rec:DairyProduct, so the first query finds the fondue. The spaghetti stays missing, because RDFS says nothing about rec:containsIngredient. Stardog rewrites the query when reasoning is on; Virtuoso needs a rule set named in the query (define input:inference). The W3C describes the expected answers in SPARQL 1.1 Entailment Regimes (2013).
The picture is a part of the course graph. On the whole graph the first query also finds the apple tart, the brasato and the quiche, and the second one adds the Caesar salad (Parmesan). A recipe comes back once per dairy ingredient, so the fondue appears twice (Gruyère and Vacherin); SELECT DISTINCT removes the repeats.
Hands-on 4 has this question as q05, with the recipe names and the dairy ingredient in the result.
-->
