---
minutes: 4
---

# Hands-on 1 · Sentences to triples

> Robin is a data engineer who loves apples, especially Fuji.
>
> Fuji apples are grown in Spain and France, both countries in Europe.
>
> Robin teaches an RDF course in Zurich on 12 March 2025.

<div class="mini-example">Example: "Rösti comes from Switzerland." <Triple s="Rösti" p="comes from" o="Switzerland" /></div>

<div class="exercise-meta">
  <span><b>Pairs · 4 min</b> · <b>RETE lab</b> at sdsc-ordes.github.io/rdf-training/lab<br />Create KG → <b>Hands-on 1</b> under Start from: write your triples below the example</span>
</div>

<div v-click class="sdsc-takeaway"><b>New sentence:</b> Robin also likes pears, grown in Valais. What changes in your triples? What would change in a traditional relational database?</div>

<!--
First time in the lab: everyone opens sdsc-ordes.github.io/rdf-training/lab, Create KG, Hands-on 1. The starter holds the prefixes, the three sentences as comments and the Rösti triple; the drawing grows as they type.
Reveal the new sentence after about 3 minutes.
Longer formats: let half the pairs design database tables instead of triples, then reveal the new sentence.
Table designs typically break twice: a favourite_food column can't hold a second food,
and a grown_in table that points to countries can't hold a canton.
Debrief: Is "Fuji" a thing or a value? Is "loves" the same relation as "favourite"?
How do you write the date so a computer can compare it?
-->

---
minutes: 2
---

# One possible answer

<div class="answer-triples">
<Triple s="Robin" p="job title" o="data engineer" literal />
<Triple s="Robin" p="loves" o="apples" />
<Triple s="Robin" p="loves" o="Fuji apples" />
<Triple s="Fuji apples" p="grown in" o="Spain" />
<Triple s="Fuji apples" p="grown in" o="France" />
<Triple s="Spain" p="is in" o="Europe" />
<Triple s="France" p="is in" o="Europe" />
<Triple s="RDF course" p="taught by" o="Robin" />
<Triple s="RDF course" p="takes place in" o="Zurich" />
<Triple s="RDF course" p="starts on" o="12 March 2025" literal />
</div>

<!--
The answer in plain words first: ten triples. Pills are things, dashed boxes are values.
Ask: which objects did you make a thing, and which a value? Is "Fuji apples" a thing? Is "data engineer"?
Things can be the subject of more triples (Spain is in Europe); values cannot. That is the test.
Next slide: the same answer in Turtle, with names from schema.org and Wikidata.
-->

---

# The same answer in Turtle

```turtle
@prefix ex: <http://example.org/> .

person:robin a schema:Person ;
    schema:jobTitle "Data engineer"@en ;
    ex:likes food:apple, food:fuji-apple .

food:fuji-apple rec:grownIn wd:Q29, wd:Q142 .    # Spain, France
wd:Q29 schema:containedInPlace wd:Q46 .          # Spain is in Europe
wd:Q142 schema:containedInPlace wd:Q46 .

ex:rdf-course a schema:Course ;
    schema:instructor person:robin ;
    schema:location wd:Q72 ;                      # Zurich
    schema:startDate "2025-03-12"^^xsd:date .
```

<div v-click class="popup side-quest">

<b>Side quest</b>

Link the two foods with <code>rdfs:subClassOf</code> and drop <code>food:apple</code> from the likes list:

```turtle
food:fuji-apple rdfs:subClassOf food:apple .
food:apple rdfs:subClassOf rec:Fruit .
```

Which fruits does Robin like?

```sparql
PREFIX ex: <http://example.org/>
SELECT ?food WHERE {
  person:robin ex:likes ?food .
  ?food rdfs:subClassOf* rec:Fruit .
}
```

Answer: <code>food:fuji-apple</code>, two subclass steps below <code>rec:Fruit</code>.

</div>

<!--
No single right answer. Note what we reused (schema.org, Wikidata) and what we invented (ex:likes).
Side quest (click): rdfs:subClassOf* follows the hierarchy any number of steps, so the same query also finds pears or lemons once they sit under rec:Fruit.
Discussion point: liking Fuji apples does not mean liking every apple. Keep ex:likes food:apple if the sentence ("loves apples") matters.
In the course graph food:fuji-apple is one food item typed rec:Fruit, so the hands-on queries use a/rdfs:subClassOf*. Both readings work: a variety can be a class of apples or a single food item.
-->
