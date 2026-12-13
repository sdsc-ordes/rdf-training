---
class: no-prefixes
minutes: 2
---

# The same triples in JSON-LD

<div class="jsonld-grid">
<div>

<p class="lbl">Turtle</p>

```turtle
recipe:apple-tart a schema:Recipe ;
    schema:name "Apfelwähe"@de, "Apple tart"@en ;
    rec:hasIngredient food:fuji-apple, food:butter .
```

- `@context` maps each JSON key to an IRI
- Recipe pages give search engines schema.org in this format
- An LLM can be held to this shape with a JSON Schema (structured output)

</div>
<div>

<p class="lbl">JSON-LD</p>

```json
{
  "@context": {
    "@vocab": "https://schema.org/",
    "rec": "https://sdsc-ordes.github.io/rdf-training/vocab/recipes#",
    "food": "https://sdsc-ordes.github.io/rdf-training/id/food/",
    "hasIngredient": { "@id": "rec:hasIngredient", "@type": "@id" }
  },
  "@id": "https://sdsc-ordes.github.io/rdf-training/id/recipe/apple-tart",
  "@type": "Recipe",
  "name": [ { "@value": "Apfelwähe", "@language": "de" },
            { "@value": "Apple tart", "@language": "en" } ],
  "hasIngredient": [ "food:fuji-apple", "food:butter" ]
}
```

</div>
</div>

<p class="fine">Sources: W3C JSON-LD 1.1 · JSON Schema</p>

<!--
The same five triples as on "Turtle in 30 seconds"; both parse to the same graph (checked with rdflib).
@vocab makes every plain key a schema.org term: name is schema:name, Recipe is schema:Recipe. food: works as a prefix because its IRI ends in /.
"@type": "@id" says the values of hasIngredient are IRIs, not strings.
Other formats for the same triples: N-Triples (the popup on the Turtle slide), RDF/XML (the oldest, 1999), TriG and N-Quads for named graphs.
JSON-LD is how schema.org reaches search engines: the recipe-page example at the end of this section.
Structured output: a JSON Schema constrains what the LLM may output, and a fixed @context turns that JSON into triples. In production this avoids the syntax and prefix errors of asking for Turtle directly.
LinkML generates both the JSON Schema and the context; OntoGPT (SPIRES, Caufield et al. 2024) extracts facts from text this way. More in LLMs build graphs.
-->
