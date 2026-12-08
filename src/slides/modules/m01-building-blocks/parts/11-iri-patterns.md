---
minutes: 2
---

# The IRIs in this course

<div class="iri-parts">
  <div class="iri">
    <span class="iri-base">https://sdsc-ordes.github.io/rdf-training/<small>a domain we control</small></span>
    <span class="iri-kind">id/<small>data</small></span>
    <span>food/<small>kind of thing</small></span>
    <span>fuji-apple<small>its name</small></span>
  </div>
  <div class="iri">
    <span class="iri-base">https://sdsc-ordes.github.io/rdf-training/<small>the same domain</small></span>
    <span class="iri-kind">vocab/<small>vocabulary</small></span>
    <span>recipes<small>which vocabulary</small></span>
    <span>#Food<small>the term</small></span>
  </div>
</div>

- `id/` is for data: every food, recipe and person gets its own IRI, and the list grows with each new recipe
- `vocab/` is for classes and properties. The vocabulary is small and changes as a whole, so its terms share one document and differ only after the `#`
- No version number in an IRI. If version 2 moved `rec:Food` to `…/vocab/v2/recipes#Food`, data written for version 1 would no longer match it. The version is a statement in the data: `owl:versionInfo "0.2"`

<p class="fine">Sources: W3C Cool URIs 2008 · Berners-Lee 1998</p>

<!--
Why split data and vocabulary: they differ in size, owner and pace of change. You can also tell from an IRI whether it names a thing or a term.
Cool URIs for the Semantic Web, section 4.4: hash IRIs "should be preferred for rather small and stable sets of resources that evolve together",
with RDF Schema vocabularies and OWL ontologies as the ideal case. Large data sets use slash IRIs: each thing has its own address.
A client looking up rec:Food drops #Food and fetches …/vocab/recipes, which returns the whole vocabulary in one request.
Versions: same IRI = same thing (previous slide), so a new IRI per release breaks every link to the old one. OWL 2 also has owl:versionIRI to name one release; the terms keep their IRIs.
Berners-Lee (1998) also leaves out author, status (draft, final), file extensions and software (cgi, .php). A creation date is fine, because it never changes: rdf: is …/1999/02/22-rdf-syntax-ns#.
Cool URIs also separates a thing from the web page about it: /id/alice is the person, /doc/alice a page about her, and the server answers the first with a 303 redirect to the second.
GitHub Pages cannot send a 303, so the course IRIs do not resolve; a redirect service such as w3id.org can.
The principles in one list: "Choosing IRIs" in module 3.
-->
