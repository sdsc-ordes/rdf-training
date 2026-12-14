---
minutes: 17
---

# Hands-on 3 · Generate, validate, repair

1. **Generate · 6 min:** give an LLM chat the prompt below and your file (questions and model of hands-on 2)
2. **Validate · 5 min:** in the **Hands-on 3** tab, paste the LLM's data and shapes at the end of your file and press **Validate**
3. **Repair · 6 min:** send the errors back to the LLM, at most 3 rounds. Was the data wrong, or the shape?

<<< @/../hands-on/h2-validate/prompt-own-model.md text

<div class="exercise-meta">
  <span><b>Pairs · 17 min</b> · <b>RETE lab</b> at sdsc-ordes.github.io/rdf-training/lab: all prompts are under About, with a Copy button<br />No LLM? Write two recipes and one shape by hand.</span>
</div>

<!--
Pairs keep their hands-on 2 model, so every pair validates a different graph.
Validate checks the file against the shapes in the same file: no shapes in it, no report.
The lab checks SHACL Core with rete. rete 0.7.8 does not report sh:not on the values of a path; shapes that use it pass silently.
If the LLM writes shapes that accept everything, ask for sh:minCount and sh:datatype on each property.
A failing result means bad data or a bad shape; both happen, and deciding which is the point of step 3.
Count rounds per pair on the board. Toy data only: fine for any chat tool.
-->
