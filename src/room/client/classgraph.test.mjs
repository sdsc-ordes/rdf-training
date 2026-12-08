// Tests of the class graph with the real engine: sections parsed apart, joined without mixing blank nodes.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import fc from 'fast-check'
import * as rete from 'rete-graph'
import { errorLine, sectionFormat, sectionTag, tagBlankNodes, unionSections, validateEach } from './classgraph.mjs'

const PREFIX = '@prefix ex: <http://example.org/> .\n'
// A section is a list of statements: a plain triple between IRIs, one with a new blank node `[ ex:q "k" ]`,
// or the labelled node `_:x`, which is one node within a section and must stay apart from `_:x` of other sections.
const LABELLED = 'ex:c ex:p _:x . _:x ex:q "k" .'
const statement = fc.oneof(
  fc.tuple(fc.constantFrom('a', 'b'), fc.constantFrom('p', 'r'), fc.constantFrom('o1', 'o2')).map(([s, p, o]) => ({ plain: `ex:${s} ex:${p} ex:${o} .` })),
  fc.constantFrom('a', 'b').map((s) => ({ blank: `ex:${s} ex:p [ ex:q "k _:not a node" ] .` })),
  fc.constant({ blank: LABELLED }),
)
const section = fc.array(statement, { maxLength: 4 })

test('the class graph holds every section: shared IRI triples once, blank nodes apart', async () => {
  await fc.assert(fc.asyncProperty(fc.array(section, { minLength: 1, maxLength: 4 }), async (list) => {
    const sections = list.map((statements, i) => ({ id: `id${i}`, text: PREFIX + statements.map((s) => s.plain ?? s.blank).join('\n') }))
    const { nq, statuses } = await unionSections(sections, rete)
    const union = nq ? (await rete.open(await rete.build(nq, 'nq'))).info().quads : 0
    const plain = new Set(list.flat().filter((s) => s.plain).map((s) => s.plain))
    // each blank node adds a triple to it and one from it; `_:x` counts once per section
    const blank = list.reduce((n, statements) => n + 2 * statements.filter((s) => s.blank && s.blank !== LABELLED).length + (statements.some((s) => s.blank === LABELLED) ? 2 : 0), 0)
    assert.equal(union, plain.size + blank)
    assert.ok([...statuses.values()].every((s) => s.ok))
  }), { numRuns: 40 })
})

test('a broken section is named and left out, the others still make the graph', async () => {
  const sections = [
    { id: 'good', text: `${PREFIX}ex:a ex:p ex:o1 .` },
    { id: 'bad', text: `${PREFIX}ex:a ex:p .` },
    { id: 'empty', text: '  \n' },
    { id: 'json', text: '{"@id": "http://example.org/c", "http://example.org/p": {"@id": "http://example.org/o2"}}' },
  ]
  const { nq, statuses } = await unionSections(sections, rete)
  assert.equal((await rete.open(await rete.build(nq, 'nq'))).info().quads, 2)
  assert.deepEqual(statuses.get('good'), { ok: true, triples: 1 })
  assert.equal(statuses.get('bad').ok, false)
  assert.equal(statuses.get('bad').line, 2)
  assert.deepEqual(statuses.get('empty'), { ok: true, triples: 0 })
  assert.deepEqual(statuses.get('json'), { ok: true, triples: 1 })
})

test('the cache parses a section again only when its text changed', async () => {
  let builds = 0
  const engine = { build: (...a) => { builds++; return rete.build(...a) }, open: rete.open }
  const cache = new Map()
  const one = { id: '1', text: `${PREFIX}ex:a ex:p ex:o1 .` }
  await unionSections([one], engine, cache)
  await unionSections([one], engine, cache)
  assert.equal(builds, 1)
  await unionSections([{ ...one, text: `${one.text}\nex:b ex:p ex:o1 .` }], engine, cache)
  assert.equal(builds, 2)
  assert.equal(cache.size, 1, 'the old text was dropped')
})

test('tagBlankNodes rewrites labels only, never IRIs or literals', () => {
  const nq = '_:b1 <http://x/_:no> "a \\"_:no\\" _:no" .\n<http://x/s> <http://x/p> _:b1 .\n'
  assert.equal(tagBlankNodes(nq, sectionTag(3)), '_:s3xb1 <http://x/_:no> "a \\"_:no\\" _:no" .\n<http://x/s> <http://x/p> _:s3xb1 .\n')
  fc.assert(fc.property(fc.nat(99), fc.nat(99), fc.stringMatching(/^[A-Za-z0-9]{1,4}$/), fc.stringMatching(/^[A-Za-z0-9]{1,4}$/), (m, n, a, b) => {
    fc.pre(m !== n)
    assert.notEqual(tagBlankNodes(`_:${a}`, sectionTag(m)), tagBlankNodes(`_:${b}`, sectionTag(n)))
  }))
})

test('sectionFormat and errorLine read the text and the engine message', () => {
  assert.equal(sectionFormat('  [{"@id": "x"}]'), 'jsonld')
  assert.equal(sectionFormat('@prefix ex: <x> .'), 'ttl')
  assert.equal(errorLine('turtle: Parser error at line 2 column 11: . is not a valid RDF object'), 2)
  assert.equal(errorLine('something else'), null)
})

test('validateEach checks shapes sections apart and lists a shared result once', async () => {
  const graph = await rete.open(await rete.build(`${PREFIX}ex:a ex:p ex:o1 .`, 'ttl'))
  const shape = `@prefix sh: <http://www.w3.org/ns/shacl#> .\n${PREFIX}ex:S a sh:NodeShape ; sh:targetSubjectsOf ex:p ; sh:property [ sh:path ex:r ; sh:minCount 1 ] .`
  const report = validateEach(graph, [
    { id: '1', name: 'alice', text: shape },
    { id: '2', name: 'bob', text: shape.replace('[ sh:path', '[ sh:name "r" ; sh:path') },
    { id: '3', name: 'carla', text: 'not turtle' },
    { id: '4', name: 'dan', text: '' },
  ])
  assert.equal(report.conforms, false)
  assert.equal(report.statuses.get('1').results, 1)
  assert.equal(report.statuses.get('3').ok, false)
  assert.equal(report.statuses.get('3').line, 1)
  const named = report.results.map((r) => r.sections.join(','))
  assert.ok(named.length >= 1 && named.length <= 2)
  assert.ok(named.join(',').includes('alice'))
})
