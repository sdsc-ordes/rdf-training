---
layout: two-cols-header
class: code-small
layoutClass: no-prefixes
minutes: 3
---

# Predict the rows

Which recipes contain cheese?

::left::

```turtle
recipe:fondue-moitie-moitie
    schema:name "Fondue moitié-moitié"@fr,
        "Fondue moitié-moitié"@de,
        "Half-and-half fondue"@en ;
    rec:hasIngredient food:gruyere,
        food:vacherin-fribourgeois .
recipe:caesar-salad schema:name "Caesar salad"@en ;
    rec:hasIngredient food:parmesan .
recipe:spaghetti-al-pesto
    schema:name "Spaghetti with pesto"@en ;
    rec:hasIngredient food:pesto .
food:gruyere a rec:HardCheese .
food:vacherin-fribourgeois a rec:Cheese .
food:parmesan a rec:HardCheese .
food:pesto rec:containsIngredient food:parmesan .
rec:HardCheese rdfs:subClassOf rec:Cheese .
```

::right::

```sparql
SELECT ?name WHERE {
  ?recipe schema:name ?name ;
          rec:hasIngredient ?food .
  ?food a rec:Cheese .
}
```

<table v-click class="compact tight">
  <thead><tr><th>?name</th></tr></thead>
  <tbody>
    <tr><td><code>"Fondue moitié-moitié"@fr</code></td></tr>
    <tr><td><code>"Fondue moitié-moitié"@de</code></td></tr>
    <tr><td><code>"Half-and-half fondue"@en</code></td></tr>
  </tbody>
</table>

<p v-click>The Caesar salad is missing because the query does not follow <code>rdfs:subClassOf</code>. The spaghetti is missing because its Parmesan is inside the pesto.</p>

<div v-click class="popup code-popup">
<p><b>Following both paths</b></p>
<div class="popup-pair">
<div>

```sparql
SELECT DISTINCT ?name WHERE {
  ?recipe schema:name ?name ;
          rec:hasIngredient/rec:containsIngredient* ?food .
  ?food a/rdfs:subClassOf* rec:Cheese .
  FILTER(lang(?name) = "en")
}
```

</div>
<div>
<table class="compact tight">
  <thead><tr><th>?name</th></tr></thead>
  <tbody>
    <tr><td><code>"Half-and-half fondue"@en</code></td></tr>
    <tr><td><code>"Caesar salad"@en</code></td></tr>
    <tr><td><code>"Spaghetti with pesto"@en</code></td></tr>
  </tbody>
</table>
</div>
</div>
<div v-click class="sdsc-takeaway"><b>Question:</b> why are <code>rec:hasIngredient</code> and <code>rec:containsIngredient</code> two properties?</div>
</div>

<!--
Ask the room to predict before revealing. Most people expect three recipes with one row each.
Three rows for one recipe: the pattern fits once for each name of the fondue. The language filter from the previous query, FILTER(lang(?name) = "en"), leaves one row.
The fondue matches through Vacherin Fribourgeois, which is typed rec:Cheese. Gruyère alone would not match.
Caesar salad: Parmesan is a rec:HardCheese. The subclass triple is in the graph, but a query matches only the triples written there and does no inference. Validation behaves the same way (the vegan rule in the SHACL section).
Spaghetti: the Parmesan is an ingredient of the pesto, two steps from the recipe.
Third click: the popup follows both paths and finds all three recipes. The ingredient path rec:hasIngredient/rec:containsIngredient* alone adds no row: the Parmesan in the pesto is typed rec:HardCheese, so the spaghetti also needs a/rdfs:subClassOf*. Without DISTINCT the fondue comes back six times (three names, matched through the Gruyère and through the Vacherin).
The data is an excerpt of the course graph; on the whole graph in the RETE lab, both queries return the same rows as here.
-->
