import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import compression from 'compression'
import express from 'express'
import { rateLimit } from 'express-rate-limit'
import helmet from 'helmet'
import { enquirySchema, looksAutomated } from './enquiries.js'
import { deliver as deliverEnquiry } from './sinks.js'

const root = fileURLToPath(new URL('../..', import.meta.url))

export function createApp({ deliver = deliverEnquiry, limit = 8, dist = join(root, 'client/dist') } = {}) {
  const app = express()
  app.disable('x-powered-by')
  app.set('trust proxy', Number(process.env.TRUST_PROXY ?? 0))
  app.use(compression())

  const api = express.Router()
  api.use(helmet())
  api.get('/health', (_req, res) => res.json({ ok: true }))
  api.post('/enquiries', rateLimit({ windowMs: 15 * 60_000, limit, standardHeaders: 'draft-8', legacyHeaders: false, message: { error: 'too_many_requests' } }), express.json({ limit: '20kb' }), async (req, res) => {
    // Answer bots as if it worked, so they learn nothing.
    if (looksAutomated(req.body)) return res.status(201).json({ ok: true })
    const parsed = enquirySchema.safeParse(req.body)
    if (!parsed.success) return res.status(400).json({ error: 'invalid', fields: [...new Set(parsed.error.issues.map((i) => i.path[0]))] })
    if (!(await deliver(parsed.data))) return res.status(503).json({ error: 'unavailable' })
    res.status(201).json({ ok: true })
  })
  api.use((_req, res) => res.status(404).json({ error: 'not_found' }))
  app.use('/api', api)

  // When Express serves the website too, it uses the redirects and headers in vercel.json, so both hosts behave the same.
  const config = join(root, 'vercel.json')
  if (existsSync(config)) {
    const { redirects, headers } = JSON.parse(readFileSync(config, 'utf8'))
    const moved = new Map(redirects.map((r) => [r.source, r.destination]))
    const everyPage = headers.find((h) => h.source === '/(.*)').headers
    app.use((req, res, next) => {
      everyPage.forEach((h) => res.setHeader(h.key, h.value))
      const to = moved.get(req.path.replace(/(.)\/$/, '$1'))
      return to ? res.redirect(308, to) : next()
    })
    app.use('/assets', express.static(join(dist, 'assets'), { immutable: true, maxAge: '1y', fallthrough: false }))
    app.use(express.static(dist, { maxAge: 0 }))
    // Checked on each request, so the server recovers by itself when it starts during a build.
    app.use((_req, res) => existsSync(join(dist, '404.html')) ? res.status(404).sendFile(join(dist, '404.html')) : res.status(503).type('text').send('The website is being built. Run "npm run build" if this message stays.'))
  }

  app.use((err, _req, res, _next) => {
    const status = err.status ?? 500
    if (status >= 500) console.error(err)
    res.status(status).json({ error: status >= 500 ? 'server_error' : 'bad_request' })
  })
  return app
}
