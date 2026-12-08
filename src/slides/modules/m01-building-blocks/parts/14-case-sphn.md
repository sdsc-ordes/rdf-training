---
minutes: 2
---

# Health research: the Swiss Personalized Health Network

<div class="dsci case">
<div>

```mermaid {scale: 0.6}
graph LR
  H["5 university<br/>hospitals"] --> M["SPHN RDF<br/>schema"]
  T["SNOMED CT, LOINC,<br/>ATC and 3 more,<br/>as RDF"] -.-> M
  M --> Q{"SHACL<br/>checks"}
  Q --> B[("BioMedIT<br/>project space")]
  B --> P["Research<br/>projects"]
```

</div>
<div class="dsci-text">
  <h3>Problem</h3>
  <p>Each hospital stores data in its own systems, with local codes in different national languages. Research projects need data from several hospitals.</p>
  <h3>Why RDF</h3>
  <p>Codes become IRIs from standard terminologies, so "the meaning of the data is linked to the data itself". Projects extend the shared schema for their questions. A query for the SNOMED CT class "pulse vegetable" also finds peanut allergies.</p>
  <h3>Scale</h3>
  <p>Schema 2022.2: 91 classes and 133 properties. One project at the University Hospital Zurich: 5,171 patients, more than 2.4 billion triples.</p>
</div>
</div>

<p class="fine">Sources: Touré et al. 2023</p>

<!--
The steps at each hospital: extract the project's data, pseudonymise it, map local codes to the schema (by hand, with mapping tables or R2RML),
generate RDF, check it with SHACL rules generated from the schema, and send it encrypted to the project's space on BioMedIT.
The six terminologies: SNOMED CT, LOINC (lab tests), ATC (drugs), ICD-10-GM (diagnoses), CHOP (procedures), UCUM (units).
Peanut, bean and lentil share the parent "pulse vegetable" (snomed:227313005); the paper runs this query with RDFS inference. Compare the allergens in our recipe graph.
Limits the authors name: mapping is manual and "time and resource consuming"; hospitals and researchers both need Semantic Web training;
imaging and raw genomic data stay outside RDF; patient data is not open, for legal and ethical reasons.
-->
