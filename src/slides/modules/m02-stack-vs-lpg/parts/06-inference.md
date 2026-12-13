---
layout: two-cols-header
class: code-small nerd
minutes: 3
---

# Inference with RDFS and OWL

::left::

## RDFS: subclasses

```turtle
rec:HardCheese rdfs:subClassOf rec:Cheese .
rec:Cheese rdfs:subClassOf rec:DairyProduct .
rec:DairyProduct rdfs:subClassOf rec:AnimalProduct .
food:gruyere a rec:HardCheese .

# Inferred: food:gruyere a rec:Cheese ,
#     rec:DairyProduct , rec:AnimalProduct .
```

::right::

## OWL: inverse properties

```turtle
rec:usedIn owl:inverseOf rec:hasIngredient .
recipe:caesar-salad
    rec:hasIngredient food:worcestershire-sauce .

# Inferred: food:worcestershire-sauce
#     rec:usedIn recipe:caesar-salad .
```

::bottom::

- RDFS also infers from subproperties, domain and range
- OWL also has transitive properties, equivalence, disjointness and cardinality
- A reasoner adds facts and rejects no data; SHACL checks data, and SHACL rules can infer many of the same facts (module 4)

<p class="fine">Sources: W3C RDF 1.1 Semantics · W3C OWL 2 Overview</p>

<!--
The inverse lets a query start from either side: "which recipes use Worcestershire sauce?" follows rec:usedIn from the sauce.
Checked with the owlrl reasoner (OWL 2 RL rule prp-inv2).
You can also follow the hierarchy at query time with a property path (a/rdfs:subClassOf*), or an edge backwards with ^rec:hasIngredient,
which is what our hands-on queries do: no reasoner needed.
-->
