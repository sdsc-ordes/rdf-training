// Build the class graph and the class report from the sections of a room. Each section is parsed and
// checked on its own, so one person's typo never breaks the graph or the report of the others.

/** Return "jsonld" for text that starts like JSON ("{" or "["), else "ttl". */
export function sectionFormat(text) {
  return /^\s*[{[]/.test(text) ? 'jsonld' : 'ttl'
}

/** Return the tag of the n-th section: "s" n "x"; no two sections' tagged labels can be equal. */
export const sectionTag = (n) => `s${n}x`

// A literal, an IRI or a blank node label: literals and IRIs are matched so that "_:" inside them is skipped.
const TERM = /"(?:[^"\\]|\\.)*"|<[^>]*>|_:([A-Za-z0-9_](?:[A-Za-z0-9_.-]*[A-Za-z0-9_-])?)/g

/** Prefix every blank node label of N-Quads text with `tag`, leaving literals and IRIs alone. */
export function tagBlankNodes(nq, tag) {
  return nq.replace(TERM, (term, label) => (label === undefined ? term : `_:${tag}${label}`))
}

/** Return the line number an engine error names ("... at line 7 ..."), or null. */
export function errorLine(message) {
  const m = /\bline (\d+)/.exec(message)
  return m ? Number(m[1]) : null
}

const messageOf = (e) => String((e && e.message) || e)
// rete-graph refuses a text without statements (only prefixes or comments); in a section that is a start, not an error.
const NO_STATEMENTS = /no statements parsed/

/**
 * Parse each section alone and join those that parse.
 * `sections` is a list of { id, text }; `engine` is { build(text, format), open(bytes) } (rete-graph).
 * `cache` (a Map, kept by the caller between calls) holds each text's result, so only edited sections
 * are parsed again; entries of texts no longer in `sections` are dropped.
 * Return { nq, statuses }: the N-Quads of all sections that parse, each with its own blank nodes, and
 * per section id { ok: true, triples } or { ok: false, error, line }.
 */
export async function unionSections(sections, engine, cache = new Map()) {
  const statuses = new Map()
  const parts = []
  const used = new Set()
  for (const [n, { id, text }] of sections.entries()) {
    if (!text.trim()) {
      statuses.set(id, { ok: true, triples: 0 })
      continue
    }
    used.add(text)
    let entry = cache.get(text)
    if (!entry) {
      try {
        const graph = await engine.open(await engine.build(text, sectionFormat(text)))
        entry = { ok: true, triples: graph.info().quads, nq: await graph.toNQuads() }
      } catch (e) {
        const error = messageOf(e)
        entry = NO_STATEMENTS.test(error) ? { ok: true, triples: 0, nq: '' } : { ok: false, error, line: errorLine(error) }
      }
      cache.set(text, entry)
    }
    const { nq, ...status } = entry
    statuses.set(id, status)
    if (entry.ok) parts.push(tagBlankNodes(nq, sectionTag(n)))
  }
  for (const text of cache.keys()) if (!used.has(text)) cache.delete(text)
  return { nq: parts.join(''), statuses }
}

const RESULT_FIELDS = ['resultSeverity', 'focusNode', 'resultPath', 'valueNode', 'resultMessage', 'sourceShape', 'sourceConstraintComponent']

/**
 * Validate `graph` against each shapes section on its own and merge the reports.
 * Checking sections apart keeps a broken section out, and keeps shapes of the same IRI in two sections
 * from merging into one shape that neither person wrote. A result that several sections report is listed
 * once, with the names of all of them in `sections`.
 * `sections` is a list of { id, name, text }. Return { conforms, results, statuses }, where each result
 * is the engine's result plus `sections`, and statuses maps section id to { ok, results } or { ok: false, error, line }.
 */
export function validateEach(graph, sections) {
  const statuses = new Map()
  const merged = new Map()
  for (const { id, name, text } of sections) {
    if (!text.trim()) {
      statuses.set(id, { ok: true, results: 0 })
      continue
    }
    let report
    try {
      report = graph.shacl(text)
    } catch (e) {
      statuses.set(id, { ok: false, error: messageOf(e), line: errorLine(messageOf(e)) })
      continue
    }
    statuses.set(id, { ok: true, results: report.results.length })
    for (const result of report.results) {
      const key = JSON.stringify(RESULT_FIELDS.map((f) => result[f] ?? null))
      if (merged.has(key)) merged.get(key).sections.push(name)
      else merged.set(key, { ...result, sections: [name] })
    }
  }
  const results = [...merged.values()]
  return { conforms: results.length === 0, results, statuses }
}
