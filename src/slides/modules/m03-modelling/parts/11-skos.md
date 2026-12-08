---
minutes: 3
class: code-small no-prefixes nerd
---

# Modelling with SKOS

<div class="skos-top">
<div>

```turtle
cuisine:swiss a skos:Concept ;
    skos:inScheme cuisine:scheme ;
    skos:broader cuisine:european ;
    skos:prefLabel "Swiss"@en, "Schweizerisch"@de .

recipe:rosti rec:cuisine cuisine:swiss .
```

</div>
<div>

```mermaid {scale: 0.58}
graph LR
  R["recipe:rosti"] -->|rec:cuisine| S["cuisine:swiss"]
  T["cuisine:ticinese"] -->|skos:broader| S
  S -->|skos:broader| E["cuisine:european"]
```

</div>
</div>

<div class="sdsc-features">
  <div class="sdsc-feature">
    <h3>A concept is a value</h3>
    <p>Recipes point to it. Nothing has the type <code>cuisine:swiss</code>.</p>
  </div>
  <div class="sdsc-feature">
    <h3><code>skos:broader</code> adds no facts</h3>
    <p>Rösti does not become a European recipe. A query follows <code>skos:broader*</code>.</p>
  </div>
  <div class="sdsc-feature">
    <h3>When to use a class</h3>
    <p>Members need their own properties or inherited rules, as food types do (<code>rec:HardCheese</code>).</p>
  </div>
</div>

<div v-click class="popup code-popup">
<p><b><code>rdfs:range</code> rejects nothing, so a shape checks the scheme</b></p>

```turtle
rec:cuisine rdfs:range skos:Concept .

recsh:Recipe-cuisine sh:path rec:cuisine ;
    sh:node recsh:CuisineConcept .
recsh:CuisineConcept sh:property [
    sh:path skos:inScheme ;
    sh:hasValue cuisine:scheme ] .
```

</div>

<p class="fine">Sources: W3C SKOS · W3C SHACL</p>

<!--
Click: the range and the shape that checks the value. Cut down from the three ontology modules: src/data/ontology/enumerations.ttl, ontology.ttl and shapes.ttl.
SKOS (W3C, 2009) writes thesauri, classification schemes and code lists as data. skos:Concept is a class; each cuisine is one instance of it.
If cuisines were classes, every recipe would need a type such as recipe:rosti a cuisine:Swiss, and with cuisine:Swiss rdfs:subClassOf cuisine:European a reasoner would also make it a European recipe. With SKOS the recipe points to a concept and the hierarchy stays between the concepts.
skos:broader is not transitive; skos:broaderTransitive is its transitive super-property. In SPARQL, ?recipe rec:cuisine/skos:broader* cuisine:european finds the Swiss, Italian and French recipes.
Labels: the SKOS Reference allows at most one skos:prefLabel per language tag. SHACL can check this with sh:uniqueLang true on skos:prefLabel; our shapes do not.
Why food types are classes and allergens are concepts: the vegan rule uses sh:class rec:AnimalProduct, which follows rdfs:subClassOf. The gluten-free rule only needs rec:hasAllergen with sh:hasValue allergen:gluten.
Mappings to other schemes: skos:exactMatch is transitive, skos:closeMatch is not, so chains of close matches do not spread. owl:sameAs would merge every statement about both IRIs.
Editors for SKOS: VocBench (EuroVoc, AGROVOC) and PoolParty, on the tools slide.
-->
