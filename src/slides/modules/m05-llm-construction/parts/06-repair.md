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
    <h3>Check what the fix removed</h3>
    <p><del><code>schema:suitableForDiet schema:VeganDiet, schema:PescatarianDiet</code></del> Deleting the line also passes, and the vegan tag is gone.</p>
  </div>
</div>

<div v-click class="popup code-popup">
<p><b>The prompt, with the report pasted in</b></p>

```text
A SHACL validator found the problems below in your Turtle. Fix only these
problems and return the complete corrected Turtle, nothing else.

- recipe:pizza-margherita schema:totalTime: Use exactly one totalTime of type
  xsd:dayTimeDuration, e.g. "PT30M"^^xsd:dayTimeDuration.
- recipe:gazpacho schema:suitableForDiet: Diets must be schema.org
  RestrictedDiet values, e.g. schema:VeganDiet.
```

</div>

<!--
Why feed the report back: regenerating the whole file and hoping for the best brings new errors. The report points at the exact node and property, so the LLM changes only those triples.
The default message from the SHACL engine says what is wrong in SHACL terms. An sh:message in the shape can say what to write, with an example the LLM can copy.
Both messages are real: pySHACL's default and ours, for the buggy file b11 in hands-on 3 (the LLM's first attempt).
Cap the rounds: each round costs time and tokens; the loop on the previous slide stops after 3.
Deletion: the diet shape has no sh:minCount, so removing the whole suitableForDiet line clears the error, and schema:VeganDiet goes with it. The right fix removes only schema:PescatarianDiet. Compare the file before and after each repair.
Click: the prompt we send, with the report pasted in (src/hands-on/h2-validate/prompt-fix.md).
-->
