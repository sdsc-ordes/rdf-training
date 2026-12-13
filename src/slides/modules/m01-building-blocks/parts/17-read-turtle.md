---
minutes: 5
class: code-small no-prefixes
---

# Read the Turtle

<div class="read-ttl">
<div>

```turtle
recipe:caesar-salad a schema:Recipe ;
    schema:name "Caesar salad"@en, "Caesar-Salat"@de ;
    schema:author person:luca-bernasconi ;
    schema:totalTime "PT20M"^^xsd:dayTimeDuration ;
    rec:hasIngredient food:romaine-lettuce, food:parmesan,
        food:egg, food:worcestershire-sauce .

person:luca-bernasconi schema:name "Luca Bernasconi" .

food:worcestershire-sauce a rec:Product ;
    rec:containsIngredient food:anchovy, food:vinegar .

food:anchovy a rec:FishOrSeafood .
```

</div>
<div class="read-qs">
  <div>
    <b>1 · Easy</b>
    <p>What is the recipe called in German, and how long does it take?</p>
    <p v-click class="ans">"Caesar-Salat", 20 minutes (<code>PT20M</code>)</p>
  </div>
  <div>
    <b>2 · Medium</b>
    <p>How many triples have <code>recipe:caesar-salad</code> as their subject?</p>
    <p v-click class="ans">9: one type, two names, the author, the time, four ingredients</p>
  </div>
  <div>
    <b>3 · Hard</b>
    <p>Is this salad safe for a guest with a fish allergy?</p>
    <p v-click class="ans">No: Worcestershire sauce contains anchovy, a fish. No triple says so next to the recipe; you follow two links.</p>
  </div>
</div>
</div>

<div class="exercise-meta">
  <span><b>Pairs · 3 min</b> · then hands up for each answer</span>
</div>

<p class="fine">Sources: W3C RDF 1.1 Turtle</p>

<!--
An excerpt of the course data (src/data/instances.ttl), shortened: the real recipe lists nine ingredients.
1. Literals: the @de tag picks the German name; PT20M is an ISO 8601 duration.
2. The semicolons repeat the subject, the commas repeat subject and predicate: 1 + 2 + 1 + 1 + 4 = 9. The other five triples in the file (14 in all) have other subjects.
3. Two hops: recipe -> rec:hasIngredient -> Worcestershire sauce -> rec:containsIngredient -> anchovy, and anchovy is a rec:FishOrSeafood.
   This is the hidden anchovy that competency question 4 ("Which recipes contain fish?") is about, and the reason products have rec:containsIngredient.
Extra for fast pairs: who wrote the recipe? (Follow schema:author to the person, then read its schema:name: Luca Bernasconi.)
-->
