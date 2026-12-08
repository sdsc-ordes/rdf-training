---
minutes: 3
---

# Getting data in

<div class="ingest">
  <div class="src">CSV, JSON, XML, databases</div><i>→</i>
  <div class="how"><b>RML · YARRRML</b><span class="ok">mappings reviewed and rerun</span><span class="no">one more language</span></div><i>→</i>
  <div class="src">SQL database</div><i>→</i>
  <div class="how"><b>Ontop</b><span class="ok">virtual graph, always fresh</span><span class="no">SQL sources only</span></div><i>→</i>
  <div class="src">JSON you already publish</div><i>→</i>
  <div class="how"><b>JSON-LD context</b><span class="ok">developers keep plain JSON</span><span class="no">What happens to your unmapped keys?</span></div><i>→</i>
  <div class="src">PDFs, prose</div><i>→</i>
  <div class="how"><b>LLM extraction + SHACL</b><span class="ok">reaches facts in text</span><span class="no">invents facts; costs per document</span></div><i>→</i>
  <div class="kg">Knowledge graph</div>
</div>

<p class="fine">Sources: W3C KGC RML · Heyvaert et al. 2018 · Calvanese et al. 2017 · W3C JSON-LD 1.1 · Pan et al. 2024</p>

<!--
RML and YARRRML: declarative mappings from CSV, JSON, XML and databases to triples. Mapping files can be reviewed, versioned and rerun; messy sources still need cleaning first.
Ontop: a virtual graph; SPARQL is rewritten to SQL and nothing is copied, so there is no second copy to keep in sync. It is only as fast as the SQL it generates.
JSON-LD: add a context to JSON you already publish.
LLM extraction: for free text, always followed by validation. It reaches facts locked in PDFs and prose, but invents and mislinks facts.
RML is specified by the W3C Knowledge Graph Construction Community Group; YARRRML is a friendlier YAML syntax for it.
R2RML (W3C, 2012) is the relational-database-only predecessor.
JSON-LD: during expansion, keys that the context doesn't map to an IRI are dropped without an error. Check with the JSON-LD Playground.
-->

---
class: code-small nerd
minutes: 2
---

# A mapping in YARRRML

```yaml
prefixes:
  rec: https://sdsc-ordes.github.io/rdf-training/vocab/recipes#
  food: https://sdsc-ordes.github.io/rdf-training/id/food/
  allergen: https://sdsc-ordes.github.io/rdf-training/id/allergen/
mappings:
  products:
    sources:
      - [supplier.csv~csv]
    s: food:$(id)
    po:
      - [rec:hasAllergen, allergen:$(allergen)~iri]
```

<div class="grid grid-cols-2 gap-6">
<div>

`supplier.csv`

```text
id,allergen
soy-sauce,soybeans
soy-sauce,gluten
```

</div>
<div>

Result

```turtle
food:soy-sauce rec:hasAllergen
    allergen:soybeans, allergen:gluten .
```

</div>
</div>

<!--
Each row becomes a triple; $(column) inserts a value; ~iri makes the object an IRI rather than text.
Run it with the RMLMapper or Morph-KGC, or try it in the Matey browser editor.
-->
