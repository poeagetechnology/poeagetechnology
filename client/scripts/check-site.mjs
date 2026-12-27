// Checks the built site (client/dist). Run `npm run build` first.
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { articles } from '../src/content/articles.js'
import { articleIndex } from '../src/content/article-index.js'
import { seo } from '../src/content/seo.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const problems = []
const fail = (where, what) => problems.push(`${where}: ${what}`)
const files = readdirSync(dist, { recursive: true }).map((f) => f.replaceAll('\\', '/')).filter((f) => f.endsWith('index.html'))
const pages = new Map(files.map((f) => [`/${f.replace(/index\.html$/, '')}`, readFileSync(join(dist, f), 'utf8')]))
const { redirects } = JSON.parse(readFileSync(join(root, '../vercel.json'), 'utf8'))
const decode = (s) => s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&#x27;/g, "'").replace(/&amp;/g, '&')
const seen = { title: new Map(), description: new Map(), h1: new Map() }
const linked = new Set(['/'])

const checkLink = (from, href) => {
  const [path, hash] = href.split('#')
  const target = path || from
  if (/\.\w+$/.test(target)) return existsSync(join(dist, target)) || fail(from, `missing file ${target}`)
  if (!pages.has(target)) return fail(from, `broken link ${href}`)
  if (target !== from) linked.add(target)
  if (hash && !pages.get(target).includes(`id="${hash}"`)) fail(from, `missing anchor ${href}`)
}

for (const [path, html] of pages) {
  const one = (name, re) => {
    const found = [...html.matchAll(re)].map((m) => decode(m[1].replace(/<[^>]+>/g, '')))
    if (found.length !== 1) return fail(path, `${found.length} ${name} elements`)
    if (seen[name]?.has(found[0])) fail(path, `${name} duplicates ${seen[name].get(found[0])}`)
    seen[name]?.set(found[0], path)
    return found[0]
  }
  const title = one('title', /<title>(.*?)<\/title>/g)
  const description = one('description', /<meta name="description" content="(.*?)">/g)
  one('h1', /<h1[^>]*>(.*?)<\/h1>/gs)
  const canonical = one('canonical', /<link rel="canonical" href="(.*?)">/g)
  if (canonical && new URL(canonical).pathname !== path) fail(path, `canonical is ${canonical}`)
  if (title?.length > 80) fail(path, `title has ${title.length} characters`)
  if (description?.length > 170) fail(path, `description has ${description.length} characters`)
  for (const m of html.matchAll(/<a [^>]*?href="(\/[^"]*|#[^"]*)"/g)) checkLink(path, decode(m[1]))
  for (const m of html.matchAll(/<img ([^>]*)>/g)) {
    // An object still beside a title that says the same thing is decorative: it needs an explicit empty alt. Main images never are.
    const decorative = /src="\/3d\//.test(m[1]) && /alt=""/.test(m[1]) && !/fetchpriority="high"/i.test(m[1])
    if (!decorative && !/alt="[^"]+"/.test(m[1])) fail(path, 'image without alt text')
    const src = m[1].match(/src="([^"]+)"/)[1]
    if (!existsSync(join(dist, src))) fail(path, `missing image ${src}`)
  }
  const levels = [...html.matchAll(/<h([1-6])/g)].map((m) => +m[1])
  const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'))
  ;[...main.matchAll(/<h([1-6])/g)].map((m) => +m[1]).reduce((a, b) => { if (b > a + 1) fail(path, `heading jumps from h${a} to h${b}`); return b }, 0)
  if (!levels.length) fail(path, 'no headings')
  try {
    const graph = JSON.parse(html.match(/application\/ld\+json">(.*?)<\/script>/s)[1])['@graph']
    const text = decode(html)
    for (const q of graph.find((n) => n['@type'] === 'FAQPage')?.mainEntity ?? []) if (!text.includes(q.acceptedAnswer.text)) fail(path, `FAQ data not visible on page: ${q.name}`)
  } catch (e) { fail(path, `structured data: ${e.message}`) }
}

for (const path of Object.keys(seo)) if (!pages.has(path)) fail(path, 'page was not built')
for (const path of pages.keys()) if (!linked.has(path)) fail(path, 'no other page links here')
for (const r of redirects) checkLink('/', r.destination)
const map = [...readFileSync(join(dist, 'sitemap.xml'), 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname)
if (map.length !== pages.size || map.some((p) => !pages.has(p))) fail('sitemap.xml', `lists ${map.length} of ${pages.size} pages`)
if (!existsSync(join(dist, 'og.png'))) fail('og.png', 'missing')
for (const e of articleIndex) {
  const a = articles.find((x) => x.slug === e.slug)
  if (!a || ['title', 'category', 'description'].some((k) => a[k] !== e[k])) fail('article-index.js', `out of date for ${e.slug}`)
}

if (problems.length) { console.error(problems.join('\n')); console.error(`\n${problems.length} problems in ${pages.size} pages`); process.exit(1) }
console.log(`${pages.size} pages checked: titles, descriptions, headings, links, anchors, images, structured data, sitemap and redirects are all fine`)
