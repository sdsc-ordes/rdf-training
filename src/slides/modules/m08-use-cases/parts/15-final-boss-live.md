---
minutes: 5
class: no-prefixes
---

# Final boss: three databases in one query

<p class="lab-link"><a href="https://sparql.uniprot.org/sparql/?lastQuery=PREFIX%20up%3A%20%3Chttp%3A%2F%2Fpurl.uniprot.org%2Fcore%2F%3E%0APREFIX%20rdfs%3A%20%3Chttp%3A%2F%2Fwww.w3.org%2F2000%2F01%2Frdf-schema%23%3E%0APREFIX%20skos%3A%20%3Chttp%3A%2F%2Fwww.w3.org%2F2004%2F02%2Fskos%2Fcore%23%3E%0APREFIX%20schema%3A%20%3Chttp%3A%2F%2Fschema.org%2F%3E%0APREFIX%20canton%3A%20%3Chttps%3A%2F%2Fld.admin.ch%2Fcanton%2F%3E%0APREFIX%20animal%3A%20%3Chttps%3A%2F%2Fagriculture.ld.admin.ch%2Ffsvo%2Fanimal-disease%2F%3E%0APREFIX%20wdt%3A%20%3Chttp%3A%2F%2Fwww.wikidata.org%2Fprop%2Fdirect%2F%3E%0A%0ASELECT%20%3Fdisease%20%3Freports%20%3Fpathogen%20%28COUNT%28DISTINCT%20%3Fprotein%29%20AS%20%3Fproteins%29%20WHERE%20%7B%0A%20%20SERVICE%20%3Chttps%3A%2F%2Flindas.admin.ch%2Fquery%3E%20%7B%20%20%20%20%23%201.%20reported%20in%20Vaud%0A%20%20%20%20SELECT%20%3Fdisease%20%28COUNT%28%3Freport%29%20AS%20%3Freports%29%20WHERE%20%7B%0A%20%20%20%20%20%20%3Freport%20animal%3Acanton%20canton%3A22%20%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20%20%20animal%3Adiagnosis-date%20%3Fdate%20%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20%20%20animal%3Aepidemics%2Fschema%3Aname%20%3Fname%20.%0A%20%20%20%20%20%20FILTER%28YEAR%28%3Fdate%29%20%3D%202026%20%26%26%20lang%28%3Fname%29%20%3D%20%22en%22%29%0A%20%20%20%20%20%20BIND%28LCASE%28STR%28%3Fname%29%29%20AS%20%3Fdisease%29%0A%20%20%20%20%7D%20GROUP%20BY%20%3Fdisease%0A%20%20%7D%0A%20%20SERVICE%20%3Chttps%3A%2F%2Fquery.wikidata.org%2Fsparql%3E%20%7B%20%20%20%20%23%202.%20what%20causes%20it%0A%20%20%20%20%3Fitem%20rdfs%3Alabel%7Cskos%3AaltLabel%20%3Flabel%20%3B%0A%20%20%20%20%20%20%20%20%20%20wdt%3AP828%2Fwdt%3AP685%20%3Fid%20.%20%20%20%20%23%20P828%20has%20cause%2C%20P685%20NCBI%20taxonomy%20ID%0A%20%20%20%20FILTER%28lang%28%3Flabel%29%20%3D%20%22en%22%29%0A%20%20%20%20BIND%28LCASE%28STR%28%3Flabel%29%29%20AS%20%3Fdisease%29%0A%20%20%7D%0A%20%20BIND%28IRI%28CONCAT%28%22http%3A%2F%2Fpurl.uniprot.org%2Ftaxonomy%2F%22%2C%20%3Fid%29%29%20AS%20%3Ftaxon%29%0A%20%20%3Ftaxon%20up%3AscientificName%20%3Fpathogen%20.%20%20%20%20%23%203.%20its%20proteins%2C%20in%20UniProt%0A%20%20%3Fprotein%20up%3Aorganism%2Frdfs%3AsubClassOf%20%3Ftaxon%20%3B%0A%20%20%20%20%20%20%20%20%20%20%20up%3Areviewed%20true%20.%0A%7D%20GROUP%20BY%20%3Fdisease%20%3Freports%20%3Fpathogen%20ORDER%20BY%20DESC%28%3Freports%29%0A" target="_blank">Run on sparql.uniprot.org ↗</a></p>

<div class="live-demo long">
<div>

<!-- check: skip (the link adds the prefixes) -->
```sparql {all|2-10|11-16|17-20|all}
SELECT ?disease ?reports ?pathogen (COUNT(DISTINCT ?protein) AS ?proteins) WHERE {
  SERVICE <https://lindas.admin.ch/query> {    # 1. reported in Vaud
    SELECT ?disease (COUNT(?report) AS ?reports) WHERE {
      ?report animal:canton canton:22 ;
              animal:diagnosis-date ?date ;
              animal:epidemics/schema:name ?name .
      FILTER(YEAR(?date) = 2026 && lang(?name) = "en")
      BIND(LCASE(STR(?name)) AS ?disease)
    } GROUP BY ?disease
  }
  SERVICE <https://query.wikidata.org/sparql> {    # 2. what causes it
    ?item rdfs:label|skos:altLabel ?label ;
          wdt:P828/wdt:P685 ?id .    # P828 has cause, P685 NCBI taxonomy ID
    FILTER(lang(?label) = "en")
    BIND(LCASE(STR(?label)) AS ?disease)
  }
  BIND(IRI(CONCAT("http://purl.uniprot.org/taxonomy/", ?id)) AS ?taxon)
  ?taxon up:scientificName ?pathogen .    # 3. its proteins, in UniProt
  ?protein up:organism/rdfs:subClassOf ?taxon ;
           up:reviewed true .
} GROUP BY ?disease ?reports ?pathogen ORDER BY DESC(?reports)
```

</div>
<div>

<div class="hops">
  <p><b>LINDAS</b> bluetongue, 61 reports in Vaud</p>
  <i>same name</i>
  <p><b>Wikidata</b> cause: taxon 40051</p>
  <i>same number</i>
  <p><b>UniProt</b> Bluetongue virus, 71 proteins</p>
</div>

1. Open the link, press **Submit Query**
2. Delete `YEAR(?date) = 2026 &&`, run again
3. Blackleg is a cattle disease, but the answer is a bacterium that rots potatoes. Why? <span v-click>→ Wikidata also has a **potato disease** called blackleg: we joined on a name</span>

</div>
</div>

<p class="fine">Sources: LINDAS SPARQL 2026 · Wikidata WDQS 2026 · UniProt SPARQL 2026</p>

<!--
The question: which animal diseases were reported in Vaud in 2026, what causes them, and how many of the pathogen's proteins are in UniProt?
The query runs at UniProt, which calls the other two with SERVICE. LINDAS cannot host it: its calls to UniProt time out.
1, LINDAS: the animal disease reports of the Federal Food Safety and Veterinary Office, counted per disease.
2, Wikidata: wdt:P828 is "has cause", wdt:P685 the NCBI taxonomy ID. Labels and aliases, because the disease is called "bluetongue disease" there.
3, UniProt: its taxon IRIs end in the same NCBI number, so CONCAT builds the IRI. up:reviewed true keeps the curated entries; rdfs:subClassOf includes the strains.
On 15 December 2026: 13 rows in about 4 seconds. Bluetongue 61 reports, 71 proteins; Q fever 31, Coxiella burnetii, 1,446; paratuberculosis 18, Mycobacterium paratuberculosis, 455.
Step 2 takes 4 to 13 seconds and gives 22 rows. Blackleg: 36 reports from 1991 to 2020, all in cattle, matched to Pectobacterium carotovorum.
LINDAS has no link from its diseases to Wikidata, so the first join is on text. It also misses diseases that Wikidata names differently: of the 21 diseases reported in 2026, 11 make it through all three.
Run it yourself rather than with the whole class at once: every run calls Wikidata from UniProt's server, and Wikidata limits the number of requests.
-->
