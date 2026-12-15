---
minutes: 2
---

# Government: Swiss open data on LINDAS

<div class="case-shot">
<div class="case-diagram">

```mermaid {scale: 0.8}
graph LR
  C["<b>70,604</b> organizations<br/>commercial register"] --> V["<b>Vaud</b><br/>ld.admin.ch/<br/>canton/22"]
  S["<b>2,765</b> stops<br/>public transport"] --> V
  E["<b>23.5–36.0 Rp./kWh</b><br/>electricity price 2026"] --> V
  B["<b>avian flu</b><br/>weekly map"] --> V
```

</div>
  <div class="case-why">
    <h3>Context</h3>
    <p>Federal offices publish open data on their own subjects: companies, transport, energy, animal health.</p>
    <h3>Where RDF comes in</h3>
    <p>Their datasets use the same IRIs for cantons and municipalities, so one query can combine them. The federal website for comparing electricity prices gets its data from LINDAS.</p>
  </div>
</div>

<p class="fine">Sources: LINDAS · LINDAS SPARQL 2026 · ElCom website repository</p>

<!--
LINDAS is the Linked Data Service of the Swiss federal administration, run by the Swiss Federal Archives. Offices publish their open data there as RDF.
All numbers were read from lindas.admin.ch/sparql on 15 December 2026.
Stops and the avian flu map point to the canton's IRI; organizations and prices point to a municipality, and the municipality to its canton.
Organizations: entries of the commercial register (Zefix, Federal Office of Justice) in Vaud's municipalities.
Stops: the national register of public transport stops (DiDok).
Electricity price: ElCom, the lowest and highest municipality, for a household using 4,500 kWh a year (category H4, standard product), without VAT. Lausanne pays 30.50. The next slide runs this query.
Avian flu: Federal Food Safety and Veterinary Office. The same office's bluetongue map uses the canton's IRI too.
ElCom's price comparison site is open source; its README says it gets operators, prices and municipalities from LINDAS.
visualize.admin.ch draws charts from the statistical data on LINDAS.
-->
