---
minutes: 26
---

# Hands-on 3 · Generate, validate, repair

1. **Generate · 8 min:** in the **Hands-on 3** tab, copy the LLM prompt, with your group's cuisine: it asks for recipes with 4 mistakes in them, and shapes that catch them
2. **Validate · 8 min:** add the example recipes, paste the LLM's recipes under **Data** and its shapes under **SHACL shapes**, and press **Validate**
3. **Repair · 7 min:** send the errors back with the repair prompt, at most 3 rounds. Was the recipe wrong, or the shape?
4. **Compare · 3 min:** add the course shapes and validate again. What did the LLM's shapes miss?

<div class="exercise-meta">
  <span><b>Pairs · 26 min</b> · <b>RETE lab</b> at sdsc-ordes.github.io/rdf-training/lab<br />No LLM? Add the LLM's first attempt and the course shapes, and fix it.</span>
</div>

<!--
The prompt tells the LLM to hide 4 mistakes, one per recipe, and leave the fifth recipe correct: time as text, no time or two times, name without a language tag, unknown cuisine, invented diet, ingredient as text, misspelt property.
Fewer than 4 recipes in the report: a shape is too loose. An error in the fifth recipe: the LLM made a mistake of its own.
Assign cuisines: Swiss, Italian, French, Thai, Indian, American.
The example recipes hold the cuisines, courses and foods the prompt lists, so the shapes find them in the data.
The LLM's shapes live in their own namespace (llmsh:), so they sit next to the course shapes (recsh:) without merging into them.
Tally error types and rounds on the board as groups go.
The lab does not report the diet rule: rete 0.7.8 skips sh:not on the values of a path, so a vegan claim with butter passes there. If a group hits it, show it in pySHACL or the Zazuko SHACL Playground.
-->
