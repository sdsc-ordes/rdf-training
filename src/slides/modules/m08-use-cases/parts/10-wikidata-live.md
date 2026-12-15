---
minutes: 5
class: no-prefixes
---

# Wikidata, live

<p class="lab-link"><a href="https://query.wikidata.org/#%23defaultView%3AImageGrid%0ASELECT%20%3Fdish%20%3Fname%20%3Fimage%20WHERE%20%7B%0A%20%20%3Fdish%20wdt%3AP31%20wd%3AQ746549%20%3B%20%20%23%20is%20a%20dish%0A%20%20%20%20%20%20%20%20wdt%3AP495%20wd%3AQ39%20%3B%20%20%20%20%20%23%20from%20Switzerland%0A%20%20%20%20%20%20%20%20wdt%3AP18%20%3Fimage%20%3B%20%20%20%20%20%20%23%20with%20a%20picture%0A%20%20%20%20%20%20%20%20rdfs%3Alabel%20%3Fname%20.%0A%20%20FILTER%28lang%28%3Fname%29%20%3D%20%22en%22%29%0A%7D%0A" target="_blank">Run on query.wikidata.org ↗</a></p>

<div class="live-demo">
<div>

<!-- check: skip (the Wikidata Query Service declares the prefixes) -->
```sparql
#defaultView:ImageGrid
SELECT ?dish ?name ?image WHERE {
  ?dish wdt:P31 wd:Q746549 ;  # is a dish
        wdt:P495 wd:Q39 ;     # from Switzerland
        wdt:P18 ?image ;      # with a picture
        rdfs:label ?name .
  FILTER(lang(?name) = "en")
}
```

</div>
<div>

1. Open **query.wikidata.org**
2. Type or paste the query, press **Run**
3. Change `wd:Q39` to `wd:Q38` (Italy)
4. Rösti is missing. Why? <span v-click>→ Wikidata has it as a kind of **potato dish**, not directly as a **dish**</span>

</div>
</div>

<p class="fine">Sources: Wikidata WDQS graph split · Wikidata WDQS 2026</p>

<!--
Live demo, then let people try it on their laptops: query.wikidata.org.
The query: anything that is a dish, comes from Switzerland and has a picture, with its English name. #defaultView:ImageGrid shows the pictures.
wdt:P31 is "instance of", wdt:P495 "country of origin", wdt:P18 "image"; hover over an ID in the query service to see its name. wd:Q39 is the IRI our recipe graph uses for Switzerland too.
On 15 December 2026 it returned 7 rows in under a second: Birchermuesli, muesli, Malakoff, cordon bleu, croûte au fromage, käsefladen and Mont d'Or chaud. Italy gives about 60, France about 50, Japan about 40.
Step 4: rösti (wd:Q627331) has no wdt:P31 wd:Q746549; it is a subclass (wdt:P279) of potato dish. Fondue is a subclass of food. Wikidata uses P31 and P279 loosely, because anyone can edit it.
To follow the subclasses: ?dish (wdt:P31|wdt:P279)/wdt:P279* wd:Q746549.
Behind the service: in May 2025 Wikidata split its graph in two (main and scholarly articles), because reloading more than 16 billion triples into Blazegraph took one to two months.
Blazegraph is no longer maintained. Wikidata tested replacements: only QLever and Virtuoso could load 20 billion triples; Jena and Oxigraph could not. QLever was chosen in 2026.
The new endpoint, query-next.wikidata.org, opened on 23 November 2026; the plan is to move all traffic by 30 June 2027 and switch Blazegraph off.
-->
