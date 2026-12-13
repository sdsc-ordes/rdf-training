---
minutes: 2
---

# Anatomy of an IRI

<div class="iri-anatomy">
  <p class="iri-line"><code><span class="s1">https://sdsc-ordes.github.io/rdf-training</span><span class="s2">/id/</span><span class="s3">food/</span><span class="s4">fuji-apple</span></code></p>
  <p class="iri-line"><code><span class="s123">food:</span><span class="s4">fuji-apple</span></code><small>the same IRI with the prefix <code>food:</code></small></p>
  <div class="iri-legend">
    <span><i class="s1"></i>a domain that lasts</span>
    <span><i class="s2"></i>data; terms go under <code>/vocab/</code></span>
    <span><i class="s3"></i>kind of thing</span>
    <span><i class="s4"></i>name</span>
  </div>
</div>

<div class="iri-rules style">
  <div>
    <b>Data apart from terms</b>
    <span><code>…/id/food/fuji-apple</code><small>data</small></span>
    <span><code>…/vocab/recipes#Food</code><small>term</small></span>
  </div>
  <div>
    <b>Readable or opaque</b>
    <span><code>food:fuji-apple</code><small>easy to read</small></span>
    <span><code>wd:Q29</code><small>survives renames</small></span>
  </div>
  <div>
    <b>Naming style</b>
    <span><code>rec:Food</code><small>class</small></span>
    <span><code>rec:grownIn</code><small>property</small></span>
  </div>
</div>

<p class="fine">Sources: W3C Cool URIs 2008 · schema.org style guide</p>

<!--
These are choices of style: either option works if the project sticks to it. The rules on the previous slide hold for every project.
The prefix food: stands for everything up to and including food/; food:fuji-apple is the whole IRI.
Data apart from terms: vocabulary and data differ in size, owner and pace of change. This course uses /id/ for data and /vocab/ for terms.
Readable or opaque: a readable IRI is wrong once the name changes; Wikidata's Q-numbers never need to. A middle way: build the IRI from a stable key such as a database ID.
Naming style: classes in TitleCase, properties in lowerCamelCase, singular names (schema.org style guide). Instances in lowercase with hyphens is this course's convention.
-->
