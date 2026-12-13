---
minutes: 3
class: no-prefixes
---

# Feeding the report back

<p class="repair-lead">An LLM does not know which of its triples break the shapes. The report lists them, with what to write instead.</p>

<div class="repair">
<div>
<p class="lbl">1 · The LLM writes</p>

```turtle
recipe:pizza-margherita
    schema:totalTime "25 min" .
```

</div>
<i>→</i>
<div class="report">
<p class="lbl">2 · SHACL reports</p>
<dl>
  <dt>node</dt><dd><code>recipe:pizza-margherita</code></dd>
  <dt>property</dt><dd><code>schema:totalTime</code></dd>
  <dt>message</dt><dd class="ours">Use exactly one totalTime of type xsd:dayTimeDuration, e.g. "PT30M"^^xsd:dayTimeDuration.</dd>
</dl>
<p class="default">Without our <code>sh:message</code>: “Value is not Literal with datatype xsd:dayTimeDuration”</p>
</div>
<i>→</i>
<div>
<p class="lbl">3 · The LLM repairs</p>

```turtle
recipe:pizza-margherita
    schema:totalTime "PT25M"^^xsd:dayTimeDuration .
```

</div>
</div>

<div class="sdsc-features">
  <div class="sdsc-feature">
    <h3>Cap the rounds</h3>
    <p>We stop after 3 and hand the file to a person.</p>
  </div>
  <div class="sdsc-feature">
    <h3>Check what the fix changed</h3>
    <p><del><code>"PT30M"^^xsd:dayTimeDuration</code></del>, copied from the message, also passes, and the pizza now takes 30 minutes.</p>
  </div>
</div>

<!--
Why feed the report back: regenerating the whole file and hoping for the best brings new errors. The report points at the exact node and property, so the LLM changes only those triples.
The default message from the SHACL engine says what is wrong in SHACL terms. An sh:message in the shape can say what to write, with an example the LLM can copy.
Both messages are real: pySHACL's default and ours, for the buggy file b11 in hands-on 3 (the LLM's first attempt).
Cap the rounds: each round costs time and tokens; the loop on the previous slide stops after 3.
Check what the fix changed: the message gives "PT30M" as its example. An LLM that copies it passes validation with the wrong time (30 minutes instead of 25). Deleting a line can also pass when the shape has no sh:minCount: in hands-on 3, removing the whole suitableForDiet line of the gazpacho clears the diet error and drops the vegan tag. Compare the file before and after each repair.
The prompt we send, with the report pasted in: src/hands-on/h2-validate/prompt-fix.md.
-->
