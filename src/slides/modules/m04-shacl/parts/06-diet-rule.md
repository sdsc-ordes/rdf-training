---
class: code-small nerd
minutes: 2
---

# A rule in SHACL-SPARQL

<<< @/../data/shacl-advanced.ttl#veganSparql turtle

- A vegan claim is fine only if no ingredient is an animal product
- Looks inside products: `rec:containsIngredient*` reaches the Parmesan in pesto

<!--
Needs an engine with SHACL-SPARQL support, not the browser playground: pySHACL (advanced mode), TopBraid and the EU ITB validator support it.
More expressive than Core, and readable for anyone who knows SPARQL.
The SPARQL query follows the class hierarchy itself (a/rdfs:subClassOf*), so it needs no inference.
The SHACL Core version is in shapes.ttl (veganRule): sh:not with sh:class rec:AnimalProduct. sh:class follows rdfs:subClassOf only if the vocabulary is in the data graph, because validation does not infer. The RETE lab does not report that rule (rete 0.7.8 skips sh:not on the values of a path).
SHACL Core can look inside products too, with sh:zeroOrMorePath in the path; the course shapes leave that out to stay readable.
-->
