---
minutes: 2
---

# Life sciences: one query over UniProt, Rhea and Bgee

<div class="case-shot">
<div class="case-diagram">

```mermaid {scale: 0.8}
graph TB
  P["<b>UniProt</b> · proteins<br/>lactase"]
  P -->|catalyses| R["<b>Rhea</b> · reactions<br/>lactose + water →<br/>galactose + glucose"]
  P -->|gene active in| O["<b>Bgee</b> · gene expression<br/>small intestine"]
```

</div>
  <div class="case-why">
    <h3>Context</h3>
    <p>Which human protein digests lactose, and where in the body is its gene active? The answer is spread over three databases.</p>
    <h3>Where RDF comes in</h3>
    <p>UniProt uses Rhea's IRIs for reactions, and Bgee uses UniProt's IRIs for proteins. One SPARQL query follows those links and answers in about 2 seconds.</p>
  </div>
</div>

<p class="fine">Sources: SIB RDF Group 2024 · UniProt SPARQL 2026 · Rhea SPARQL 2026 · Bgee SPARQL 2026</p>

<!--
SIB, the Swiss Institute of Bioinformatics, describes 11 of its databases that publish RDF (2024 paper): proteins, reactions, gene expression, orthologs, metabolites and more. All the SPARQL endpoints are open, without registration.
We ran the query on 15 December 2026 at www.bgee.org/sparql, with SERVICE calls to UniProt and Rhea: 1.8 seconds.
The answer: Lactase/phlorizin hydrolase (uniprotkb:P09848), reaction rh:10076 (lactose + H2O = beta-D-galactose + D-glucose), gene LCT, highest expression score in the duodenum, the first part of the small intestine (97.6).
The links: UniProt's up:catalyzedReaction points to a Rhea IRI; Bgee's lscr:xrefUniprot points to a UniProt IRI.
SERVICE is the federation keyword from the SPARQL section (country codes from Wikidata).
SIB also has an assistant that writes such queries: Emonet et al. 2024, LLM-based SPARQL generation over federated KGs.
-->
