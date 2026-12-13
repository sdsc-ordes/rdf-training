---
layout: two-cols-header
class: code-small
minutes: 3
---

# Ingredients as strings or as things

::left::

## A string (schema.org)

```turtle
recipe:rosti schema:recipeIngredient
    "800 g potatoes, grated" .
```

Fine for display and search engines. You can't ask "which recipes use potatoes?"

::right::

## Things

<<< @/../data/instances.ttl#rostiUsage turtle

Food, amount and unit are each queryable and checkable.

::bottom::

<div v-click class="sdsc-takeaway"><b>Question:</b> how far down should you go from strings to things? Here <code>"grated"</code> is still a string.</div>

<p class="fine">Sources: schema.org Recipe</p>

<!--
Click: the question. Let the room answer before you give yours.
One answer: as far as a competency question or a check needs it, and no further.
Amount and unit: yes, a shopping list adds them up and converts units. The food: yes, the allergen and vegan checks follow it.
"grated": a string is enough until someone asks "which recipes need a grater?". The potato variety: only if a question asks for waxy or floury potatoes.
Each step down costs triples, joins in every query and decisions about IRIs. A string stays fine for display.
Lesson from SPHN: objectification pays off for anything you want to query or reuse (units, codes),
but it costs triples and query complexity. Turn strings into things where your questions need it.
-->
