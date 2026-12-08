---
minutes: 2
---

# The web: schema.org in recipe pages

<div class="case-shot">
  <img src="/img/google-structured-data-explainer.png" alt="Three browser windows: a Google result for 'apple pie recipe' showing a card with image, rating 4.8 from 13K reviews, 3 ingredients and 1 h 30 min; the page source with a JSON-LD schema.org Recipe block; and the recipe web page. Lines connect name, image, aggregateRating, totalTime and recipeIngredient in the JSON-LD to the parts of the result card." />
  <div class="sdsc-kpis">
    <div class="sdsc-kpi"><b>45 million</b><span>web domains use schema.org (2024)</span></div>
    <div class="sdsc-kpi"><b>+25%</b><span>clicks on Rotten Tomatoes pages with markup</span></div>
    <div class="sdsc-kpi"><b>4</b><span>search companies founded it: Google, Microsoft, Yahoo, Yandex</span></div>
  </div>
</div>

<p class="fine">Sources: schema.org 2026 · Google Search Central · W3C JSON-LD 1.1</p>
<p class="fine">Image: Google Search Central, CC BY 4.0</p>

<!--
Live demo here: view source on a recipe page and find the JSON-LD block.
The picture, right to left: the recipe page people see; its source, with a JSON-LD block that labels name, image, rating, time and ingredients;
and the Google result built from those labels.
Problem: without markup, a search engine sees the page as text and has to guess which number is the cooking time.
Why RDF: one shared vocabulary for all the search engines, so a site describes a page once. JSON-LD is an RDF syntax:
the @context maps each key to an IRI, so "totalTime" means https://schema.org/totalTime. It sits in its own block, apart from the visible text.
The 45 million domains carry more than 450 billion schema.org objects (schema.org's figure). Version 30.1 (2026) has 826 types and 1,540 properties.
The +25% is Google's case study: Rotten Tomatoes added structured data to 100,000 pages and measured a 25% higher click-through rate than pages without.
Other case studies on the same Google page: Food Network 35% more visits after converting 80% of its pages; Nestlé 82% higher click-through rate for rich results.
Google's Recipe rich result needs only name and image; totalTime, recipeIngredient, aggregateRating and nutrition are recommended.
Google's own Knowledge Graph: 500 million entities and 3.5 billion facts at launch in 2012; 500 billion facts about 5 billion entities in 2020 (blog.google/products/search/introducing-knowledge-graph-things-not, Sullivan 2020).
Its sources include Freebase, Wikipedia, licensed data and website markup; its internal storage is not public. It feeds knowledge panels, and Google says AI Mode (2025) draws on it too (blog.google/products/search/ai-mode-search).
Freebase came with the Metaweb acquisition (2010) and closed in 2015; its data moved to Wikidata. Figures like "1.6 trillion facts" online are third-party estimates.
Ask: who has added schema.org markup to a website? They have contributed to this graph.
-->
