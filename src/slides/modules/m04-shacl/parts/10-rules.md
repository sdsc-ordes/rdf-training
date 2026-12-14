---
class: code-small nerd
minutes: 3
---

# SHACL rules

A recipe with a cheese ingredient is a cheese dish.

<div class="grid grid-cols-[2fr_3fr] gap-6">
<div class="min-w-0">

## OWL definition

```turtle
rec:CheeseDish owl:equivalentClass [
    a owl:Restriction ;
    owl:onProperty rec:hasIngredient ;
    owl:someValuesFrom rec:Cheese
] .
```

Both versions classify 2 of our 11 recipes as cheese dishes: the fondue and the Caesar salad.

</div>
<div class="min-w-0">

## SHACL rule

<<< @/../data/shacl-advanced.ttl#cheeseDishRule turtle

</div>
</div>

<p class="fine">Sources: W3C OWL 2 Overview · W3C SHACL-AF · pySHACL</p>

<!--
The rule runs for each focus node of the shape (every schema:Recipe) and adds the triple when the condition conforms.
The condition is an ordinary shape, written with the same constraints as validation.
sh:class rec:Cheese follows rdfs:subClassOf in the data graph, so Gruyère (a rec:HardCheese) counts.
Run it in Python: pyshacl.shacl_rules(data, shacl_graph=rules, advanced=True).
Tested: tests/test_shapes.py compares the rule's output with a SPARQL query. The OWL version was checked with owlrl.
The SHACL 1.2 Inference Rules draft keeps sh:TripleRule but changes the syntax of node expressions.
-->
