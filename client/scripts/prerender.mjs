// Turns the server bundle into one static HTML file per page, plus sitemap.xml, robots.txt and llms.txt.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const site = await import(new URL('../dist-ssr/entry-server.js', import.meta.url))
// The pages are readable without JavaScript, so scripts give way to the stylesheet, fonts and main image.
const template = (await readFile(join(dist, 'index.html'), 'utf8'))
  .replace(/<script type="module"/g, '<script type="module" fetchpriority="low"')
  .replace(/<link rel="modulepreload"/g, '<link rel="modulepreload" fetchpriority="low"')
const page = async (path, meta) => {
  const html = await site.render(path)
  return template.replace('<!--head-->', () => site.head(meta)).replace('<!--app-->', () => html)
}

for (const path of site.paths) {
  const file = join(dist, path, 'index.html')
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, await page(path, path))
}
await writeFile(join(dist, '404.html'), await page('/page-not-found/', null))

const { SITE_URL: U, company: c } = site
await writeFile(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${site.paths.map((p) => `  <url><loc>${U}${p}</loc><lastmod>${site.lastmod(p)}</lastmod></url>`).join('\n')}
</urlset>
`)
await writeFile(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${U}/sitemap.xml\n`)
await writeFile(join(dist, 'llms.txt'), `# ${c.legalName}

> Technology company based in ${c.address.city}, ${c.address.region}, India, founded in ${c.founded}. Works in robotics and automation, AI, enterprise and healthcare software, application development, digital marketing and e-learning.

- Founder and Managing Director: ${c.founder}
- Main office: ${c.address.street}, ${c.address.city}, ${c.address.region} ${c.address.postcode}
- E-office (not a staffed walk-in office): ${c.eOffice}
- Contact: ${c.email}, ${c.phoneDisplay}

## Pages

${site.paths.map((p) => { const m = site.metaFor(p); return `- [${m.crumb}](${U}${p}): ${m.description}` }).join('\n')}
`)
// Windows can hold a new file open for a moment, so retry the clean-up.
await rm(join(root, 'dist-ssr'), { recursive: true, force: true, maxRetries: 10, retryDelay: 100 })
console.log(`Prerendered ${site.paths.length} pages and 404.html`)
