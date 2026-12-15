---
minutes: 3
class: no-prefixes
---

# LINDAS, live

<p class="lab-link"><a href="https://lindas.admin.ch/sparql/#query=PREFIX%20schema%3A%20%3Chttp%3A%2F%2Fschema.org%2F%3E%0APREFIX%20xsd%3A%20%3Chttp%3A%2F%2Fwww.w3.org%2F2001%2FXMLSchema%23%3E%0APREFIX%20canton%3A%20%3Chttps%3A%2F%2Fld.admin.ch%2Fcanton%2F%3E%0APREFIX%20price%3A%20%3Chttps%3A%2F%2Fenergy.ld.admin.ch%2Felcom%2Felectricityprice%2Fdimension%2F%3E%0APREFIX%20category%3A%20%3Chttps%3A%2F%2Fenergy.ld.admin.ch%2Felcom%2Felectricityprice%2Fcategory%2F%3E%0APREFIX%20product%3A%20%3Chttps%3A%2F%2Fenergy.ld.admin.ch%2Felcom%2Felectricityprice%2Fproduct%2F%3E%0A%0ASELECT%20%3Ftown%20%3Fprice%20WHERE%20%7B%0A%20%20%3Fmunicipality%20schema%3AcontainedInPlace%20canton%3A22%20%3B%20%20%20%20%23%20in%20Vaud%0A%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20schema%3Aname%20%3Ftown%20.%0A%20%20%3Foffer%20price%3Amunicipality%20%3Fmunicipality%20%3B%20%20%20%20%23%20the%20same%20IRI%0A%20%20%20%20%20%20%20%20%20price%3Aperiod%20%222026%22%5E%5Exsd%3AgYear%20%3B%0A%20%20%20%20%20%20%20%20%20price%3Acategory%20category%3AH4%20%3B%20%20%20%20%23%204%2C500%20kWh%20a%20year%0A%20%20%20%20%20%20%20%20%20price%3Aproduct%20product%3Astandard%20%3B%0A%20%20%20%20%20%20%20%20%20price%3Atotal%20%3Fprice%20.%20%20%20%20%23%20Rp.%20per%20kWh%0A%7D%0AORDER%20BY%20DESC%28%3Fprice%29%0A&amp;endpoint=https%3A%2F%2Flindas.admin.ch%2Fquery&amp;requestMethod=POST&amp;outputFormat=table" target="_blank">Run on lindas.admin.ch ↗</a></p>

<div class="live-demo">
<div>

<!-- check: skip (the link adds the prefixes) -->
```sparql
SELECT ?town ?price WHERE {
  ?municipality schema:containedInPlace canton:22 ;    # in Vaud
                schema:name ?town .
  ?offer price:municipality ?municipality ;    # the same IRI
         price:period "2026"^^xsd:gYear ;
         price:category category:H4 ;    # 4,500 kWh a year
         price:product product:standard ;
         price:total ?price .    # Rp. per kWh
}
ORDER BY DESC(?price)
```

</div>
<div>

1. Open the link, press **▶**
2. Who in Vaud pays the most? <span v-click>→ **Belmont-sur-Lausanne**, 36.0 Rp.; Paudex pays 23.5</span>
3. Change `canton:22` to `canton:25` (Geneva)
4. Orbe is listed twice. Why? <span v-click>→ **Two companies** supply electricity there, each at its own price</span>

</div>
</div>

<p class="fine">Sources: LINDAS SPARQL 2026</p>

<!--
The link opens the LINDAS editor with the query and its prefixes filled in.
Two federal offices in one query: the list of municipalities and their cantons comes from the Federal Statistical Office, the prices from ElCom. Both use the same IRI for a municipality.
canton:22 is the canton's official number; canton:1 is Zürich. The prices for 2027 are in there too: change the year.
Category H4 is a five-room flat using 4,500 kWh a year, with the standard product. Prices are without VAT.
On 15 December 2026 it returned 308 rows for 300 municipalities in under half a second.
Step 4: in Orbe, VOé distribution charges 35.28 and Romande Energie 30.05. Eight municipalities are listed twice. To show the companies: price:operator/schema:name ?operator.
LINDAS writes schema.org with http://, our course data with https://. For a triplestore these are different IRIs.
-->
