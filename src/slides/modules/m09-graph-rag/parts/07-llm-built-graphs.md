---
minutes: 3
---

# A · LLM-built graph

A clustering algorithm groups the LLM-built graph into communities of related entities, and an LLM writes a report on each. Global search answers a question from those reports.

<img class="block mx-auto mt-2 w-[94%]" src="/img/graphrag-global-search.png" alt="Microsoft GraphRAG global search: the user query and conversation history go with shuffled batches of community reports to the LLM, which returns one rated intermediate response per batch; after ranking and filtering, the aggregated intermediate responses give the final response." />

<p class="fine">Sources: Microsoft GraphRAG docs · Edge et al. 2024 · Traag et al. 2019</p>

<!--
The diagram is copied unchanged from the GraphRAG documentation (Global Search page); the repository is MIT-licensed.
Before any question: an LLM extracts entities and relations from text chunks, a clustering algorithm (Leiden) groups the graph into communities at several levels of detail, and an LLM writes a report on each community.
A community is a group of entities with many relations among them and few to the rest of the graph.
Reading the diagram: the community reports are shuffled and split into batches. Map: for each batch, the LLM writes an intermediate response, a list of points, each rated for importance (RIR = rated intermediate responses). Reduce: the top-rated points from all batches are ranked, filtered and aggregated, and the LLM writes the final response from them. ".1" and ".2" are only junction points.
Recipe example: "What dietary problems come up in this cookbook?" One community holds Parmesan, calf rennet and vegetarian; another anchovy, Worcestershire sauce and Caesar dressing. Their reports give the two top points: animal rennet in hard cheeses, fish hidden in sauces. No single passage says this.
Good for "what are the main themes?" over a large pile of text. Costs many LLM calls to build, again when the text changes, and one call per batch of reports for every question.
Which community level the reports come from matters: lower levels give more detailed answers and cost more LLM calls.
For a question about one entity (local search), GraphRAG first finds the nearest entities by vector search and adds their communities, neighbours and source text.
The LLM builds the graph, so the graph is only as good as the extraction: no shapes, no shared IRIs. "Parmigiano-Reggiano" in one passage and "Parmesan" in another become two entities. Extraction and reports are black boxes: another run, or another model, gives a different graph and different reports.
Variants: LightRAG (arXiv 2410.05779) matches keywords against entity and relation vectors instead of communities, and adds new text without a rebuild.
HippoRAG 2 (arXiv 2502.14802) walks the graph with personalised PageRank from the entities that match the question.
GraphRAG: arXiv 2404.16130. Leiden: Traag et al. 2019. Global search: microsoft.github.io/graphrag/query/global_search/
-->
