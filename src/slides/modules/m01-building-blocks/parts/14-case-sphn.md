---
minutes: 2
---

# Health research: the Swiss Personalized Health Network

<div class="case-shot">
<div class="case-pair">
  <img src="/img/sphn-allergy-query.png" alt="SPHN schema excerpt: an AllergyEpisode has a Substance and a SubjectPseudoIdentifier; the Substance has a code, here snomed:227313005." />
<div>

```mermaid {scale: 0.75}
graph BT
  A[peanut] --> P["snomed:227313005<br/>pulse vegetable"]
  B[bean] --> P
  L[lentil] --> P
```

</div>
</div>
  <div class="sdsc-kpis">
    <div class="sdsc-kpi"><b>5</b><span>university hospitals, each with its own codes</span></div>
    <div class="sdsc-kpi"><b>6</b><span>standard terminologies as RDF: SNOMED CT, LOINC, ATC…</span></div>
    <div class="sdsc-kpi"><b>2.4 billion</b><span>triples in one project at the University Hospital Zurich</span></div>
  </div>
</div>

<p class="fine">Sources: Touré et al. 2023</p>
<p class="fine">Image: Touré et al. 2023, Fig. 3b, CC BY 4.0, cropped</p>

<!--
Problem: each hospital stores data in its own systems, with local codes in different national languages; research projects need data from several hospitals.
The picture: an allergy episode points to a substance, and the substance's code is a SNOMED CT IRI. snomed:227313005 is "pulse vegetable";
peanut, bean and lentil sit under it in SNOMED CT. The paper's query asks for patients allergic to any pulse vegetable and, with RDFS inference, finds the peanut allergies too.
Why RDF: the codes are IRIs from standard terminologies, so "the meaning of the data is linked to the data itself"; projects extend the shared schema for their own questions.
Compare the allergens in our recipe graph.
The six terminologies: SNOMED CT, LOINC (lab tests), ATC (drugs), ICD-10-GM (diagnoses), CHOP (procedures), UCUM (units).
Schema 2022.2: 91 classes and 133 properties. The Zurich project: 5,171 patients, more than 600 million concept instances.
Steps at each hospital: extract, pseudonymise, map local codes (by hand), generate RDF, check with SHACL, send encrypted to the project's space on BioMedIT.
Limits the authors name: mapping is manual and "time and resource consuming"; hospitals and researchers need Semantic Web training;
imaging and raw genomic data stay outside RDF; patient data is not open, for legal and ethical reasons.
-->
