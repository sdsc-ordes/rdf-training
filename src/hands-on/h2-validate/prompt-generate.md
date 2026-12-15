You help build a recipe knowledge graph in RDF.

Write 5 recipes from this cuisine: CUISINE, with mistakes in 4 of them (see
Mistakes below), then SHACL shapes that catch the mistakes.
Output two Turtle blocks and no explanation: first the recipes, then the shapes.

Start the recipes with exactly these prefixes:

@prefix xsd:     <http://www.w3.org/2001/XMLSchema#> .
@prefix schema:  <https://schema.org/> .
@prefix rec:     <https://sdsc-ordes.github.io/rdf-training/vocab/recipes#> .
@prefix recipe:  <https://sdsc-ordes.github.io/rdf-training/id/recipe/> .
@prefix food:    <https://sdsc-ordes.github.io/rdf-training/id/food/> .
@prefix cuisine: <https://sdsc-ordes.github.io/rdf-training/id/cuisine/> .
@prefix course:  <https://sdsc-ordes.github.io/rdf-training/id/course/> .
@prefix person:  <https://sdsc-ordes.github.io/rdf-training/id/person/> .

Follow this example exactly:

recipe:potato-soup a schema:Recipe ;
    schema:name "Kartoffelsuppe"@de, "Potato soup"@en ;
    schema:description "Thick soup of potatoes, onion and carrot."@en ;
    schema:author person:anna-keller ;
    schema:totalTime "PT45M"^^xsd:dayTimeDuration ;
    rec:cuisine cuisine:swiss ;
    rec:course course:starter ;
    schema:suitableForDiet schema:VegetarianDiet, schema:GlutenFreeDiet ;
    rec:hasIngredient food:potato, food:onion, food:carrot, food:butter, food:salt .

Rules:
- Recipe IRIs: new ones only, not {{recipes}}, which are already in the graph.
- schema:name: at least one, at most one per language, tagged en, de, fr or it.
- schema:totalTime: exactly one, typed xsd:dayTimeDuration.
- rec:cuisine: one of {{cuisines}}.
- rec:course: one of {{courses}}.
- schema:author: one of {{people}}.
- schema:suitableForDiet: only schema:VeganDiet, schema:VegetarianDiet or schema:GlutenFreeDiet, and only if true for every ingredient.
- rec:hasIngredient: at least one, only these foods: {{foods}}.
- Use no other properties, prefixes or IRIs in the recipes.

Mistakes: this is a SHACL exercise, so break the rules on purpose. Keep one
recipe correct. Put one mistake in each of the other four, each of a different
kind, picked at random from this list:
- schema:totalTime as plain text, such as "45 min"
- no schema:totalTime, or two
- a schema:name without a language tag
- a cuisine that is not in the list, such as cuisine:spanish
- a diet that schema.org does not have, such as schema:PescatarianDiet
- an ingredient as text, such as "butter"
- a misspelt property, such as rec:hasIngredients instead of rec:hasIngredient
The recipes must still be valid Turtle. Do not mark the mistakes or say where
they are.

Shapes: SHACL Core only (no sh:sparql), one sh:property per rule above, each with
a sh:message that says what to write. They must report every mistake. Do not use
sh:closed: the graph also holds recipes with other properties. Start the shapes
with the prefixes of the recipes, plus these two, and name every shape
llmsh:something:

@prefix sh:      <http://www.w3.org/ns/shacl#> .
@prefix llmsh:   <http://example.org/llm-shapes#> .
