---
class: code-small
minutes: 2
---

# Asking another graph: federation

<<< @/../hands-on/h3-query/queries/q11-country-codes.rq sparql {11|all}

- `SERVICE` sends part of the query to another endpoint, here Wikidata
- Your query then depends on the other endpoint's speed and uptime
- The Wikidata Query Service is moving from Blazegraph to QLever (2026)

<p class="lab-link"><a href="https://sdsc-ordes.github.io/rdf-training/lab/#q=%23+q11+%C2%B7+Where+do+our+ingredients+grow%3F+Country+codes+fetched+live+from+Wikidata%0A%23+online%3A+true%0APREFIX+rdfs%3A+%3Chttp%3A%2F%2Fwww.w3.org%2F2000%2F01%2Frdf-schema%23%3E%0APREFIX+wdt%3A++%3Chttp%3A%2F%2Fwww.wikidata.org%2Fprop%2Fdirect%2F%3E%0APREFIX+rec%3A++%3Chttps%3A%2F%2Fsdsc-ordes.github.io%2Frdf-training%2Fvocab%2Frecipes%23%3E%0A%0ASELECT+%3Fcountry+%3Fcode+WHERE+%7B%0A++%7B+SELECT+DISTINCT+%3Fc+WHERE+%7B+%3Ffood+rec%3AgrownIn+%3Fc+%7D+%7D%0A++%3Fc+rdfs%3Alabel+%3Fcountry+.%0A++FILTER%28lang%28%3Fcountry%29+%3D+%22en%22%29%0A++SERVICE+%3Chttps%3A%2F%2Fquery.wikidata.org%2Fsparql%3E+%7B+%3Fc+wdt%3AP297+%3Fcode+%7D%0A%7D%0AORDER+BY+%3Fcountry%0A" target="_blank">Run this query in the RETE lab ↗</a></p>

<p class="fine">Sources: W3C SPARQL 1.1 · Wikidata WDQS 2026 · Bast & Buchhold 2017</p>

<!--
Try Wikidata-scale queries at qlever.dev. Check the endpoint URL before each course: the migration may change it.
This is query q11. The link opens it in the RETE lab, which sends the SERVICE part to Wikidata from the browser: France FR, India IN, Italy IT, Japan JP... live. It needs internet; the lab's own list of example queries leaves it out because those must work offline.
-->
