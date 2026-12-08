---
minutes: 2
---

# IRI patterns

Every IRI in this course starts with `https://sdsc-ordes.github.io/rdf-training/`

<table class="compact">
  <thead><tr><th>Resource</th><th>Pattern</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>Thing: a food, recipe or person</td><td><code>/id/{type}/{name}</code></td><td><code>…/id/food/fuji-apple</code></td></tr>
    <tr><td>Term: a class or property</td><td><code>/vocab/{vocabulary}#{term}</code></td><td><code>…/vocab/recipes#Food</code></td></tr>
    <tr><td>Document about a thing</td><td><code>/doc/{name}</code></td><td><code>example.com/doc/alice</code> describes <code>example.com/id/alice</code></td></tr>
  </tbody>
</table>

- A person and the web page about them are two resources with two IRIs. The server answers a request for `/id/alice` with HTTP 303 and the address of `/doc/alice`
- Hash IRIs (`#Food`) suit a small vocabulary whose terms change together: one request for `…/vocab/recipes` returns every term. Slash IRIs (`/fuji-apple`) suit large or growing sets of things
- Version, status, author and file extensions (`.ttl`, `.php`) stay out of the IRI. The version goes into the data: `owl:versionInfo "0.2"`

<p class="fine">Sources: W3C Cool URIs 2008 · Berners-Lee 1998</p>

<!--
food: and rec: abbreviate the /id/food/ and /vocab/recipes# namespaces (Turtle, next slide).
Thing vs document: Cool URIs for the Semantic Web, sections 3 and 4.2. /id/alice is Alice the person, /doc/alice a document about her.
A 303 "See Other" tells the client that the IRI names something that is not itself a web page.
GitHub Pages, which hosts this course, cannot send a 303, so the course IRIs do not resolve; a redirect service such as w3id.org can.
Hash vs slash: Cool URIs section 4.4, "Hash URIs should be preferred for rather small and stable sets of resources that evolve together",
with RDF Schema vocabularies and OWL ontologies as the ideal case. Large data sets use slash IRIs, and a SPARQL endpoint alongside.
Versions: the ontology IRI …/vocab/recipes stays the same from release to release, and owl:versionInfo says which release it is.
OWL 2 also has owl:versionIRI to name one release of the ontology document; terms such as rec:Food keep their IRIs.
Berners-Lee (1998) also lists subject among the things to leave out. /id/food/ puts a type into the IRI: keep such segments broad, or use opaque IDs such as wd:Q29.
The principles in one list: "Choosing IRIs" in module 3.
-->
