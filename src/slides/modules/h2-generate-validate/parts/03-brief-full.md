---
minutes: 26
---

# Hands-on 3 · Generate, validate, repair

1. **Generate · 8 min:** paste the prompt from the lab's Guide into your LLM, with your group's cuisine
2. **Validate · 8 min:** in Create KG, set Combine with to *Recipes* and paste the Turtle; in Validate KG, validate **My graph + Recipes** with the course shapes
3. **Repair · 10 min:** send the errors back with the repair prompt, at most 3 rounds; note each error type

<div class="exercise-meta">
  <span><b>Pairs · 26 min</b> · <b>RETE lab</b> at sdsc-ordes.github.io/rdf-training/lab: both prompts are in its Guide<br />No LLM? In Validate KG, open Broken data to try and fix <code>b11</code>, an LLM's first attempt.</span>
</div>

<!--
Assign cuisines: Swiss, Italian, French, Thai, Indian, American.
Combine with Recipes joins the course graph, so the shapes find the cuisines, courses and foods the prompt lists.
Tally error types and rounds on the board as groups go.
The lab does not report the diet rule: rete 0.7.8 skips sh:not on the values of a path, so a vegan claim with butter passes there. If a group hits it, show it in pySHACL or the Zazuko SHACL Playground.
-->
