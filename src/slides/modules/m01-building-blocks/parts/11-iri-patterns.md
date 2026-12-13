---
minutes: 3
---

# Rules for IRIs

<div class="iri-rules five">
  <div>
    <b>1 · Never changes</b>
    <span class="ok"><code>…/vocab/recipes#Food</code></span>
    <span class="no"><code>…/vocab/<mark>v2/</mark>recipes<mark>.ttl</mark>#Food</code></span>
  </div>
  <div>
    <b>2 · A domain that lasts</b>
    <span class="ok"><code>w3id.org/rml/core</code></span>
    <span class="no"><code>localhost:8080/recipes</code></span>
  </div>
  <div>
    <b>3 · Reuse first</b>
    <span class="ok"><code>wd:Q29</code><small>Spain on Wikidata (<code>wd:</code> = <code>wikidata.org/entity/</code>)</small></span>
    <span class="no"><code>rec:Spain</code></span>
  </div>
  <div>
    <b>4 · One IRI per thing</b>
    <span class="ok"><code>wikidata.org/entity/Q29</code><small>Spain</small></span>
    <span class="ok"><code>wikidata.org/wiki/Q29</code><small>its web page</small></span>
  </div>
  <div>
    <b>5 · Resolvable</b>
    <span class="ok"><code>dbpedia.org/resource/Berlin</code></span>
    <span class="no"><code>urn:isbn:0451450523</code></span>
  </div>
</div>

<div v-click class="popup side-quest iri-popup">
<p><b>Opening an IRI</b></p>
<div class="iri-open">
  <a class="from" href="https://www.wikidata.org/entity/Q29" target="_blank">wikidata.org/entity/Q29</a>
  <div class="to">
    <span>browser</span><a href="https://www.wikidata.org/entity/Q29" target="_blank">wikidata.org/wiki/Q29<small>web page ↗</small></a>
    <span>RDF tool</span><a href="https://www.wikidata.org/wiki/Special:EntityData/Q29.ttl?flavor=simple" target="_blank">…/EntityData/Q29.ttl<small>the triples behind it ↗</small></a>
  </div>
</div>
</div>

<p class="fine">Sources: W3C Cool URIs 2008 · Berners-Lee 1998 · Berners-Lee 2006 · w3id.org</p>

<!--
Ordered by how much it costs to get the rule wrong: a changed IRI breaks every link to it, elsewhere too; an IRI that does not resolve yet can be fixed later.
1. Data elsewhere links to the IRI. Leave out version, status (draft, final), author, department, file extension and software (.php, cgi).
   A creation date is fine, because it never changes: rdf: is …/1999/02/22-rdf-syntax-ns#. The version goes in the data: owl:versionInfo "0.2".
   Berners-Lee (1998): "After the creation date, putting any information in the name is asking for trouble one way or another." W3C namespaces start with their date: rdf 1999/02/22, rdfs 2000/01, owl 2002/07, skos 2004/02; RDF 1.1 and 1.2 still use the 1999 rdf namespace.
2. HTTPS on a domain that will outlive the project, or a redirect service such as w3id.org: the IRI stays, and where it points can change. RML uses w3id.org.
3. Link to Wikidata or schema.org before minting an IRI of your own. wd: is the prefix for http://www.wikidata.org/entity/.
4. Spain and the page about Spain are two resources. A browser opening wikidata.org/entity/Q29 is redirected to wikidata.org/wiki/Q29;
   an RDF client gets …/Special:EntityData/Q29.ttl. That file has triples about both: the document has a licence (CC0) and a last-modified date,
   Spain has a capital (Madrid) and a population. With one IRI for both, the graph would say that Spain is licensed CC0.
   DBpedia does the same: /resource/Berlin, /page/Berlin, /data/Berlin.ttl.
   On click, the popup: the server redirects (HTTP 303, "See Other") and picks the target from what the client asks for: HTML or Turtle.
   Both boxes are links. "browser" opens the IRI itself, so the redirect to the web page happens live. "RDF tool" opens the Turtle the same IRI gives a program
   (flavor=simple: only the main statements, about 5,000 lines; Chrome shows it as text, Firefox may download it). In a terminal:
   curl -L -H "Accept: text/turtle" https://www.wikidata.org/entity/Q29
5. Opening the IRI returns a description: HTML for people, RDF for programs (Linked Data rule 3). The DBpedia IRI does both; the URN names a book but cannot be opened.
   The course IRIs do not resolve yet: GitHub Pages cannot redirect.
Style choices (data apart from terms, readable or opaque, naming) are on the backup slide "Anatomy of an IRI" at the end of the deck.
-->
