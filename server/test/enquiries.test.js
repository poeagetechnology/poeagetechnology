import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { after, before, test } from 'node:test'
import { createApp } from '../src/app.js'
import { services } from '../src/enquiries.js'

const good = { name: 'Test Person', company: '', email: 'test@example.com', phone: '+91 98765 43210', industry: 'Healthcare', service: 'Healthcare Software', message: 'We need a demonstration for two branches.', page: '/contact/', website: '', elapsedMs: 9000 }
let received = []
let outcome = true
let server
let base
before(async () => {
  const app = createApp({ limit: 100, deliver: async (e) => { received.push(e); return outcome } })
  await new Promise((r) => { server = app.listen(0, r) })
  base = `http://localhost:${server.address().port}/api/enquiries`
})
after(() => server.close())
const post = (body, url = base) => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: typeof body === 'string' ? body : JSON.stringify(body) })

test('accepts a valid enquiry and turns empty optional fields into null', async () => {
  received = []
  assert.equal((await post(good)).status, 201)
  assert.equal(received.length, 1)
  assert.equal(received[0].company, null)
  assert.equal('website' in received[0], false)
})

test('names the fields that are invalid', async () => {
  const res = await post({ ...good, email: 'nope', phone: '12', service: 'Unknown' })
  assert.equal(res.status, 400)
  assert.deepEqual((await res.json()).fields.sort(), ['email', 'phone', 'service'])
})

test('rejects line breaks in single-line fields (email header injection)', async () => {
  assert.equal((await post({ ...good, name: 'A\r\nBcc: x@example.com' })).status, 400)
})

test('drops bot submissions silently', async () => {
  received = []
  assert.equal((await post({ ...good, website: 'http://spam.example' })).status, 201)
  assert.equal((await post({ ...good, elapsedMs: 200 })).status, 201)
  assert.equal(received.length, 0)
})

test('reports failure when the enquiry was not stored anywhere', async () => {
  outcome = false
  assert.equal((await post(good)).status, 503)
  outcome = true
})

test('answers malformed JSON with 400', async () => {
  assert.equal((await post('{oops')).status, 400)
})

test('limits repeated submissions', async () => {
  const app = createApp({ limit: 2, deliver: async () => true })
  const s = await new Promise((r) => { const x = app.listen(0, () => r(x)) })
  const url = `http://localhost:${s.address().port}/api/enquiries`
  const codes = []
  for (let i = 0; i < 3; i++) codes.push((await post(good, url)).status)
  s.close()
  assert.deepEqual(codes, [201, 201, 429])
})

test('the website form offers exactly the services the API accepts', () => {
  const src = readFileSync(new URL('../../client/src/site.js', import.meta.url), 'utf8')
  const block = src.split('export const services = [')[1].split(']')[0]
  assert.deepEqual([...block.matchAll(/'([^']+)'/g)].map((m) => m[1]), services)
})
