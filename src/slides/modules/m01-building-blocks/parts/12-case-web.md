---
minutes: 2
---

# The web: schema.org in recipe pages

<div class="dsci case">
<div>

```mermaid {scale: 0.62}
graph LR
  subgraph page [Recipe page]
    direction TB
    H["Text for people<br/>Rösti, ready in 40 min"]
    J["JSON-LD for machines<br/>schema:Recipe<br/>schema:totalTime PT40M"]
  end
  page --> S["Google · Microsoft<br/>Yandex · Pinterest"]
  S --> R["Rich result<br/>image, cooking time,<br/>rating"]
```

</div>
<div class="dsci-text">
  <h3>Problem</h3>
  <p>A search engine sees a recipe page as text and has to guess which number is the cooking time.</p>
  <h3>Why RDF</h3>
  <p>Google, Microsoft, Yahoo and Yandex founded schema.org as one vocabulary for all of them, so a site describes a page once. JSON-LD sits in its own block apart from the visible text, and each key stands for an IRI such as <code>schema:totalTime</code>.</p>
  <h3>Scale</h3>
  <p>More than 45 million web domains used schema.org in 2024. Google reports that Rotten Tomatoes pages with structured data had a 25% higher click-through rate.</p>
</div>
</div>

<p class="fine">Sources: schema.org 2026 · Google Search Central · W3C JSON-LD 1.1</p>

<!--
Live demo here: view source on a recipe page and find the JSON-LD block.
JSON-LD is an RDF syntax: the @context maps each key to an IRI, so "totalTime" means https://schema.org/totalTime.
Google's Recipe rich result needs only name and image; totalTime, recipeIngredient, aggregateRating and nutrition are recommended.
schema.org version 30.1 (2026) has 826 types and 1,540 properties. The 45 million domains carry more than 450 billion schema.org objects (schema.org's figure).
Google's other case studies on the same page: Food Network 35% more visits after converting 80% of its pages; Nestlé 82% higher click-through rate for rich results.
Google says all three formats (JSON-LD, Microdata, RDFa) work, and recommends JSON-LD because it is not mixed into the visible text.
-->
