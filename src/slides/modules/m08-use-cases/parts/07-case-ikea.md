---
minutes: 2
---

# IKEA: accessories for every sofa

<div class="case-shot with-table">
  <div class="ikea-levels">
    <div class="ikea-labels"><span>Blank form</span><span>Filled in by designers</span><span>Products</span></div>
    <img src="/img/ikea-kg-rule.png" alt="IKEA knowledge graph in three layers: about 100 concepts (product attribute, business rule accessory, business rule furniture), about 1,000 categories (cushion, suitable for indoor, cushion for indoors, indoor sofa, with the rule 'cushion for indoors makes it comfortable' indoor sofa), and about 1,000,000 data items such as the SVARTHÖ cushion and the SÖDERHAMN sofa." />
  </div>
  <div class="sdsc-kpis">
    <div class="sdsc-kpi"><b>15,870</b><span>sofa–accessory pairs on IKEA.com, too many to pick by hand</span></div>
    <div class="sdsc-kpi"><b>1 rule</b><span>pairs every indoor cushion with every indoor sofa</span></div>
  </div>
  <table class="compact tight">
    <thead><tr><th></th><th>Statistics on customer behaviour</th><th>Rules from interior designers</th></tr></thead>
    <tbody>
      <tr><td>Data</td><td>shrinks as customers decline cookies</td><td>needs no customer data</td></tr>
      <tr><td>Reason</td><td>none given</td><td>on every link: "makes it comfortable"</td></tr>
      <tr><td>Mistakes</td><td>hard to vet</td><td>experts review each rule</td></tr>
    </tbody>
  </table>
</div>

<p class="fine">Sources: Kari 2023a · Kari 2023b</p>
<p class="fine">Image: Kari 2023a, © Inter IKEA Systems B.V. 2023, CC BY 4.0, cropped, labels on the left added</p>

<!--
Problem: 1,587 sofas with 10 accessories each on IKEA.com, too many pairs to pick by hand (in a store: about 25 sofas with 3 accessories, 75 pairs).
Recommendations came from statistics on what other customers did. Fewer customers accept cookies, so those statistics get less data;
they cannot say why two products go together, and their mistakes are hard to vet.
The labels on the left are ours: green is the blank form of a rule (some accessory, a reason, some furniture), blue the rules designers fill in, black the products.
The picture, top to bottom: about 100 concepts owned by a central ontology team; about 1,000 categories and rules owned by domain experts,
such as "cushion for indoors makes it comfortable: indoor sofa"; about a million product facts generated from source data.
SVARTHÖ is a cushion suitable for indoor use, SÖDERHAMN an indoor sofa, so the graph links them with the rule's reason.
Other rules in the talk: a throw also makes an indoor sofa comfortable, a lint roller helps in caring for it. Tens of rules give hundreds of recommendations for all indoor sofas.
Stack: Turtle files in Git, SHACL checks, a triplestore, and a property graph for path queries.
Kari: once the reason is captured, it can be reused elsewhere, for example in image recognition.
She ended with two open questions: how to make rule writing usable for non-technical experts, and whether LLMs could suggest connections for experts to validate.
She gives no results or metrics.
The graph belongs to Inter IKEA Systems (the franchisor). Kari built it as lead ontologist from 2021, after Zalando. Next target: EU Digital Product Passports.
C. Maignan's talk at Semantic Data Europe 2025, "Bridging physical and digital: the IKEA knowledge graph", covers the same graph.
-->
