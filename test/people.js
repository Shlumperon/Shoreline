// Signs this browser in as one of the made-up people of the test server, then opens the app. Not part of the app.
const BASE = 'https://ealuqkmrchdipehannbt.supabase.co', PUBLIC = 'sb_publishable_qyH8E9e6ZRPFveP1f9fRFw_4JoEPAuv'
const PEOPLE = [
  ['a', 'Alon', 'Owns catches, places and sessions at every privacy level. Blocked D.'], ['b', 'Benny', 'In the same group as A.'], ['c', 'Carmel', 'A stranger to A, in no group.'],
  ['d', 'Dana', 'Blocked by A, and in the same group.'], ['e', 'Eitan', 'Leads that group.'], ['f', 'Fadi', 'Manager of that group.'], ['g', 'Gili', 'Moderator.'], ['h', 'Hadar', 'Suspended.'],
  ['i', 'no name yet', 'A brand-new account.'], ['j', 'Jonah', '50 groups, 1,000 sessions, 4,990 catches, 300 saved places.'], ['k', 'Keren', 'Leads the group of 200 members.'], ['l', 'Lior', 'Ordinary account.'], ['m', 'Matan', 'Ordinary account.'],
]
const $ = (id) => document.getElementById(id), say = (t) => { $('now').textContent = t }
const box = $('key')
try { box.value = sessionStorage.getItem('testkey') ?? '' } catch { /* private mode */ }
const read = () => { try { return JSON.parse(localStorage.getItem('shoreline-auth') ?? 'null') } catch { return null } }
const whoNow = () => { const m = read()?.user?.email?.split('@')[0]; say(m ? `Signed in here: ${m.toUpperCase()}` : 'Nobody is signed in here.') }

async function ask(body) {
  const r = await fetch(`${BASE}/functions/v1/testkit`, { method: 'POST', headers: { 'content-type': 'application/json', 'x-test-key': box.value.trim() }, body: JSON.stringify(body) })
  const j = await r.json().catch(() => ({}))
  if (!r.ok) throw new Error(j.message === 'wrong_key' ? 'The test key is wrong.' : j.message === 'slow_down' ? 'Too many sign-ins. Wait five minutes.' : `The server answered ${r.status} ${j.message ?? ''}`)
  try { sessionStorage.setItem('testkey', box.value.trim()) } catch { /* private mode */ }
  return j
}
async function out() {
  const t = read()?.access_token
  if (t) await fetch(`${BASE}/auth/v1/logout?scope=local`, { method: 'POST', headers: { apikey: PUBLIC, authorization: `Bearer ${t}` } }).catch(() => {})
  for (const k of ['shoreline-auth', 'shoreline-me']) localStorage.removeItem(k)
}
async function busy(what, fn) {
  const all = document.querySelectorAll('button')
  all.forEach((b) => { b.disabled = true }); say(what)
  try { await fn() } catch (e) { say(e instanceof TypeError ? 'The server cannot be reached.' : e.message) } finally { all.forEach((b) => { b.disabled = false }) }
}
for (const [id, name, role] of PEOPLE) {
  const b = document.createElement('button'), s = document.createElement('span')
  b.textContent = `${id.toUpperCase()} · ${name}`; s.textContent = role; b.append(s)
  b.addEventListener('click', () => busy(`Signing in as ${id.toUpperCase()}…`, async () => {
    const s = await ask({ do: 'sign_in', who: id })
    await out()
    localStorage.setItem('shoreline-auth', JSON.stringify(s))
    location.href = './'
  }))
  $('people').append(b)
}
$('guest').addEventListener('click', () => busy('Signing out…', async () => { await out(); whoNow() }))
$('long').addEventListener('click', () => {
  const owner = read()?.user?.id
  if (!owner) return say('Sign in as somebody first.')
  if (localStorage.getItem('shoreline-live')) return say('A session is already running in this browser.')
  const kinds = ['white', 'gilthead', 'bass', 'bogue', 'dentex', 'corb'], from = Date.now() - 4 * 36e5, lat = 32.0880, lng = 34.7680
  const catches = Array.from({ length: 99 }, (_, i) => ({ key: crypto.randomUUID(), id: null, species_id: kinds[i % kinds.length], lure_id: null, length_cm: 15 + i % 30, weight_g: null, about: null, released: false, at: new Date(from + (i + 1) * 14e4).toISOString(), pics: [] }))
  localStorage.setItem('shoreline-live', JSON.stringify({ key: crypto.randomUUID(), id: null, owner, state: 'wait', why: null, started: new Date(from).toISOString(), ended: new Date().toISOString(), kind: 'point', lat, lng, name: 'תל אביב',
    about: null, visibility: 'private', showPlace: false, catches, pics: [], gone: [], gonePics: [], touched: Date.now(), yes: 0, from: [lat, lng] }))
  location.href = './'
})
let sure = false
$('reset').addEventListener('click', () => {
  if (!sure) { sure = true; $('reset').textContent = 'Press again to delete everything and start over'; setTimeout(() => { sure = false; $('reset').textContent = 'Reset the data' }, 6000); return }
  void busy('Filling in the data again. This takes up to a minute…', async () => { const n = await ask({ do: 'reset' }); await out(); say(`Done: ${n.people} people, ${n.catches} catches, ${n.photos} photos. Nobody is signed in here.`) })
})
whoNow()
