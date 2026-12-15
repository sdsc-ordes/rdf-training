// Drive docs/index.html in a browser, opened from disk: the four hands-on tabs on one data file, every course query
// against its snapshot, validation with the course shapes, then a teacher and three people at two tables in one
// class room through the room server (src/room/server, its packages installed with `just room-setup`).
// With --shots, also write the screenshots in docs/img/.
import { spawn } from 'node:child_process'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright-chromium'

const root = new URL('../..', import.meta.url).pathname
const pageUrl = pathToFileURL(join(root, 'docs/index.html')).href
const shots = process.argv.includes('--shots')
const expectedDir = join(root, 'src/hands-on/h3-query/expected')

let failures = 0
const check = (ok, label, detail = '') => {
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${label}${ok ? '' : `\n     ${detail}`}`)
  if (!ok) failures++
}

const executablePath = process.env.SLIDEV_CHROMIUM || undefined
const browser = await chromium.launch({ executablePath }).catch(() => chromium.launch({ channel: 'chrome' }))
const errors = []
const sockets = []
// A fresh browser profile: its own local storage, as a new participant has.
async function fresh(label) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 860 } })
  const p = await context.newPage()
  p.on('pageerror', (e) => errors.push(`${label}: ${e}`))
  p.on('websocket', (ws) => sockets.push(ws.url()))
  return p
}
const until = (p, fn, arg) => p.waitForFunction(fn, arg, { timeout: 15000 })
const status = (p, id) => p.locator(`#${id}-status`).innerText()
const settled = (p, id, kind) => until(p, ([i, k]) => document.getElementById(`${i}-status`).classList.contains(k), [id, kind])
const shot = async (p, name) => {
  await p.mouse.move(700, 600)
  if (shots) await p.screenshot({ path: join(root, 'docs/img', `${name}.png`) })
}
const tab = (p, t) => p.locator(`header [data-tab="${t}"]`).first().click()
const block = (p, k) => p.locator(`#steps button[data-block="${k}"]`)
// the editors: f the data, s the shapes, q the query
const has = (p, id, text) => until(p, ([i, t]) => document.getElementById(i).value.includes(t), [id, text])
const lacks = (p, id, text) => until(p, ([i, t]) => !document.getElementById(i).value.includes(t), [id, text])
const fileHas = (p, text) => has(p, 'f', text)
const fileLacks = (p, text) => lacks(p, 'f', text)
const windows = (p) => p.evaluate(() => [...document.querySelectorAll('.win')].filter((w) => w.offsetParent).map((w) => w.id[0]).join(' '))

// --- hands-on 1 and 2: one file, starters, the drawing -------------------------
const page = await fresh('lab')
await page.goto(pageUrl)
await settled(page, 'f', 'ok')
check(await page.evaluate(() => [...document.querySelectorAll('img, link[href], script[src]')].length) === 0, 'the page loads no other file')
check((await page.locator('header [data-tab="1"][aria-current]').count()) === 1 && (await page.locator('#f').inputValue()).includes('# Hands-on 1'), 'a first visit opens Hands-on 1 with its starter in the file')
check((await status(page, 'f')).includes('1 triple') && (await page.locator('#out svg line').count()) === 1, 'and draws its one example triple', await status(page, 'f'))
check((await windows(page)) === 'f', 'Hands-on 1 has one window, the file', await windows(page))
check(await page.locator('#steps button[data-starter="1"]').isDisabled(), 'Insert the starter is off while the starter is in the file')
await shot(page, 'lab-hands-on-1')

const own = await page.locator('#f').inputValue()
await page.locator('#f').fill(`${own}\nex:a ex:b`)
await settled(page, 'f', 'err')
check((await status(page, 'f')).includes('not valid Turtle') && (await page.locator('#f-ed .gutter .bad').count()) === 1, 'broken Turtle is reported while typing, its line marked in the gutter', await status(page, 'f'))
await page.locator('#f').fill(own)
await settled(page, 'f', 'ok')

await tab(page, '2')
await page.locator('#steps button[data-starter="2"]').click()
await fileHas(page, '# Hands-on 2')
const both = await page.locator('#f').inputValue()
check(both.includes('# Hands-on 1') && both.includes('rdfs:Class'), 'Hands-on 2 adds its starter to the same file', await status(page, 'f'))
await page.locator('#views [data-view=classes]').click()
check((await page.locator('#out .byclass section').count()) >= 1, 'By class groups the triples by class')
await page.locator('#views [data-view=graph]').click()
await shot(page, 'lab-hands-on-2')

// --- hands-on 3: the data in one window, the shapes in another ----------------
await tab(page, '3')
check((await windows(page)) === 'f s' && (await page.locator('#ed-title').innerText()) === 'Data' && (await page.locator('#f').inputValue()) === both, 'Hands-on 3 shows the data of hands-on 1 and 2 and a window for the shapes', await windows(page))
check(await page.locator('#validate').isVisible() && await page.locator('#views').isHidden(), 'Hands-on 3 shows Validate and no view switch')
await page.locator('#validate').click()
await until(page, () => /shapes window has no shapes yet/.test(document.getElementById('out').textContent))
check(true, 'Validate without shapes says so')
const shape = 'ex:S a sh:NodeShape ; sh:targetClass ex:T .'
await page.locator('#f').fill(`${both}\n@prefix sh: <http://www.w3.org/ns/shacl#> .\n${shape}\n`)
await page.locator('#validate').click()
await until(page, () => /move them to the shapes window/.test(document.getElementById('out').textContent))
check(true, 'and shapes pasted in the data window are pointed to the shapes window')
await page.locator('#f').fill(both)
await page.locator('#prefixes-s').click()
const declared = await page.locator('#s').inputValue()
check(declared.includes('@prefix sh: ') && declared.includes('@prefix ex: '), '+ prefixes gives the shapes sh: and the prefixes of the data', declared)
await page.locator('#s').fill(`${declared}${shape}\nex:broken`)
await settled(page, 's', 'err')
check((await page.locator('#s-ed .gutter .bad').count()) === 1 && (await page.locator('#f-status.ok').count()) === 1, 'a mistake in the shapes is reported in their window and leaves the data valid', await status(page, 's'))
await page.locator('#validate').click()
await until(page, () => /shapes are not valid Turtle/.test(document.getElementById('out').textContent))
check(true, 'and Validate says the shapes need fixing')
await page.locator('#s').fill('')
await block(page, 'recipes').click()
await block(page, 'shapes').click()
await until(page, () => [...document.querySelectorAll('#steps button[data-block]')].filter((b) => b.textContent.startsWith('Remove')).length === 2)
check((await block(page, 'recipes').innerText()) === 'Remove the example recipes' && (await block(page, 'shapes').innerText()) === 'Remove the course shapes', 'the block buttons turn into Remove once their block is there')
check(!(await page.locator('#f').inputValue()).includes('sh:NodeShape') && (await page.locator('#s').inputValue()).includes('course shapes: start'), 'the recipes go into the data, the course shapes into the shapes')
await page.locator('#validate').click()
await until(page, () => document.querySelectorAll('#out .report li').length > 0)
const report = await page.locator('#out .report').innerText()
check((await page.locator('#res-label').innerText()).includes('1 node breaks the shapes') && report.includes('recipe:tomato-salad'), 'the hands-on 2 recipe breaks the course shapes', await page.locator('#res-label').innerText())
check(report.includes('Use exactly one totalTime') && !report.includes('Genau'), 'the report takes the English message of a shape')
check(await page.locator('#copy-report').isVisible(), 'and the report can be copied for the LLM')
await page.locator('#out .report li.jump').first().click()
check((await page.locator('#s-ed pre .band').count()) >= 1 && await page.evaluate(() => document.activeElement.id) === 's', 'a result shows its shape in the shapes window')
await shot(page, 'lab-validate')

// only the example recipes and the course shapes: the course data conforms
await page.locator('#f').fill('')
await block(page, 'recipes').click()
await fileHas(page, 'example recipes: end')
await page.locator('#validate').click()
await until(page, () => document.querySelector('#out .verdict, #out .report'))
check((await page.locator('#out').innerText()).includes('Conforms'), 'the example recipes conform to the course shapes', await page.locator('#res-label').innerText())
await block(page, 'attempt').click()
await fileHas(page, "LLM's first attempt: end")
await page.locator('#validate').click()
await until(page, () => document.querySelectorAll('#out .report li').length > 0)
check(true, 'the LLM\'s first attempt (b11) breaks them', await page.locator('#res-label').innerText())
await block(page, 'attempt').click()
await fileLacks(page, "LLM's first attempt: start")
check(true, 'and its button takes it out again')

// --- hands-on 4: every course query on the file with the example recipes -------
await tab(page, '4')
check((await windows(page)) === 'f q' && await page.locator('#run').isVisible() && (await page.locator('#f').inputValue()).includes('example recipes: start'), 'Hands-on 4 shows the data and a window for the query, with Run', await windows(page))
for (const file of readdirSync(expectedDir).sort()) {
  const id = file.slice(0, 3)
  const tsv = readFileSync(join(expectedDir, file), 'utf8').trim().split('\n')
  await page.locator('#all-queries').selectOption(id)
  await page.locator('#run').click()
  await until(page, () => /ok|err/.test(document.getElementById('q-status').className))
  const text = await status(page, 'q')
  if (tsv[0] === 'ASK' || /^(true|false)$/.test(tsv[tsv.length - 1])) {
    const want = tsv[tsv.length - 1]
    check((await page.locator('#out .bool').innerText()) === want, `${id} answers ${want}`, text)
  } else {
    const rows = await page.locator('#out').evaluate((out) => out.querySelectorAll('tbody tr, .card, circle').length)
    check(rows === tsv.length - 1, `${id} returns ${tsv.length - 1} rows`, `got ${rows}: ${text}`)
  }
}
// edit the data and run at once, before the build that typing starts: the answer is of the new data and stays
await page.locator('#q').fill('ASK { <http://example.org/new> ?p ?o }')
await page.locator('#f').evaluate((ta) => { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length) })
await page.keyboard.insertText('\n<http://example.org/new> a <http://example.org/Thing> .\n')
await page.keyboard.press('Control+Enter')
await settled(page, 'q', 'ok')
await page.waitForTimeout(600) // longer than the 300 ms that typing waits to build
check((await page.locator('#out .bool').innerText()) === 'true' && (await page.locator('#out.stale').count()) === 0 && (await status(page, 'q')).includes('✓'), 'Ctrl+Enter in the data runs the query on what was just typed, and the answer stays', await status(page, 'q'))
await page.locator('#steps button[data-query="q04"]').click()
await page.locator('#views [data-view=table]').click()
await page.locator('#run').click()
await settled(page, 'q', 'ok')
await shot(page, 'lab-table')
const answer = await page.locator('#out').innerText()
await page.locator('#q').fill(`${await page.locator('#q').inputValue()}\n}`)
await page.locator('#run').click()
await settled(page, 'q', 'err')
check((await status(page, 'q')).includes('not valid') && (await page.locator('#out').innerText()) === answer && (await page.locator('#out.stale').count()) === 1, 'a broken query is reported, the last answer stays, dimmed')
await page.locator('#all-queries').selectOption('q07')
await page.locator('#views [data-view=cards]').click()
await page.locator('#run').click()
await settled(page, 'q', 'ok')
check((await page.locator('#out .card').count()) > 0, 'cards view shows one card per row')
await page.locator('#all-queries').selectOption('q20')
await page.locator('#views [data-view=map]').click()
await page.locator('#run').click()
await settled(page, 'q', 'ok')
check((await page.locator('#out svg circle').count()) === 6, 'map view places the six countries')
await shot(page, 'lab-map')
await page.locator('#views [data-view=table]').click()

await block(page, 'recipes').click()
await fileLacks(page, 'example recipes: start')
await page.locator('#steps button[data-query="q04"]').click()
await page.locator('#run').click()
await settled(page, 'q', 'ok')
check((await page.locator('#steps .hint').innerText()).includes('example recipes') && (await page.locator('#out').innerText()).includes('matches nothing'), 'without the example recipes, q04 finds nothing and the steps say why')

await until(page, () => new URLSearchParams(location.hash.slice(1)).get('q')?.includes('q04')) // the address follows the query after 400 ms
await page.reload()
await settled(page, 'f', 'ok')
check((await page.locator('header [data-tab="4"][aria-current]').count()) === 1 && (await page.locator('#s').inputValue()).includes('course shapes: start') && (await page.locator('#q').inputValue()).includes('q04'), 'a reload keeps the shapes, the tab and the query')
// a file written before the shapes had their own window: its course shapes move there
await page.evaluate(() => {
  const shapes = localStorage.getItem('rete-lab-shapes')
  localStorage.removeItem('rete-lab-shapes')
  localStorage.setItem('rete-lab-file', `@prefix ex: <http://example.org/> .\nex:a ex:b ex:c .\n\n${shapes}`)
})
await page.reload()
await settled(page, 's', 'ok')
check((await page.locator('#f').inputValue()) === '@prefix ex: <http://example.org/> .\nex:a ex:b ex:c .\n' && (await page.locator('#s').inputValue()).startsWith('# ---- course shapes: start'), 'a file from an earlier visit gives its course shapes to the shapes window', await page.locator('#f').inputValue())
await tab(page, 'about')
check((await page.locator('#p-generate').innerText()).length > 100 && (await page.locator('#ver').innerText()) !== '', 'About holds the prompts and names the engine version')
await page.context().close()

// --- class room: a teacher, two people at table 3, one at table 5 -------------
check(sockets.length === 0, 'no WebSocket opens until someone joins a room', sockets.join(' '))
const roomPassword = 'tulip anchor'
const startServer = () => {
  const proc = spawn(process.execPath, [join(root, 'src/room/server/main.mjs')], {
    env: { ...process.env, PORT: '0', HOST: '127.0.0.1', ROOM_ORIGINS: 'http://localhost:*', ROOM_ALLOW_FILE: '1', ROOM_PASSWORD: roomPassword },
    stdio: ['ignore', 'pipe', 'inherit'],
  })
  process.on('exit', () => proc.kill())
  const url = new Promise((resolve, reject) => {
    proc.once('exit', (code) => reject(new Error(`the room server stopped (${code}): run just room-setup`)))
    proc.stdout.on('data', (chunk) => {
      const m = /listening on ([\d.]+):(\d+)/.exec(String(chunk))
      if (m) resolve(`ws://${m[1]}:${m[2]}`)
    })
  })
  return { proc, url }
}
const first = startServer()
const roomUrl = await first.url
const online = (p) => until(p, () => document.querySelector('#room-btn .dot.online'))

const teacher = await fresh('teacher')
await teacher.goto(pageUrl)
await teacher.locator('#room-btn').click()
await teacher.locator('#room-make').click()
const roomName = await teacher.locator('#room-name').inputValue()
await teacher.locator('#room-me').fill('Robin')
await teacher.locator('#room-key').fill('wrong')
await teacher.locator('#room-server').fill(roomUrl)
await teacher.locator('#room-teacher').check()
await teacher.locator('#room-join').click()
await until(teacher, () => document.getElementById('room-dlg').open && /password is wrong/.test(document.getElementById('room-err').textContent))
check((await teacher.locator('#room-key').inputValue()) === '', 'a wrong class password asks again, says why and is forgotten')
await teacher.locator('#room-key').fill(roomPassword)
await teacher.evaluate(() => Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async (text) => { window.copied = text } } }))
await teacher.locator('#room-invite').click()
const invite = await teacher.evaluate(() => window.copied)
check(invite.includes(`#room=${roomName}&key=tulip+anchor&server=`), 'Copy invite link gives the class room, the class password and the room server', invite)
await teacher.locator('#room-join').click()
await online(teacher)
check(await teacher.locator('#tab-class').isVisible() && (await teacher.locator('header [data-tab="class"][aria-current]').count()) === 1, 'the teacher joins without a table and lands on the Class tab')
check(!(await teacher.evaluate(() => location.href)).includes('tulip') && (await teacher.evaluate(() => sessionStorage.getItem('rete-lab-room-password'))) === roomPassword, 'the tab keeps the class password and the address never holds it')

async function joinTable(name, table, link = invite) {
  const p = await fresh(name)
  await p.goto(link)
  await p.locator('#room-dlg').waitFor()
  await p.locator('#room-me').fill(name)
  await p.locator('#room-table').fill(table)
  await p.locator('#room-join').click()
  await until(p, (t) => document.getElementById('ed-title').textContent === `Table ${t}'s file`, table)
  return p
}
const ann = await joinTable('Ann', '3')
check(await ann.locator('#room-key').isHidden() && await ann.locator('#room-name').isHidden() && !(await ann.evaluate(() => location.href)).includes('tulip'), 'the invite link asks only for a name and a table, and its password leaves the address at once')
await shot(ann, 'lab-room-join')
const bob = await joinTable('Bob', '3')
check((await ann.locator('#f').inputValue()) === '' && await ann.locator('#tab-class').isHidden(), 'Ann and Bob share table 3\'s file, empty at first; only the teacher has the Class tab')
await ann.locator('#f').click()
await ann.keyboard.type('@prefix ex: <http://example.org/> .\nex:pasta a ex:Recipe .\n')
await fileHas(bob, 'ex:pasta')
check(true, 'what Ann types appears in Bob\'s editor')
await until(ann, () => /Bob/.test(document.getElementById('file-who').textContent))
check(true, 'the editor bar says who shares the file', await ann.locator('#file-who').innerText())
await bob.locator('#f').evaluate((ta) => { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length) })
await bob.keyboard.type('# undo me')
await bob.keyboard.press('Control+z')
await until(ann, () => !document.getElementById('f').value.includes('undo me'))
check((await ann.locator('#f').inputValue()).includes('ex:pasta'), 'undo takes back your own typing in both windows, and keeps the other person\'s')
await tab(ann, '3')
await tab(bob, '3')
check((await ann.locator('#s').inputValue()) === '', 'a table starts without shapes')
await ann.locator('#s').click()
await ann.keyboard.type('@prefix sh: <http://www.w3.org/ns/shacl#> .\n@prefix ex: <http://example.org/> .\nex:S a sh:NodeShape ; sh:targetClass ex:Recipe ; sh:property [ sh:path ex:time ; sh:minCount 1 ] .\n')
await has(bob, 's', 'sh:minCount')
await bob.locator('#validate').click()
await until(bob, () => document.querySelectorAll('#out .report li').length === 1)
check(!(await bob.locator('#f').inputValue()).includes('sh:'), 'the table shares its shapes too, apart from its data: Bob validates with the shapes Ann typed')
const cara = await joinTable('Cara', '5')
await cara.locator('#f').click()
await cara.keyboard.type('@prefix ex: <http://example.org/> .\nex:soup a ex:Recipe .\nex:pasta ex:course ex:main .\n')
await until(teacher, () => /2 tables merged · 3 triples/.test(document.getElementById('res-label').textContent))
check((await teacher.locator('#steps .files li').count()) === 2, 'the teacher merges both tables and lists them', (await teacher.locator('#steps .files').innerText()).replace(/\n/g, ' / '))
await teacher.locator('#steps .files li[data-file="table-5"] button').click()
check((await teacher.locator('#v').inputValue()).includes('ex:soup') && (await teacher.locator('#v').getAttribute('readonly')) !== null, 'clicking a table shows its file, read only')
check((await windows(teacher)) === 'v', 'a table without shapes shows only its data', await windows(teacher))
await teacher.locator('#steps .files li[data-file="table-3"] button').click()
check((await windows(teacher)) === 'v w' && (await teacher.locator('#w').inputValue()).includes('sh:minCount'), 'and a table with shapes shows them in a second window; they are not merged', await windows(teacher))
await shot(teacher, 'lab-class')
await teacher.locator('#steps .files li[data-file="table-5"] input').uncheck()
await until(teacher, () => /1 table merged · 1 triple/.test(document.getElementById('res-label').textContent))
check(true, 'unticking a table leaves it out of the merge')
await ann.locator('#room-btn').click()
await ann.locator('#room-leave').click()
check((await ann.locator('#f').inputValue()).includes('# Hands-on 1'), 'leaving the table brings back your own file')
check((await ann.locator('#s').inputValue()) === '', 'and your own shapes')

// the room server restarts and forgets table 3: Bob's browser kept a copy and puts it back
const bobContext = bob.context()
await bob.close()
first.proc.kill()
const second = startServer()
const bob2 = await bobContext.newPage()
bob2.on('pageerror', (e) => errors.push(`Bob again: ${e}`))
await bob2.goto(invite.replace(encodeURIComponent(roomUrl), encodeURIComponent(await second.url)))
await bob2.locator('#room-dlg').waitFor()
await bob2.locator('#room-me').fill('Bob')
await bob2.locator('#room-table').fill('3')
await bob2.locator('#room-join').click()
await until(bob2, () => document.getElementById('ed-title').textContent === "Table 3's file" && !document.getElementById('restore').hidden)
check((await bob2.locator('#f').inputValue()) === '', 'after a restart, table 3\'s file is empty and Put back is offered')
await bob2.locator('#restore').click()
await fileHas(bob2, 'ex:pasta')
await until(bob2, () => document.getElementById('restore').hidden)
check(true, 'Put back brings this browser\'s copy into the shared file, and goes away')
await tab(bob2, '3')
await bob2.locator('#restore-s').click()
await has(bob2, 's', 'sh:minCount')
await until(bob2, () => document.getElementById('restore-s').hidden)
check(true, 'and the shapes have a Put back of their own')
second.proc.kill()

check(errors.length === 0, 'no uncaught errors in the page', errors.join('\n     '))
await browser.close()
if (failures) {
  console.error(`${failures} check(s) failed`)
  process.exit(1)
}
