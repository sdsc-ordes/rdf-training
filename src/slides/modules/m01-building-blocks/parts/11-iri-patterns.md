---
minutes: 3
---

# Designing IRIs

<div class="iri-rules">
  <div>
    <b>1 · A domain that lasts</b>
    <span class="ok"><code>w3id.org/rml/core</code></span>
    <span class="no"><code>localhost:8080/recipes</code></span>
  </div>
  <div>
    <b>2 · Never changes</b>
    <span class="ok"><code>…/vocab/recipes#Food</code></span>
    <span class="no"><code>…/vocab/<mark>v2/</mark>recipes<mark>.ttl</mark>#Food</code></span>
  </div>
  <div>
    <b>3 · One IRI per thing</b>
    <span class="ok"><code>wikidata.org/entity/Q29</code><small>Spain</small></span>
    <span class="ok"><code>wikidata.org/wiki/Q29</code><small>its web page</small></span>
  </div>
  <div>
    <b>4 · Resolvable</b>
    <span class="ok"><code>dbpedia.org/resource/Berlin</code></span>
    <span class="no"><code>urn:isbn:0451450523</code></span>
  </div>
  <div>
    <b>5 · Data apart from terms</b>
    <span><code>…/id/food/fuji-apple</code><small>data</small></span>
    <span><code>…/vocab/recipes#Food</code><small>term</small></span>
  </div>
  <div>
    <b>6 · Readable or opaque</b>
    <span><code>food:fuji-apple</code><small>easy to read</small></span>
    <span><code>wd:Q29</code><small>survives renames</small></span>
  </div>
  <div>
    <b>7 · Reuse first</b>
    <span class="ok"><code>wd:Q29</code><small>Spain</small></span>
    <span class="no"><code>rec:Spain</code></span>
  </div>
  <div>
    <b>8 · Naming style</b>
    <span><code>rec:Food</code><small>class</small></span>
    <span><code>rec:grownIn</code><small>property</small></span>
  </div>
</div>

<p class="fine">Sources: W3C Cool URIs 2008 · Berners-Lee 1998 · Berners-Lee 2006 · w3id.org · schema.org style guide</p>

<!--
1. HTTPS on a domain that will outlive the project, or a redirect service such as w3id.org: the IRI stays, and where it points can change. RML uses w3id.org.
2. Data elsewhere links to the IRI. Leave out version, status (draft, final), author, department, file extension and software (.php, cgi).
   A creation date is fine, because it never changes: rdf: is …/1999/02/22-rdf-syntax-ns#. The version goes in the data: owl:versionInfo "0.2".
3. Spain and the page about Spain are two resources. A browser opening wikidata.org/entity/Q29 is redirected to wikidata.org/wiki/Q29;
   an RDF client gets …/Special:EntityData/Q29.ttl. That file has triples about both: the document has a licence (CC0) and a last-modified date,
   Spain has a capital (Madrid) and a population. With one IRI for both, the graph would say that Spain is licensed CC0.
   DBpedia does the same: /resource/Berlin, /page/Berlin, /data/Berlin.ttl.
4. Opening the IRI returns a description: HTML for people, RDF for programs (Linked Data rule 3). The DBpedia IRI does both; the URN names a book but cannot be opened.
   The course IRIs do not resolve yet: GitHub Pages cannot redirect.
5. Vocabulary and data differ in size, owner and pace of change. This course uses /vocab/ and /id/.
6. A readable IRI is wrong once the name changes; Wikidata's Q-numbers never need to. A middle way: build the IRI from a stable key such as a database ID.
7. Link to Wikidata or schema.org before minting an IRI of your own.
8. Classes in TitleCase, properties in lowerCamelCase, singular names (schema.org style guide). Instances in lowercase with hyphens is this course's convention.
-->
