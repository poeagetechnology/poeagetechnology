import { renderToString } from 'react-dom/server'
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router'
import { MotionConfig } from 'motion/react'
import { routes } from './routes'
import { SITE_URL, company } from './site'
import { notFoundSeo, seo } from './content/seo'
import { articleSeo, productSeo } from './content/dynamic-seo'
import products from './content/products.json'
import { articles } from './content/articles'
import { articleIndex } from './content/article-index'
import { collections } from './content/collections'
import { roboticsHub, roboticsPages } from './content/robotics'
import { aiPages, billingPage, enterprisePages, healthcarePages } from './content/software'
import { digitalPages } from './content/digital'
import { educationPages } from './content/education'
import { erodeFaqs, homeFaqs } from './content/company'
import { UPDATED } from './content/legal'
import { trailFor } from './components/ui'
import { graph } from './schema'

export { SITE_URL, company, products, articles, articleIndex }

const servicePages = [roboticsHub, ...roboticsPages, ...aiPages, ...enterprisePages, ...healthcarePages, billingPage, ...digitalPages, ...educationPages]
const billing = products.find((p) => p.slug === 'billing-software')
const OG = `${SITE_URL}/og.png`

function describe(path) {
  if (seo[path]) {
    const meta = seo[path]
    const s = servicePages.find((p) => p.path === path)
    const collection = collections[path]
    const listed = collection && products.filter((p) => !collection.id || p.collections.includes(collection.id))
    return {
      path, meta, trail: trailFor(path), service: s?.service,
      faqs: s ? [s.answer, ...s.faqs] : path === '/' ? homeFaqs : path === '/locations/erode/' ? erodeFaqs : collection?.faqs,
      product: path === '/products/billing-software/' ? billing : undefined,
      list: listed?.length ? listed.map((p) => [p.name, `/products/${p.slug}/`]) : path === '/insights/' ? articles.map((a) => [a.title, `/insights/${a.slug}/`]) : undefined,
    }
  }
  const product = products.find((p) => path === `/products/${p.slug}/`)
  if (product) return { path, meta: productSeo(product), product, trail: [['Home', '/'], ['Products', '/products/'], [product.name, path]] }
  const article = articles.find((a) => path === `/insights/${a.slug}/`)
  if (article) return { path, meta: articleSeo(article), article, image: OG, trail: [['Home', '/'], ['Insights', '/insights/'], [article.title, path]] }
}

export const paths = [...Object.keys(seo), ...products.filter((p) => !p.ownPage).map((p) => `/products/${p.slug}/`), ...articles.map((a) => `/insights/${a.slug}/`)]
export const lastmod = (path) => articles.find((a) => path === `/insights/${a.slug}/`)?.updated ?? UPDATED
export const metaFor = (path) => describe(path).meta

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

export function head(path) {
  const d = path ? describe(path) : null
  const meta = d?.meta ?? notFoundSeo
  const tags = [`<title>${esc(meta.title)}</title>`, `<meta name="description" content="${esc(meta.description)}">`]
  if (!d) return [...tags, '<meta name="robots" content="noindex">'].join('\n    ')
  const url = SITE_URL + path
  tags.push(
    `<link rel="canonical" href="${url}">`,
    '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">',
    `<meta property="og:type" content="${d.article ? 'article' : 'website'}">`,
    `<meta property="og:site_name" content="${company.name}">`,
    `<meta property="og:title" content="${esc(meta.title)}">`,
    `<meta property="og:description" content="${esc(meta.description)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${OG}">`, '<meta property="og:image:width" content="1200">', '<meta property="og:image:height" content="630">',
    '<meta property="og:locale" content="en_IN">',
    '<meta name="twitter:card" content="summary_large_image">', '<meta name="twitter:site" content="@PoeageTech">',
  )
  if (d.article) tags.push(`<meta property="article:published_time" content="${d.article.date}">`, `<meta property="article:modified_time" content="${d.article.updated}">`)
  if (import.meta.env.VITE_GOOGLE_SITE_VERIFICATION) tags.push(`<meta name="google-site-verification" content="${esc(import.meta.env.VITE_GOOGLE_SITE_VERIFICATION)}">`)
  tags.push(`<script type="application/ld+json">${JSON.stringify(graph(d)).replace(/</g, '\\u003c')}</script>`)
  return tags.join('\n    ')
}

const handler = createStaticHandler(routes)

export async function render(path) {
  const context = await handler.query(new Request(SITE_URL + path))
  if (context instanceof Response) throw new Error(`${path} redirected`)
  if (context.errors) throw Object.values(context.errors)[0]
  return renderToString(
    <MotionConfig reducedMotion="user">
      <StaticRouterProvider router={createStaticRouter(handler.dataRoutes, context)} context={context} hydrate={false} />
    </MotionConfig>,
  )
}
