---
minutes: 2
---

# BenevolentAI: a COVID-19 drug candidate

<div class="case-shot">
<div class="steps">
  <div class="step"><b>378</b><span>AAK1 inhibitors found by graph queries</span></div>
  <div class="step-arrow">→</div>
  <div class="step"><b>47</b><span>of them approved drugs</span></div>
  <div class="step-arrow">→</div>
  <div class="step"><b>1</b><span>baricitinib, chosen by experts</span></div>
</div>
  <div class="case-why">
    <h3>Context</h3>
    <p>January 2020: find an approved drug that might work against the new coronavirus.</p>
    <h3>Where the graph comes in</h3>
    <p>The graph links drugs, proteins and diseases from dozens of databases and about 30 million papers. Queries for drugs that block AAK1, a protein involved in virus entry, gave the shortlist. Whether the graph uses RDF is not published.</p>
  </div>
</div>

<p class="fine">Sources: Richardson et al. 2020 · Smith et al. 2021 · WHO 2022 · Lilly 2022 · RECOVERY 2022</p>

<!--
Numbers: 378 AAK1 inhibitors, 47 of them approved drugs, one chosen. RECOVERY trial: 13% fewer deaths among 8,156 patients.
Problem, January 2020: find an approved drug that might work against the new coronavirus.
The graph: dozens of biomedical databases (ChEMBL, Gene Ontology, Reactome and others) plus relations text-mined from about 30 million papers.
AAK1 is a protein involved in virus entry. Experts ruled out the cancer drugs among the 47 and chose baricitinib, which also reduces inflammation.
FDA emergency use came in 2020, the WHO recommendation and full FDA approval in 2022.
The graph produced the shortlist (within about 48 hours, according to the company); experts chose, trials decided.
The measured benefit shrank as trials grew: 38% fewer deaths in COV-BARRIER (2021), 13% in RECOVERY (2022).
The papers are by BenevolentAI staff. How the graph is stored has not been published.
-->
---
minutes: 2
---

# Genomics England: rare-disease diagnosis

<div class="case-shot">
<div class="case-diagram">

```mermaid {scale: 0.8}
graph LR
  V["genome<br/>millions of variants"] --> X["Exomiser"]
  H["symptoms<br/>as HPO terms"] --> X
  X --> R["ranked<br/>candidate genes"]
```

</div>
  <div class="case-why">
    <h3>Context</h3>
    <p>Find the one variant behind a patient's rare disease among the millions in their genome.</p>
    <h3>Where RDF comes in</h3>
    <p>Clinicians record symptoms as terms of the Human Phenotype Ontology, an OWL ontology. Through its class hierarchy, Exomiser counts related symptoms as partial matches when it ranks genes.</p>
  </div>
</div>

<p class="fine">Sources: Gargano et al. 2024 · Smedley et al. 2021 · Jacobsen et al. 2022 · Genomics England 2024</p>

<!--
Numbers: HPO links symptoms to more than 8,100 rare diseases. Pilot: a diagnosis for 25% of 2,183 patients. Exomiser ranked the right gene first in 82.6% of 4,877 solved cases.
Problem: find the one variant that causes a patient's rare disease among millions of variants in their genome.
The Human Phenotype Ontology (HPO) arranges symptoms in a hierarchy. Clinicians record symptoms as HPO terms; Exomiser compares them with diseases
and animal models, counting related symptoms through the hierarchy, and ranks candidate genes.
In the 100,000 Genomes pilot, a quarter of the diagnoses changed clinical decisions.
The 25% diagnostic yield comes from the whole pipeline (gene panels, Exomiser, clinical scientists), not Exomiser alone.
The 82.6% is a retrospective test on cases that were already solved.
Every rare-disease case in Genomics England's pipeline now runs through Exomiser.
-->
---
minutes: 2
---

# DeepRare: an LLM agent for rare diseases

<div class="case-shot">
<div>
<div class="bars">
  <p class="bars-head">Right diagnosis ranked first, 163 cases</p>
  <div class="bar hl"><span>DeepRare</span><span class="track"><i style="width: 64.4%"></i><b>64.4%</b></span></div>
  <div class="bar"><span>5 physicians</span><span class="track"><i style="width: 54.6%"></i><b>54.6%</b></span></div>
  <p class="bars-head">With genetic data, 168 cases</p>
  <div class="bar hl"><span>DeepRare</span><span class="track"><i style="width: 69.1%"></i><b>69.1%</b></span></div>
  <div class="bar"><span>Exomiser alone</span><span class="track"><i style="width: 55.9%"></i><b>55.9%</b></span></div>
</div>
<p class="case-note">Retrospective study; not yet tested in clinical practice</p>
</div>
  <div class="case-why">
    <h3>Context</h3>
    <p>An LLM agent suggests rare-disease diagnoses from clinical notes and genetic data.</p>
    <h3>Where RDF comes in</h3>
    <p>It turns notes into HPO terms, maps diseases to Orphanet and OMIM identifiers and runs Exomiser. The shared identifiers make each piece of cited evidence checkable.</p>
  </div>
</div>

<p class="fine">Sources: Zhao et al. 2026</p>

<!--
What it is: an LLM system with more than 40 tools. It extracts HPO terms from clinical notes, maps diseases to Orphanet and OMIM identifiers, and runs Exomiser.
Each diagnosis cites its evidence. Experts agreed in 95.4% of reviews, but also found invented reference links.
A retrospective study (Nature, 2026); the system has not been tested in clinical practice.
The physicians could use search engines but no AI tools.
The standard identifiers (HPO, Orphanet, OMIM) are what make its evidence checkable: compare with the graph RAG module (08).
A graph RAG example from the same field: KG-RAG over the SPOKE biomedical graph (Soman et al., Bioinformatics 2024)
raised Llama-2-13B's accuracy on multiple-choice questions from 0.31 to 0.53.
-->