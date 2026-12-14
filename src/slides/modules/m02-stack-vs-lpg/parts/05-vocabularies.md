---
minutes: 3
---

# Languages and vocabularies

<table class="compact tight vocab-table">
  <thead><tr><th></th><th>Used for</th><th>One triple</th></tr></thead>
  <tbody>
    <tr class="grp"><td colspan="3">Modelling languages: terms for describing terms</td></tr>
    <tr><td><b>RDFS</b></td><td>classes, hierarchies, domain and range</td><td><code>rec:HardCheese rdfs:subClassOf rec:Cheese</code></td></tr>
    <tr><td><b>OWL</b></td><td>richer logic for reasoning</td><td><code>rec:usedIn owl:inverseOf rec:hasIngredient</code></td></tr>
    <tr><td><b>SKOS</b></td><td>code lists, thesauri, taxonomies</td><td><code>cuisine:swiss skos:broader cuisine:european</code></td></tr>
    <tr><td><b>SHACL</b></td><td>rules your data must follow</td><td><code>recsh:RecipeShape sh:targetClass schema:Recipe</code></td></tr>
    <tr><td><b>XSD</b></td><td>datatypes for values</td><td><code>recipe:rosti schema:totalTime "PT40M"^^xsd:dayTimeDuration</code></td></tr>
    <tr class="grp"><td colspan="3">Domain vocabularies: terms for describing things</td></tr>
    <tr><td><b>schema.org</b></td><td>things on the web, recipes included</td><td><code>recipe:rosti a schema:Recipe</code></td></tr>
    <tr><td><b>Dublin Core, DCAT</b></td><td>documents and datasets</td><td><code>ex:recipes a dcat:Dataset ; dcterms:creator person:robin</code></td></tr>
    <tr><td><b>PROV-O</b></td><td>who made what, how</td><td><code>recipe:rosti prov:wasDerivedFrom ex:grandmas-cookbook</code></td></tr>
    <tr><td><b>QUDT</b></td><td>units and quantities</td><td><code>recipe:rosti-u2 rec:unit unit:GM</code></td></tr>
    <tr><td><b>Wikidata</b></td><td>identifiers for almost anything</td><td><code>food:fuji-apple rec:grownIn wd:Q29</code></td></tr>
  </tbody>
</table>

<p class="fine">Sources: W3C TR · schema.org · DCMI Terms · W3C DCAT 3 · W3C PROV-O · QUDT · Vrandečić & Krötzsch 2014</p>

<!--
Every row is a vocabulary written in RDF; the difference is what its terms describe. The modelling languages describe other terms (a class, a property, a list, a shape); the domain vocabularies describe things in the world (a recipe, a dataset, a unit).
So "SHACL is a vocabulary" holds: sh:targetClass and sh:minCount are RDF terms, and a shapes file is a graph like any other. What makes it special is that a SHACL engine knows what the terms mean.
"Ontology" and "vocabulary" are used loosely; ontologies usually carry more logic (see "What a knowledge graph contains").
The QUDT row is from our data: rosti-u2 is 40 g of butter (rec:IngredientUsage). The Mars Climate Orbiter story behind QUDT is told on "(Re)using vocabularies" in the modelling module.
-->
