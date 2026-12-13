---
minutes: 4
---

# Large knowledge graphs

<table class="compact tight big-kgs">
  <thead><tr><th>Graph</th><th>Triples</th><th>Used for</th></tr></thead>
  <tbody>
    <tr><td><b>UniProt</b><small>SIB and partners</small></td><td class="sz"><span><i style="width: 100%"></i></span>266 billion</td><td>proteins: sequence, function, species</td></tr>
    <tr><td><b>OpenStreetMap</b><small>loaded in QLever</small></td><td class="sz"><span><i style="width: 55.5%"></i></span>148 billion</td><td>every street, building and shop on the map</td></tr>
    <tr><td><b>PubChem</b><small>US National Library of Medicine</small></td><td class="sz"><span><i style="width: 11.4%"></i></span>30 billion</td><td>chemical compounds and the tests run on them</td></tr>
    <tr class="hl"><td><b>Wikidata</b><small>124 million items</small></td><td class="sz"><span><i style="width: 6.8%"></i></span>18 billion</td><td>Wikipedia infoboxes, identifiers for anything, grounding LLMs</td></tr>
    <tr><td><b>Cellar</b><small>EU Publications Office</small></td><td class="sz"><span><i style="width: 0.4%"></i></span>1 billion</td><td>EU law, published through EUR-Lex</td></tr>
  </tbody>
</table>

<div class="sdsc-kpis big-kpis">
  <div class="sdsc-kpi"><b>500 billion</b><span>facts about 5 billion entities in Google's Knowledge Graph (2020), not public</span></div>
  <div class="sdsc-kpi"><b>1 PC</b><span>holds all of Wikidata in QLever: the index builds in about 5 hours</span></div>
  <div class="sdsc-kpi"><b>0.24 s</b><span>median QLever time on 298 Wikidata example queries (Blazegraph: 2.47 s)</span></div>
</div>

<p class="fine">Sources: UniProt SPARQL 2026 · QLever OSM 2026 · PubChemRDF VoID 2026 · Wikidata Statistics 2026 · QLever Wikidata 2026 · EU Cellar · Sullivan 2020 · QLever Qleverfile Wikidata · QLever evaluation · Bast & Buchhold 2017</p>

<!--
Ask first: guess how many triples Wikidata has. Then reveal: about 18 billion, and it is only the fourth largest here.
Sizes, all read in December 2026: UniProt release 2026_04, 265.9 billion triples (sparql.uniprot.org, which now runs on QLever). OpenStreetMap planet of 7 December 2026 in QLever, 147.7 billion.
PubChemRDF 30.4 billion (its VoID file, 3 December 2026). Wikidata 17.96 billion in QLever (dump of 23 November 2026); the Wikidata Query Service splits it into a main graph (9.1 billion) and a scholarly-articles graph (8.9 billion).
Cellar, the EU Publications Office's repository: 1 billion triples and 95 million resources (undated page); EUR-Lex is built on it.
Uses: Wikidata feeds Wikipedia infoboxes; the Wikidata Embedding Project (launched 1 October 2025) makes it searchable for LLMs. UniProt is the reference for protein data in biology; one SPARQL query can join it with Rhea (reactions) and Bgee (gene expression).
Google: "over 500 billion facts about five billion entities" (Danny Sullivan, May 2020). Its storage is not public, nor is it RDF as far as anyone knows. No newer official figure; numbers like 1.6 trillion online are third-party estimates.
How to query this much: QLever (University of Freiburg) builds a compressed index; the Wikidata index takes about 5 hours and 500 GB of disk on one PC with 128 GB RAM.
On 298 example queries from the Wikidata Query Service, QLever's median was 0.24 s against 2.47 s for Blazegraph (QLever's own evaluation).
Bars are to scale: Wikidata is a thin bar next to UniProt.
-->
