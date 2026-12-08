// Assemble docs/index.html: the template src/rete/lab.html with the rete engine, the class room client,
// the recipe graph, the course queries, the starters and prompts of the hands-on and a world outline inlined,
// so the page works from any host or from disk.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { buildSync } from 'esbuild'
import { feature } from 'topojson-client'

const root = new URL('../..', import.meta.url).pathname
const read = (...parts) => readFileSync(join(root, ...parts), 'utf8')
const mod = (...parts) => readFileSync(join(root, 'node_modules', ...parts), 'utf8')

const engine = mod('rete-graph/dist/rete-graph.min.js')
const { version } = JSON.parse(mod('rete-graph/package.json'))

// The class room client (src/room/client) with Yjs and y-websocket, as one script that sets `labRoom`.
// It opens a connection only when someone joins a room.
const roomClient = buildSync({
  entryPoints: [join(root, 'src/room/client/room.mjs')],
  bundle: true,
  format: 'iife',
  globalName: 'labRoom',
  platform: 'browser',
  target: 'es2022',
  minify: true,
  write: false,
}).outputFiles[0].text
// The room server the lab offers; ROOM_SERVER overrides it, and #server= in the lab's address does too.
// Empty until the Hugging Face Space exists: the join dialog then asks for the server address.
const roomServer = process.env.ROOM_SERVER ?? ''

const prefixes = Object.fromEntries([...read('src/data/prefixes.ttl').matchAll(/@prefix (\w+):\s*<([^>]+)>/g)].map((m) => [m[1], m[2]]))

// The worksheet queries, minus the ones that need the network; q20 opens on the map.
const dir = 'src/hands-on/h3-query/queries'
const examples = readdirSync(join(root, dir)).filter((f) => f.endsWith('.rq')).sort().flatMap((file) => {
  const text = read(dir, file)
  if (/^# online: true/m.test(text)) return []
  const [first, ...rest] = text.split('\n')
  const query = rest.filter((line) => !/^# #(end)?region/.test(line)).join('\n').trim()
  const id = file.slice(0, 3)
  return [{ id, title: first.replace(/^# q\d+ · /, ''), query: `${first}\n${query}\n`, ...(id === 'q20' ? { view: 'map' } : {}) }]
})
const mapExample = examples.find((e) => e.id === 'q20').query

// Land outline as one SVG path in an equirectangular projection: x = longitude, y = -latitude.
const topology = JSON.parse(mod('world-atlas/land-110m.json'))
const land = feature(topology, topology.objects.land)
// A ring that crosses the antimeridian is cut there, so that closing each piece runs along the map edge
// instead of across the map; the one ring around the pole (Antarctica) is closed along the bottom edge.
const pieces = (ring) => {
  const pts = ring.slice(0, -1) // drop the repeated closing point
  const jumps = pts.map((p, i) => i).filter((i) => Math.abs(pts[i][0] - pts[(i + pts.length - 1) % pts.length][0]) > 180)
  if (!jumps.length) return [pts]
  const turned = [...pts.slice(jumps[0]), ...pts.slice(0, jumps[0])]
  if (jumps.length === 1) {
    const pole = turned[0][1] < 0 ? -90 : 90
    return [[...turned, [turned.at(-1)[0], pole], [turned[0][0], pole]]]
  }
  const out = [[]]
  turned.forEach((p, i) => {
    if (i && Math.abs(p[0] - turned[i - 1][0]) > 180) out.push([])
    out.at(-1).push(p)
  })
  return out
}
const world = land.features.flatMap((f) => (f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates))
  .flat()
  .flatMap(pieces)
  .map((pts) => `M${pts.map(([lon, lat]) => `${+lon.toFixed(1)},${+(-lat).toFixed(1)}`).join('L')}Z`)
  .join('')

const starterTurtle = `@prefix schema: <https://schema.org/> .
@prefix xsd:    <http://www.w3.org/2001/XMLSchema#> .
@prefix rec:    <${prefixes.rec}> .
@prefix recipe: <${prefixes.recipe}> .
@prefix food:   <${prefixes.food}> .
@prefix cuisine: <${prefixes.cuisine}> .
@prefix course: <${prefixes.course}> .

# Your own recipe. Edit it: the graph is rebuilt as you type.
recipe:tomato-salad a schema:Recipe ;
    schema:name "Tomato salad"@en, "Tomatensalat"@de ;
    schema:totalTime "PT10M"^^xsd:dayTimeDuration ;
    rec:cuisine cuisine:italian ;
    rec:course course:starter ;
    schema:suitableForDiet schema:VeganDiet ;
    rec:hasIngredient food:tomato, food:olive-oil, food:basil, food:salt .
`
const starterJsonld = `${JSON.stringify({
  '@context': {
    schema: 'https://schema.org/',
    rec: prefixes.rec,
    food: prefixes.food,
    name: { '@id': 'schema:name', '@language': 'en' },
    totalTime: { '@id': 'schema:totalTime', '@type': 'http://www.w3.org/2001/XMLSchema#dayTimeDuration' },
    ingredients: { '@id': 'rec:hasIngredient', '@type': '@id' },
  },
  '@id': `${prefixes.recipe}tomato-salad`,
  '@type': 'schema:Recipe',
  name: 'Tomato salad',
  totalTime: 'PT10M',
  ingredients: ['food:tomato', 'food:olive-oil', 'food:basil', 'food:salt'],
}, null, 2)}\n`

// The starters behind the Hands-on 1 and Hands-on 2 buttons of Create KG.
const handsOn1 = `@prefix ex:     <http://example.org/> .
@prefix schema: <https://schema.org/> .
@prefix wd:     <${prefixes.wd}> .
@prefix xsd:    <http://www.w3.org/2001/XMLSchema#> .

# Hands-on 1: write these sentences as triples.
# 1. Robin is a data engineer who loves apples,
#    especially Fuji.
# 2. Fuji apples are grown in Spain and France,
#    both countries in Europe.
# 3. Robin teaches an RDF course in Zurich on
#    12 March 2025.

# Example: "Rösti comes from Switzerland."
ex:rosti ex:comesFrom ex:switzerland .
`
const handsOn2 = read('src/hands-on/h1-model/starter.ttl')

// The prompts of hands-on 3, shown in the Guide. The 1-day prompt lists the IRIs an LLM may use.
const h2 = 'src/hands-on/h2-validate'
const iris = (file, prefix, type) =>
  [...read('src/data', file).matchAll(new RegExp(`^(${prefix}:[\\w-]+) +a ${type}[ ;]`, 'gm'))].map((m) => m[1]).join(', ')
const promptGenerate = read(h2, 'prompt-generate.md')
  .replace('{{cuisines}}', iris('ontology/enumerations.ttl', 'cuisine', 'skos:Concept'))
  .replace('{{courses}}', iris('ontology/enumerations.ttl', 'course', 'skos:Concept'))
  .replace('{{people}}', iris('instances.ttl', 'person', 'schema:Person'))
  .replace('{{foods}}', iris('instances.ttl', 'food', 'rec:\\w+'))
  .replace('{{recipes}}', iris('instances.ttl', 'recipe', 'schema:Recipe'))
if (/\{\{\w+\}\}/.test(promptGenerate)) throw new Error(`${h2}/prompt-generate.md has a placeholder build-lab.mjs does not fill`)
const promptOwnModel = read(h2, 'prompt-own-model.md')
const promptFix = read(h2, 'prompt-fix.md')

// Validate KG: the course shapes, a short shape to start from, and the files that are broken on purpose.
// A file is left out when its expected result needs sh:not on the values of a path (the diet rules, sh:or
// in expected.tsv), which rete 0.7.8 does not report.
const noRegions = (text) => text.split('\n').filter((line) => !/^# #(end)?region/.test(line)).join('\n') // slide markers
const shapes = noRegions(read('src/data/ontology/shapes.ttl'))
const expected = read(h2, 'expected.tsv').trim().split('\n').slice(1).map((line) => line.split('\t'))
const buggy = readdirSync(join(root, h2, 'buggy')).filter((f) => f.endsWith('.ttl')).sort().flatMap((file) => {
  const rows = expected.filter((row) => row[0] === file)
  if (!rows.length || rows.some((row) => row[5] === 'sh:OrConstraintComponent')) return []
  // one bug: its description; several (the LLM's first attempt): the file's own name
  const bugs = new Set(rows.map((row) => row[1]))
  const title = bugs.size === 1 ? rows[0][1] : file.slice(4, -4).replaceAll('-', ' ')
  return [{ id: file.slice(0, 3), file, title, expected: rows.length, ttl: read(h2, 'buggy', file) }]
})
const smallShapes = `@prefix sh:     <http://www.w3.org/ns/shacl#> .
@prefix xsd:    <http://www.w3.org/2001/XMLSchema#> .
@prefix schema: <https://schema.org/> .
@prefix ex:     <https://example.org/shapes#> .

# Every recipe has a name and exactly one total time, written as a duration.
ex:RecipeShape a sh:NodeShape ;
    sh:targetClass schema:Recipe ;
    sh:property [
        sh:path schema:name ;
        sh:minCount 1 ;
        sh:message "A recipe needs a name."@en ;
    ] ;
    sh:property [
        sh:path schema:totalTime ;
        sh:minCount 1 ;
        sh:maxCount 1 ;
        sh:datatype xsd:dayTimeDuration ;
        sh:message "A recipe needs one total time, e.g. \\"PT30M\\"^^xsd:dayTimeDuration."@en ;
    ] .
`

// Create KG: the whole course graph as Turtle, from the same files as recipes.rete, to read or start from.
const courseTurtle = ['ontology/ontology.ttl', 'ontology/enumerations.ttl', 'instances.ttl']
  .map((file) => `# ==== ${file} ====\n\n${noRegions(read('src/data', file)).trim()}\n`)
  .join('\n')

const data = {
  shapes,
  courseTurtle,
  smallShapes,
  buggy,
  version,
  prefixes,
  examples,
  mapExample,
  world,
  starterTurtle,
  starterJsonld,
  handsOn1,
  handsOn2,
  promptOwnModel,
  promptFix,
  promptGenerate,
  kgName: 'Recipes',
  roomServer,
  kg: readFileSync(join(root, 'docs/data/recipes.rete')).toString('base64'),
}

// Function replacements: the engine and the data contain `$` sequences that String.replace would expand.
const html = read('src/rete/lab.html')
  .replace('__LAB_DATA__', () => JSON.stringify(data).replace(/</g, '\\u003c'))
  .replace('__RETE_ENGINE__', () => engine.replace(/<\/script/gi, '<\\/script'))
  .replace('__ROOM_CLIENT__', () => roomClient.replace(/<\/script/gi, '<\\/script'))
writeFileSync(join(root, 'docs/index.html'), html)
console.log(`docs/index.html: ${(html.length / 1048576).toFixed(1)} MB, rete-graph ${version}, room client ${(roomClient.length / 1024).toFixed(0)} KB, ${examples.length} queries, ${buggy.length} broken files, world outline ${(world.length / 1024).toFixed(0)} KB`)
