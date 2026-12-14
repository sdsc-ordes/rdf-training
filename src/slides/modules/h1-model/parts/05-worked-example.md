---
layout: two-cols-header
class: code-small no-prefixes
minutes: 4
---

# From a question to data to terms

::left::

<p class="we-q"><b>Easy</b> Which recipes take less than 30 minutes?</p>
<p class="we-step">1 · Data</p>

```turtle
recipe:rosti a schema:Recipe ;
    schema:totalTime "PT40M"^^xsd:dayTimeDuration .
```

<p class="we-step">2 · Terms</p>
<p class="we-reuse"><code>schema:Recipe</code> and <code>schema:totalTime</code> exist on schema.org: nothing to define</p>

::right::

<p class="we-q"><b>Harder</b> Which recipes use ingredients grown in Spain?</p>
<p class="we-step">1 · Data</p>

```turtle
recipe:gazpacho a schema:Recipe ;
    rec:hasIngredient food:tomato .
food:tomato a rec:Food ;
    rec:grownIn wd:Q29 .
```

<p class="we-step">Avoid</p>
<p class="we-dont"><code>food:tomato rec:grownIn "Spain"</code>: text cannot link to Wikidata</p>
<p class="we-step">2 · Terms</p>

```turtle
rec:Food a rdfs:Class ;
    rdfs:label "Food"@en ;
    skos:definition "Anything a recipe can use"@en .
rec:hasIngredient a rdf:Property ;
    rdfs:label "has ingredient"@en ;
    rdfs:domain schema:Recipe ; rdfs:range rec:Food .
rec:grownIn a rdf:Property ; rdfs:label "grown in"@en ;
    rdfs:domain rec:Food .
```


<!--
The order in hands-on 2: write the data a question needs first, then define every class and property that data uses.
Data first shows which facts are missing; terms written before any data tend to be classes nobody uses.
Easy: everything comes from schema.org, so step 2 is a lookup. Harder: three terms of our own, each with a domain or range.
Each term gets a label people can read (rdfs:label) and a one-line definition (skos:definition); the slide shows one definition to save space. The course ontology (src/data/ontology/ontology.ttl) has both for every term.
The crossed-out line under the harder question is the most common mistake: a string where a thing belongs. "Spain" cannot be merged with Wikidata or queried for its continent.
Questions 1 and 3 of the five; groups pick two of the five for the hands-on.
-->
