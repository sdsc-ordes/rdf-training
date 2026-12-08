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

<!--
Ask the room to predict before revealing. Most people expect three recipes with one row each.
Three rows for one recipe: the pattern fits once for each name of the fondue. The language filter from the previous query, FILTER(lang(?name) = "en"), leaves one row.
The fondue matches through Vacherin Fribourgeois, which is typed rec:Cheese. Gruyère alone would not match.
Caesar salad: Parmesan is a rec:HardCheese. The subclass triple is in the graph, but a query matches only the triples written there and does no inference. Validation behaves the same way (the vegan rule in the SHACL section).
Spaghetti: the Parmesan is an ingredient of the pesto, two steps from the recipe.
"Following paths" fixes both, with rec:hasIngredient/rec:containsIngredient* and a/rdfs:subClassOf*.
The data is an excerpt of the course graph; the same query on the whole graph in the RETE lab returns the same three rows.
-->
