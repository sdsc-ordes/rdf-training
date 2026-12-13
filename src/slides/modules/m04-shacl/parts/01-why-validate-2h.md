---
layout: two-cols-header
class: code-small
minutes: 4
---

# Open world, closed world

A recipe has no total time. Is that a problem?

::left::

## Ontology (RDFS, OWL)

*Open world*: the time may be stated somewhere else. Missing means **unknown**.

Good for describing and inferring.

<div class="world-example">
<img class="comic" src="/img/this-is-fine-2.jpg" alt="Comic panel: a dog in a burning room smiles and says: this is fine" />

```turtle
@prefix ex: <http://example.org/> .
# rule: a town has at most one official language
ex:biel-bienne a ex:Town ;
    ex:officialLanguage ex:german, ex:french .
# inferred: ex:german owl:sameAs ex:french
```

</div>

::right::

## Shapes (SHACL)

*Closed world*: judge only the data in front of you. Missing means **error**.

Good for checking your data or model before you use it.

<div class="world-example">

```turtle
@prefix ex: <http://example.org/> .
# shape: sh:maxCount 1 on ex:officialLanguage
ex:biel-bienne a ex:Town ;
    ex:officialLanguage ex:german, ex:french .
# report: sh:Violation, more than 1 value
```

</div>

::bottom::

<p class="fine">Sources: W3C SHACL · W3C OWL 2 Overview · Green 2013</p>

<!--
Data arrives from people, scripts and now LLMs. SHACL (W3C, 2017) checks it; shapes are RDF too.
The 2 h version of "Open world: this is fine" and "Closed world: SHACL reports it" in the full day.
Biel/Bienne is officially bilingual, German and French, and the rule allows one language.
OWL raises no error: with no unique name assumption, the reasoner concludes that German and French are the same language under two IRIs (owlrl, OWL 2 RL rule cls-maxc2).
SHACL judges only the data in front of it and reports a violation (pySHACL). Here the rule is what is wrong: a violation is a prompt to check the data or the rule.
-->
