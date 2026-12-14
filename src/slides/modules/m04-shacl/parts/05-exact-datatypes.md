---
minutes: 2
class: nerd
---

# Datatypes are exact

<table class="compact">
  <thead><tr><th>You write</th><th>Turtle reads it as</th><th>Rejected by <code>sh:datatype</code></th></tr></thead>
  <tbody>
    <tr><td><code>450</code></td><td><code>xsd:integer</code></td><td><code>xsd:decimal</code></td></tr>
    <tr><td><code>30.5</code></td><td><code>xsd:decimal</code></td><td><code>xsd:double</code></td></tr>
    <tr><td><code>3.05e1</code></td><td><code>xsd:double</code></td><td><code>xsd:decimal</code></td></tr>
    <tr><td><code>"30 min"</code></td><td><code>xsd:string</code></td><td><code>xsd:dayTimeDuration</code></td></tr>
    <tr><td><code>true</code></td><td><code>xsd:boolean</code></td><td><code>xsd:string</code></td></tr>
    <tr><td><code>"false"</code></td><td><code>xsd:string</code></td><td><code>xsd:boolean</code></td></tr>
  </tbody>
</table>

<p class="fine">Sources: W3C SHACL</p>

<!--
Each value passes sh:datatype only with the datatype in the middle column. SHACL compares the datatype IRI exactly; xsd:integer being "derived from" xsd:decimal does not count.
Booleans: true and false without quotes are xsd:boolean; with quotes they are strings, a frequent slip in LLM output and in CSV conversions.
Pick datatypes that match how people and LLMs will actually write the values.
A common case: coordinates written like -122.4194 are xsd:decimal, so shapes that require xsd:double reject all of them.
-->
