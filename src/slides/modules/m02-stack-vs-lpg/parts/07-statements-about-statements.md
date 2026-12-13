---
minutes: 3
class: no-prefixes nerd
---

# Statements about statements

<p class="stmt-lead">A property graph keeps the stars on the edge, <code>-[:RATED {stars: 5}]-></code>; RDF has four ways:</p>

<div class="sdsc-features stmt-cards">
<div class="sdsc-feature">
<h3>Extra node</h3>

```turtle
@prefix ex: <http://example.org/> .
ex:rating-1 ex:by person:alice ;
    ex:of recipe:rosti ;
    ex:stars 5 .
```

<p class="tags"><span>one relationship</span><span class="ok">works in every tool</span></p>
</div>
<div class="sdsc-feature">
<h3>Named graph</h3>

<!-- check: skip (TriG) -->
```turtle
@prefix ex: <http://example.org/> .
ex:app-ratings { person:alice ex:rated recipe:rosti . }
ex:app-ratings prov:wasDerivedFrom ex:recipe-app .
```

<p class="tags"><span>a group of triples</span><span class="ok">standard, widely supported</span></p>
</div>
<div class="sdsc-feature">
<h3>RDF 1.2</h3>

<!-- check: skip (RDF 1.2 triple term) -->
```turtle
@prefix ex: <http://example.org/> .
ex:rating-1 rdf:reifies
    <<( person:alice ex:rated recipe:rosti )>> ;
    ex:stars 5 .
```

<p class="tags"><span>one triple</span><span class="warn">new, few tools yet</span></p>
</div>
<div class="sdsc-feature">
<h3>Classic reification</h3>

```turtle
@prefix ex: <http://example.org/> .
ex:r1 rdf:subject person:alice ;
    rdf:predicate ex:rated ;
    rdf:object recipe:rosti ;
    ex:stars 5 .
```

<p class="tags"><span>one triple</span><span class="no">4 extra triples each</span></p>
</div>
</div>

<p class="fine">Sources: Noy & Rector 2006 · W3C RDF 1.1 Concepts · W3C RDF Schema 1.1 · W3C RDF 1.2</p>

<!--
Context: the previous slide showed the gap. A triple has three slots, so a fact about the triple itself (stars, confidence, source, date) needs one of these patterns.
Extra node (the "n-ary relation" pattern): the rating is a thing with its own properties. Works in every RDF tool today.
Drawback: no standard link to the triple it describes; each project invents its own terms (ex:by, ex:of).
Wikidata uses it for every statement: a statement node holds the value, qualifiers such as pq:P585 (point in time) and references (prov:wasDerivedFrom).
The wdt: triples are shortcuts to the best value. It is also how we model ingredient amounts (rec:IngredientUsage).
Named graph: say things about a group of triples, such as source, date, licence or access rights. Needs TriG or N-Quads; SPARQL queries it with GRAPH.
RDF does not define what a graph name stands for, so each project decides. One graph per triple works but is heavy.
Nanopublications in the life sciences use three named graphs per claim: the assertion, its provenance and its publication info.
RDF 1.2: the same extra node, plus a standard link, rdf:reifies, to a triple term. The annotation syntax on the previous slide is shorthand for this.
RDF 1.2 is a Candidate Recommendation: check your triplestore's support.
Classic reification: in RDF since 1999. rdf:subject, rdf:predicate and rdf:object (often with a rdf:Statement type) describe a triple,
but do not state it: person:alice ex:rated recipe:rosti has to be written separately. RDF 1.2 keeps it for compatibility.
Not shown: singleton properties (Nguyen et al., WWW 2014), a one-off predicate per triple (ex:rated-1 singletonPropertyOf ex:rated). A research idea with little tool support.
Which to use: facts about one relationship, an extra node now and RDF 1.2 later; where a batch of data came from, a named graph; classic reification only for old tools.
-->
