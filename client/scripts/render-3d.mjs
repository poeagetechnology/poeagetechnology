// Renders the still images in public/3d from the live 3D scenes. Run it after changing a scene:
//   npm run render3d            all images
//   npm run render3d -- robotics icon/bell     only ids that start with these words
// It uses your installed Chrome or Edge (set CHROME_PATH if it is somewhere unusual).
import { existsSync } from 'node:fs'
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import puppeteer from 'puppeteer-core'
import sharp from 'sharp'
import { createServer } from 'vite'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const out = join(root, 'public/3d')
await mkdir(out, { recursive: true })
const chrome = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find((p) => p && existsSync(p))
if (!chrome) throw new Error('Chrome was not found. Set CHROME_PATH.')

const server = await createServer({ root, configFile: join(root, 'vite.config.js'), server: { port: 5199, strictPort: false, hmr: false }, logLevel: 'error' })
await server.listen()
const base = server.resolvedUrls.local[0]
const { stills } = await server.ssrLoadModule('/src/content/visuals.js')
const only = process.argv.slice(2)
const jobs = stills().filter((j) => !only.length || only.some((o) => j.scene.startsWith(o)))
const anchors = {}, failed = []
const browser = await puppeteer.launch({ executablePath: chrome, args: ['--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--hide-scrollbars'] })
const worker = async () => {
  const page = await (await browser.createBrowserContext()).newPage()
  page.on('pageerror', (e) => failed.push(e.message)); page.on('console', (m) => m.type() === 'error' && !m.text().includes('404') && failed.push(m.text().slice(0, 300)))
  await page.setViewport({ width: 1500, height: 1400 }); await page.goto(`${base}studio.html`); await page.waitForFunction('window.shoot', { timeout: 60000 })
  for (let j; (j = jobs.shift());) {
    try {
      const r = await page.evaluate((o) => window.shoot(o), j)
      const png = Buffer.from(r.png.split(',')[1], 'base64')
      await Promise.all(j.files.map(([name, width, quality]) => sharp(png).resize(width).webp({ quality, alphaQuality: 85, effort: 5 }).toFile(join(out, name))))
      if (Object.keys(r.anchors).length) anchors[j.scene] = r.anchors
    } catch (e) { failed.push(`${j.scene}: ${e.message.split('\n')[0]}`) }
  }
}
const total = jobs.length
await Promise.all(Array.from({ length: Math.min(3, total) }, worker))
if (anchors['home/ecosystem']) await writeFile(join(root, 'src/content/home-anchors.json'), JSON.stringify(anchors['home/ecosystem']))
await browser.close(); await server.close()
console.log(`${total} scenes rendered`)
if (failed.length) { console.error([...new Set(failed)].join('\n')); process.exit(1) }
process.exit(0)
