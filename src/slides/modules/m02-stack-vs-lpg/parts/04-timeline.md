---
minutes: 3
class: nerd
---

# A short history of the stack

<table class="compact">
  <thead><tr><th>Standard</th><th>What it is</th><th>First W3C Recommendation</th><th>Since then</th></tr></thead>
  <tbody>
    <tr><td><b>RDF</b></td><td>data model</td><td>1999</td><td>1.1 (2014) · 1.2 Candidate Recommendation (2026)</td></tr>
    <tr><td><b>RDFS</b></td><td>vocabulary <code>rdfs:</code></td><td>2004</td><td>1.1 (2014)</td></tr>
    <tr><td><b>OWL</b></td><td>vocabulary <code>owl:</code></td><td>2004</td><td>OWL 2 (2009, second edition 2012)</td></tr>
    <tr><td><b>SPARQL</b></td><td>query language</td><td>2008</td><td>1.1 (2013) · 1.2 Working Draft</td></tr>
    <tr><td><b>SKOS</b></td><td>vocabulary <code>skos:</code></td><td>2009</td><td></td></tr>
    <tr><td><b>JSON-LD</b></td><td>file format</td><td>2014</td><td>1.1 (2020)</td></tr>
    <tr><td><b>SHACL</b></td><td>vocabulary <code>sh:</code></td><td>2017</td><td>1.2 Working Drafts (2026)</td></tr>
  </tbody>
</table>

<p class="fine">Sources: W3C TR</p>

<!--
Re-check the 1.2 status before each delivery: https://www.w3.org/TR/
OWL is the Web Ontology Language (not "Ontology Web Language").
RDFS, OWL, SKOS and SHACL are each a vocabulary written in RDF: terms such as rdfs:subClassOf, owl:inverseOf, skos:broader and sh:minCount, whose meaning the standard defines. Tools (reasoners, SHACL engines) act on that meaning.
RDF itself also has a small vocabulary (rdf:type, rdf:Property), but it is first the data model. SPARQL is a query language and JSON-LD a file format; neither is a vocabulary.
-->
