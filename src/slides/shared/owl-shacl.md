---
minutes: 3
---

# OWL and SHACL compared

<table class="compact checks">
  <thead><tr><th></th><th>OWL</th><th>SHACL</th></tr></thead>
  <tbody>
    <tr><td>Class defined by its properties</td><td class="ok">✓</td><td class="ok">✓</td></tr>
    <tr><td>Inverse property</td><td class="ok">✓</td><td class="ok">✓</td></tr>
    <tr><td>Transitive property</td><td class="ok">✓</td><td class="ok">✓</td></tr>
    <tr><td>Infer from missing data, count</td><td class="no">✗</td><td class="ok">✓</td></tr>
    <tr><td>Consistency of the ontology</td><td class="ok">✓</td><td class="no">✗</td></tr>
    <tr><td>Check the schema file itself</td><td class="no">✗ <small>tools such as ROBOT</small></td><td class="ok">✓</td></tr>
  </tbody>
</table>

<p class="fine">Sources: W3C OWL 2 Profiles · W3C OWL 2 Conformance · ROBOT · W3C SHACL · W3C SHACL-AF · W3C SHACL 1.2 Inference Rules · W3C SPARQL 1.2 RL</p>

<!--
Many inferences that OWL is used for can also be written as SHACL rules. The terms per row:
class defined by its properties: owl:equivalentClass, or a SHACL rule with sh:condition; inverse: owl:inverseOf, or a rule with sh:inversePath;
transitive: owl:TransitiveProperty, or a rule with sh:oneOrMorePath;
missing data and counting: a SPARQL rule; consistency: an OWL DL reasoner; the schema file itself: SHACL-SHACL shapes graph, for OWL tools such as ROBOT.
OWL 2 RL, the subset of OWL for rule engines, is itself specified as rules. SHACL 1.2 Inference Rules and SPARQL 1.2 RL are W3C Working Drafts (October 2026).
Examples. Inverse: rec:usedIn as the inverse of rec:hasIngredient.
Missing data: a recipe with no meat or fish ingredient is vegetarian. OWL cannot infer this, because another ingredient may exist somewhere.
OWL also has no arithmetic: a SPARQL rule can count ingredients or add up cooking times.
OWL is still the tool for checking that an ontology is consistent and for reasoning about things the data mentions but does not name.
SHACL-SHACL (appendix C of the SHACL spec, prefix shsh:) is a shapes graph that checks shapes graphs, so any SHACL engine can check your shapes. In pySHACL: pyshacl -m (--metashacl).
It checks the values of SHACL's own properties, e.g. sh:minCount "1" (a string) or sh:datatype "xsd:string" (a literal). A misspelled property such as sh:mincount passes unnoticed.
Our three shapes files pass (tests/test_shapes.py).
OWL has no such check written in OWL. The OWL 2 Conformance spec defines when a file is an OWL 2 DL, EL, QL or RL ontology, and tools check this: robot validate-profile --profile DL --input onto.owl --output report.txt.
OWL could not express these checks itself: in an open world, a missing value is not an error.
OWL 2 RL rules have names like prp-inv1 (inverse) and prp-trp (transitive).
SPARQL 1.2 RL is a compact rule syntax: RULE { ?x :dependsOn ?y } WHERE { ?x :callsService ?y }
pySHACL implements the 2017 rules. Rules that create new blank nodes can repeat forever; the 1.2 draft lets engines stop after a maximum number of rounds.
-->
