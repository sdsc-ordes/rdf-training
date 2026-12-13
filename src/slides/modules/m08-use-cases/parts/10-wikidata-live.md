---
minutes: 5
class: no-prefixes
---

# Wikidata, live

<p class="lab-link"><a href="https://query.wikidata.org/#%23defaultView%3AImageGrid%0ASELECT%20DISTINCT%20%3Fcheese%20%3FcheeseLabel%20%3Fimage%20WHERE%20%7B%0A%20%20%3Fcheese%20%28wdt%3AP31%7Cwdt%3AP279%29%2Fwdt%3AP279%2A%20wd%3AQ10943%20%3B%20%20%23%20a%20kind%20of%20cheese%0A%20%20%20%20%20%20%20%20%20%20wdt%3AP495%20wd%3AQ39%20.%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%23%20from%20Switzerland%0A%20%20OPTIONAL%20%7B%20%3Fcheese%20wdt%3AP18%20%3Fimage%20.%20%7D%0A%20%20SERVICE%20wikibase%3Alabel%20%7B%20bd%3AserviceParam%20wikibase%3Alanguage%20%22en%2Cde%2Cfr%2Cit%22.%20%7D%0A%7D%0A" target="_blank">Run on query.wikidata.org ↗</a></p>

<div class="live-demo">
<div>

<!-- check: skip (Wikidata Query Service prefixes and label service) -->
```sparql
#defaultView:ImageGrid
SELECT DISTINCT ?cheese ?cheeseLabel ?image WHERE {
  ?cheese (wdt:P31|wdt:P279)/wdt:P279* wd:Q10943 ;  # a kind of cheese
          wdt:P495 wd:Q39 .                         # from Switzerland
  OPTIONAL { ?cheese wdt:P18 ?image . }
  SERVICE wikibase:label { bd:serviceParam wikibase:language "en,de,fr,it". }
}
```

</div>
<div>

1. Open **query.wikidata.org**
2. Type or paste the query, press **Run**
3. Which results are not one cheese?
4. Change `wd:Q39` to `wd:Q38` (Italy)

</div>
</div>

<p class="fine">Sources: Wikidata WDQS graph split · Wikidata WDQS 2026</p>

<!--
Live demo, then let people try it on their laptops: query.wikidata.org.
The query: anything whose type is cheese or a subclass of it, with country of origin Switzerland; an image where there is one. #defaultView:ImageGrid shows the pictures.
On 13 December 2026 it returned 46 rows in about 3 seconds: Appenzeller, Gruyère, Tête de Moine, Sbrinz...
Step 3: the results also hold classes such as "Swiss cheeses" and "processed cheese". Wikidata uses P31 (instance of) and P279 (subclass of) loosely; data quality is the price of anyone being able to edit.
Behind the service: in May 2025 Wikidata split its graph in two (main and scholarly articles), because reloading more than 16 billion triples into Blazegraph took one to two months.
Blazegraph is no longer maintained. Wikidata tested replacements: only QLever and Virtuoso could load 20 billion triples; Jena and Oxigraph could not. QLever was chosen in 2026.
The new endpoint, query-next.wikidata.org, opened on 23 November 2026; the plan is to move all traffic by 30 June 2027 and switch Blazegraph off.
-->
