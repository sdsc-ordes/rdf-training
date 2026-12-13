---
minutes: 3
---

# What is RDF?

<div class="acro">
  <div><b>R</b><span>esource</span><p>anything with an IRI: a recipe, an apple, a person, a web page</p></div>
  <div><b>D</b><span>escription</span><p>statements about resources, written as triples</p></div>
  <div><b>F</b><span>ramework</span><p>a data model; file formats, databases and query languages build on it</p></div>
</div>

<div class="timeline">
  <div><b>1997</b><span>First W3C draft, for metadata about web pages</span></div>
  <div><b>1999</b><span>W3C Recommendation</span></div>
  <div><b>2001</b><span>"The Semantic Web" in Scientific American</span></div>
  <div><b>2006</b><span>Linked Data principles</span></div>
  <div><b>2014</b><span>RDF 1.1; Turtle and JSON-LD become W3C standards</span></div>
  <div><b>2026</b><span>RDF 1.2: statements about statements</span></div>
</div>

<p class="more-link rdf-more">More history: Tim Berners-Lee, <i>This Is for Everyone</i> (2025), his memoir of the web</p>

<p class="fine">Sources: Lassila & Swick 1999 · Berners-Lee et al. 2001 · Berners-Lee 2006 · W3C RDF 1.1 Concepts · W3C JSON-LD 1.1 · W3C RDF 1.2 · Berners-Lee & Witt 2025</p>

<!--
RDF = Resource Description Framework, a W3C standard: open, royalty-free, with many independent implementations.
Resource: "Anything can have a URI" (1999 specification). The first aim was metadata about web pages (title, author, date, content rating); it grew into a model for describing anything.
Roots named in the 1999 specification: HTML metadata and PICS content labels, the library community (Dublin Core), SGML/XML and knowledge representation. Netscape's Meta Content Framework (R. V. Guha, Tim Bray, 1997) fed in too; Guha was later one of the founders of schema.org at Google, which we meet on the recipe slide.
Framework: RDF itself is only the model, a set of triples. Turtle, JSON-LD and RDF/XML are ways to write it; triplestores store it; SPARQL queries it (next section).
The 1999 specification wrote RDF in XML (RDF/XML), which many found hard to read; Turtle grew out of Berners-Lee's Notation3 and became a standard in 2014.
2001: Berners-Lee, Hendler and Lassila described the Semantic Web, a web of data that programs can use. 2006: the Linked Data principles (two slides on).
Reading tip for the history: This Is for Everyone (2025), Berners-Lee's memoir written with Stephen Witt: a first-hand history of the web and where he thinks it should go.
RDF 1.2 is a Candidate Recommendation (April 2026); it adds triple terms, statements about statements (section 02).
-->
