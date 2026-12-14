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
    <h3>When to use SKOS</h3>
    <p>For values that data points to: cuisines, allergens, subject headings, code lists. Nothing has the type <code>cuisine:swiss</code>.</p>
  </div>
  <div class="sdsc-feature">
    <h3>What it adds over RDFS</h3>
    <p>Labels per language, a hierarchy that adds no facts (<code>skos:broader</code>), matches to other schemes and editors such as VocBench.</p>
  </div>
  <div class="sdsc-feature">
    <h3>When to use a class</h3>
    <p>Members need their own properties or rules, as food types do (<code>rec:HardCheese</code>).</p>
  </div>
</div>

<p class="fine">Sources: W3C SKOS · Stellato et al. 2020</p>

<!--
SKOS (W3C, 2009) writes thesauri, classification schemes and code lists as data. skos:Concept is a class; each cuisine is one instance of it. Cut down from src/data/ontology/enumerations.ttl.
Why not RDFS alone? You could write your own rec:parentCuisine and rdfs:label. SKOS is the shared version of that: one prefLabel per language plus altLabel for synonyms, broader/narrower, skos:exactMatch to AGROVOC or Wikidata, and thesaurus editors (VocBench, PoolParty) read and write it. AGROVOC, EuroVoc and the Library of Congress Subject Headings are published in SKOS.
Ask the room: is "Swiss" a kind of recipe or a value a recipe has? If it is a value, SKOS.
If cuisines were classes, every recipe would need a type such as recipe:rosti a cuisine:Swiss, and with cuisine:Swiss rdfs:subClassOf cuisine:European a reasoner would also make it a European recipe. With SKOS the recipe points to a concept and the hierarchy stays between the concepts. Rösti does not become a European recipe; a query follows skos:broader* when it needs to.
Checking the value: rec:cuisine rdfs:range skos:Concept rejects nothing (a range only adds a type), so shapes.ttl uses sh:node with skos:inScheme cuisine:scheme to check that the value comes from the cuisine scheme.
skos:broader is not transitive; skos:broaderTransitive is its transitive super-property. In SPARQL, ?recipe rec:cuisine/skos:broader* cuisine:european finds the Swiss, Italian and French recipes.
Labels: the SKOS Reference allows at most one skos:prefLabel per language tag. SHACL can check this with sh:uniqueLang true on skos:prefLabel; our shapes do not.
Why food types are classes and allergens are concepts: the vegan rule uses sh:class rec:AnimalProduct, which follows rdfs:subClassOf. The gluten-free rule only needs rec:hasAllergen with sh:hasValue allergen:gluten.
Mappings to other schemes: skos:exactMatch is transitive, skos:closeMatch is not, so chains of close matches do not spread. owl:sameAs would merge every statement about both IRIs.
Editors for SKOS: VocBench (EuroVoc, AGROVOC) and PoolParty, on the tools slide.
-->
