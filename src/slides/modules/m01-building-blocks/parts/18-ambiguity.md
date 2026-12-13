---
minutes: 2
---

# Ambiguous names

<div class="amb">
  <div>
    <h3>Homonyms</h3>
    <svg class="amb-svg" viewBox="0 0 430 200" role="img" aria-label="The string Fuji linked to three Wikidata IRIs: the apple cultivar, the mountain and the company"><line x1="104" y1="100" x2="164" y2="34"/><line x1="104" y1="100" x2="164" y2="100"/><line x1="104" y1="100" x2="164" y2="166"/><g class="lit"><rect x="20" y="82" width="84" height="36" rx="6"/><text x="62" y="105">"Fuji"</text></g><g class="n iri"><rect x="164" y="10" width="264" height="48" rx="6"/><text x="296" y="31">wikidata.org/entity/Q504893</text><text class="sub" x="296" y="47">apple cultivar</text></g><g class="n iri"><rect x="164" y="76" width="264" height="48" rx="6"/><text x="296" y="97">wikidata.org/entity/Q39231</text><text class="sub" x="296" y="113">mountain</text></g><g class="n iri"><rect x="164" y="142" width="264" height="48" rx="6"/><text x="296" y="163">wikidata.org/entity/Q164740</text><text class="sub" x="296" y="179">company</text></g></svg>
  </div>
  <div>
    <h3>Synonyms</h3>
    <svg class="amb-svg" viewBox="0 0 430 200" role="img" aria-label="The strings rocket, arugula and Rucola all linked to one Wikidata IRI for the vegetable"><line x1="146" y1="34" x2="196" y2="100"/><line x1="146" y1="100" x2="196" y2="100"/><line x1="146" y1="166" x2="196" y2="100"/><g class="lit"><rect x="6" y="16" width="140" height="36" rx="6"/><text x="76" y="39">"rocket"@en</text></g><g class="lit"><rect x="6" y="82" width="140" height="36" rx="6"/><text x="76" y="105">"arugula"@en</text></g><g class="lit"><rect x="6" y="148" width="140" height="36" rx="6"/><text x="76" y="171">"Rucola"@de</text></g><g class="n iri"><rect x="194" y="76" width="236" height="48" rx="6"/><text x="312" y="97">wikidata.org/entity/Q2171841</text><text class="sub" x="312" y="113">rucola, the vegetable</text></g></svg>
  </div>
</div>

<p class="fine">Sources: Vrandečić & Krötzsch 2014</p>

<!--
Why we need IRIs: "Fuji" names three things here, and rucola has three names. Each IRI on the slide is a real Wikidata item.
Ask the room: what else is called "Fuji", "Apple" or "Java"? (Java: an island, a coffee, a programming language.)
Synonyms: in RDF the IRI keeps all the names as labels, one per language or synonym, e.g. skos:prefLabel "rocket"@en and skos:altLabel "arugula"@en (SKOS comes in Modelling a domain).
Class or individual? Is "Fuji" all Fuji apples or one cultivar? The competency questions decide; this comes back in Modelling a domain.
LLMs and string matching both trip over names like these. Linking a name to the right IRI is called entity linking: find candidates (Wikidata search, OpenRefine reconciliation, your own label index), let an LLM choose using the surrounding text, and have a person confirm the uncertain ones. LLMs also invent plausible but wrong Q-IDs; every Wikidata ID in this course was checked against the Wikidata API.
-->
