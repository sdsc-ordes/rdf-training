---
minutes: 3
class: no-prefixes
---

# UniProt, live

<p class="lab-link"><a href="https://sparql.uniprot.org/sparql/?lastQuery=PREFIX%20up%3A%20%3Chttp%3A%2F%2Fpurl.uniprot.org%2Fcore%2F%3E%0APREFIX%20taxon%3A%20%3Chttp%3A%2F%2Fpurl.uniprot.org%2Ftaxonomy%2F%3E%0APREFIX%20rh%3A%20%3Chttp%3A%2F%2Frdf.rhea-db.org%2F%3E%0A%0ASELECT%20%3Fprotein%20%3Fname%20WHERE%20%7B%0A%20%20%3Fprotein%20up%3Areviewed%20true%20%3B%20%20%20%20%23%20checked%20by%20a%20curator%0A%20%20%20%20%20%20%20%20%20%20%20up%3Aorganism%20taxon%3A9606%20%3B%20%20%20%20%23%20human%0A%20%20%20%20%20%20%20%20%20%20%20up%3ArecommendedName%2Fup%3AfullName%20%3Fname%20%3B%0A%20%20%20%20%20%20%20%20%20%20%20up%3Aannotation%2Fup%3AcatalyticActivity%2Fup%3AcatalyzedReaction%0A%20%20%20%20%20%20%20%20%20%20%20%20%20rh%3A10076%20.%20%20%20%20%23%20splits%20lactose%0A%7D%0A" target="_blank">Run on sparql.uniprot.org ↗</a></p>

<div class="live-demo">
<div>

<!-- check: skip (the link adds the prefixes) -->
```sparql
SELECT ?protein ?name WHERE {
  ?protein up:reviewed true ;    # checked by a curator
           up:organism taxon:9606 ;    # human
           up:recommendedName/up:fullName ?name ;
           up:annotation/up:catalyticActivity/up:catalyzedReaction
             rh:10076 .    # splits lactose
}
```

</div>
<div>

1. Open the link, press **Submit Query**
2. Which human protein splits lactose? <span v-click>→ **Lactase**</span>
3. Change `rh:10076` to `rh:25290` (alcohol)
4. Where does `rh:10076` come from? <span v-click>→ From **Rhea**: UniProt uses its IRI for the reaction</span>

</div>
</div>

<p class="fine">Sources: UniProt SPARQL 2026 · Rhea SPARQL 2026</p>

<!--
The link opens UniProt's editor with the query and its prefixes filled in. The results replace the editor: go back to change the query.
In the data: rh:10076 is the Rhea reaction lactose + H2O = beta-D-galactose + D-glucose; taxon:9606 is UniProt's IRI for humans; up:reviewed true keeps the entries checked by a curator (Swiss-Prot).
On 15 December 2026 it returned one row in about a second: P09848, Lactase/phlorizin hydrolase. Click the IRI to open the entry.
Step 3: rh:25290 is ethanol + NAD+ = acetaldehyde + NADH + H+. Three rows: alcohol dehydrogenase 1A, 1B and 1C.
The query runs on UniProt alone. The previous slide's question also needs Bgee, for where in the body the gene is active; that takes SERVICE calls.
-->
