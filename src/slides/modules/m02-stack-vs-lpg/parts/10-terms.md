---
minutes: 3
---

# What a knowledge graph contains

<div class="kg-parts">
<div class="kg-says">
  <div class="kg-say"><span class="tbox tbox-2">Instance data</span><p>Rösti is a recipe.<br>Rösti has the ingredient Gruyère.<br>Gruyère is a hard cheese.</p></div>
  <div class="kg-say"><span class="tbox tbox-4">Vocabulary</span><p>There is a property called “has ingredient”.</p></div>
  <div class="kg-say"><span class="tbox tbox-4">Taxonomy</span><p>Every hard cheese is a cheese.</p></div>
  <div class="kg-say"><span class="tbox tbox-3">Ontology</span><p>“Has ingredient” links a recipe to a food.</p></div>
  <div class="kg-say"><span class="tbox tbox-3">Shapes</span><p>Every recipe must have a name.</p></div>
</div>
<div class="kg-boxes">
  <div class="tbox tbox-1">
    <b>Knowledge graph</b>
    <div class="tbox tbox-2"><b>Instance data</b><small>the facts about recipes and foods</small></div>
    <div class="tbox tbox-2"><b>Schema</b>
      <div class="tbox tbox-3"><b>Ontology</b><small>the terms and how they relate: a model of the domain</small>
        <div class="tbox tbox-4"><b>Vocabulary</b><small>names the terms and gives them labels</small></div>
        <div class="tbox tbox-4"><b>Taxonomy</b><small>puts the classes in a hierarchy</small></div>
      </div>
      <div class="tbox tbox-3"><b>Shapes</b><small>what valid data looks like (SHACL)</small></div>
    </div>
  </div>
</div>
</div>

<p class="fine">Sources: Hogan et al. 2021 · W3C RDF Schema 1.1 · W3C SHACL</p>

<!--
Each line on the left is one part of the graph, in words; the boxes on the right name the parts. The ontology line is a rule about a term (domain and range); the ontology is the vocabulary, the taxonomy and these rules together.
In Turtle, for questions:
instance data: recipe:rosti a schema:Recipe ; rec:hasIngredient food:gruyere . food:gruyere a rec:HardCheese .
vocabulary: rec:hasIngredient a rdf:Property ; rdfs:label "has ingredient"@en .
taxonomy: rec:HardCheese rdfs:subClassOf rec:Cheese .
ontology rule: rec:hasIngredient rdfs:domain schema:Recipe ; rdfs:range rec:Food .
shapes: recsh:RecipeShape a sh:NodeShape ; sh:targetClass schema:Recipe ; sh:property [ sh:path schema:name ; sh:minCount 1 ] .
Vocabulary and ontology: the vocabulary names the terms (rec:hasIngredient, rec:Food) and labels them. The ontology also says how they relate:
rec:HardCheese is a kind of rec:Cheese, rec:hasIngredient links a recipe to a food. It models the domain the data describes.
People use the words loosely: schema.org calls itself a vocabulary, although it has a class hierarchy and domains and ranges.
The taxonomy is the rdfs:subClassOf hierarchy. Fixed lists such as cuisines and allergens (SKOS, module 3) are also part of the schema.
Meronomy (part-of, "Taxonomy and meronomy", full day only) is not in the schema: "pesto contains basil" is instance data. Only the property rec:containsIngredient is defined in the ontology.
Shapes come in section 05. Because the schema is triples, one SPARQL query can ask about data and schema at once, e.g. ?food a/rdfs:subClassOf* rec:AnimalProduct.
-->
