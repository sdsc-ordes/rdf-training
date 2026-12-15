import re

import pytest
from rdflib import RDF, Graph, Namespace

from kgcourse import rdf, shacl

PROMPT = (rdf.HANDS_ON / "h2-validate" / "prompt-generate.md").read_text()
EXAMPLE = PROMPT.split("exactly these prefixes:")[1].split("Rules:")[0].replace("Follow this example exactly:", "")
SCHEMA = Namespace("https://schema.org/")


def test_prompt_example_is_valid():
    g = rdf.kg()
    g.parse(data=EXAMPLE, format="turtle")
    _, results = shacl.validate(g)
    assert results == set()


def test_prompt_example_is_not_in_the_graph():
    # An LLM copies the example; if its IRI were taken, its triples would merge into that recipe.
    example = set(Graph().parse(data=EXAMPLE, format="turtle").subjects(RDF.type, SCHEMA.Recipe))
    assert example and not example & set(rdf.kg().subjects(RDF.type, SCHEMA.Recipe))


def test_prompt_placeholders_are_filled_by_the_lab():
    loader = (rdf.ROOT / "src" / "rete" / "build-lab.mjs").read_text()
    for name in set(re.findall(r"\{\{(\w+)\}\}", PROMPT)):
        assert f".replace('{{{{{name}}}}}'" in loader, name


# Each mistake the prompt lists: its example as the prompt writes it, the edit that puts it in the example recipe,
# and the property the course shapes should report.
MISTAKES = [
    ('schema:totalTime as plain text, such as "45 min"', '"PT45M"^^xsd:dayTimeDuration', '"45 min"', "totalTime"),
    ("no schema:totalTime, or two", '    schema:totalTime "PT45M"^^xsd:dayTimeDuration ;\n', "", "totalTime"),
    (
        "no schema:totalTime, or two",
        '"PT45M"^^xsd:dayTimeDuration',
        '"PT45M"^^xsd:dayTimeDuration, "PT1H"^^xsd:dayTimeDuration',
        "totalTime",
    ),
    ("a schema:name without a language tag", '"Potato soup"@en', '"Potato soup"', "name"),
    ("such as cuisine:spanish", "cuisine:swiss", "cuisine:spanish", "cuisine"),
    ("such as schema:PescatarianDiet", "schema:VegetarianDiet", "schema:PescatarianDiet", "suitableForDiet"),
    ('an ingredient as text, such as "butter"', "food:butter", '"butter"', "hasIngredient"),
    ("such as rec:hasIngredients", "rec:hasIngredient ", "rec:hasIngredients ", "hasIngredient"),
]


@pytest.mark.parametrize(("listed", "right", "wrong", "path"), MISTAKES)
def test_shapes_report_each_mistake_the_prompt_asks_for(listed, right, wrong, path):
    assert listed in PROMPT
    assert EXAMPLE.count(right) == 1
    g = rdf.kg()
    g.parse(data=EXAMPLE.replace(right, wrong), format="turtle")
    _, results = shacl.validate(g)
    assert any("potato-soup" in str(r) and path in str(r) for r in results), results
