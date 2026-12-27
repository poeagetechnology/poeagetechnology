import { useState } from 'react'
import { useLocation } from 'react-router'
import { Search } from 'lucide-react'
import { seo } from '../content/seo'
import products from '../content/products.json'
import { collections } from '../content/collections'
import { useSeo } from '../components/useSeo'
import { Arrow, Breadcrumbs, Button, Faqs, TextLink, trailFor } from '../components/ui'
import ProductExperience from '../components/ProductExperience'
import ThreeDHero from '../components/ThreeDHero'
import { collectionVisuals } from '../content/visuals'
import ProductCard from '../components/ProductCard'
import EnquirySection from '../components/EnquirySection'

function Directory() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const categories = ['All', ...new Set(products.map((p) => p.category))]
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const shown = products.filter((p) => {
    const text = [p.name, p.category, p.industry, p.summary, ...p.features].join(' ').toLowerCase()
    return (category === 'All' || p.category === category) && words.every((w) => text.includes(w))
  })
  return (
    <section className="wrap pb-20" aria-label="Product directory">
      <div className="flex flex-col gap-5 border-y border-line py-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-sm">
          <Search aria-hidden="true" size={19} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search products" placeholder="Search by name, industry or feature" className="field !pl-11" />
        </div>
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {categories.map((c) => <button key={c} type="button" aria-pressed={c === category} onClick={() => setCategory(c)} className={`link-shape-sm min-h-11 cursor-pointer border px-4 text-[0.94rem] font-medium ${c === category ? 'border-brand bg-brand text-white' : 'border-line hover:border-brand'}`}>{c}</button>)}
        </div>
      </div>
      <p role="status" className="mt-6 text-muted">{shown.length} {shown.length === 1 ? 'product' : 'products'} listed</p>
      <ul className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{shown.map((p) => <li key={p.slug}><ProductCard p={p} as="h2" /></li>)}</ul>
      {shown.length === 0 && <div className="py-10"><h2 className="text-2xl font-bold">No listed product matches</h2><p className="mt-2 max-w-xl text-muted">We may still have it. Ask us and we will check the full catalogue.</p><button type="button" className="btn btn-line mt-5" onClick={() => { setQuery(''); setCategory('All') }}>Show all products</button></div>}
      <p className="mt-10 max-w-2xl text-lg">Our wider portfolio has 70+ ready products, and more are added here as their details are published. If you do not see what you need, <a href="#enquire" className="text-link">ask for the full product list</a>.</p>
    </section>
  )
}

export function Component() {
  const path = useLocation().pathname.replace(/\/?$/, '/')
  const meta = seo[path]
  useSeo(meta, path)
  const c = collections[path]
  return (
    <>
      {c.id ? (
        <ThreeDHero path={path} h1={meta.h1} lead={c.lead} visual={collectionVisuals[path]}>
          <Button to="#enquire" variant={collectionVisuals[path][1] === 'dark' ? 'light' : 'primary'}>Request a demo <Arrow /></Button>
          <Button to="/products/" variant={collectionVisuals[path][1] === 'dark' ? 'dark' : 'line'}>See all products</Button>
        </ThreeDHero>
      ) : (
        <div className="wrap pb-12 pt-8">
          <Breadcrumbs trail={trailFor(path)} />
          <h1 className="h-page mt-7 max-w-4xl">{meta.h1}</h1>
          <p className="lead mt-6 max-w-2xl">{c.lead}</p>
        </div>
      )}
      {c.id ? (
        <>
          {c.id !== 'ai-automation' && <section className="wrap py-16"><h2 className="sr-only">Products</h2><ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{products.filter((p) => p.collections.includes(c.id)).map((p) => <li key={p.slug}><ProductCard p={p} /></li>)}</ul></section>}
          <section className="section bg-tint">
            <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.7fr]">
              <h2 className="h-section">{c.h}</h2>
              <dl className="divide-y divide-line border-y border-line">{c.rows.map(([t, d, to]) => <div key={t} className="grid gap-1 py-5 sm:grid-cols-[14rem_1fr] sm:gap-6"><dt className="font-display text-lg font-bold">{to ? <TextLink to={to}>{t}</TextLink> : t}</dt><dd className="text-muted">{d}</dd></div>)}</dl>
            </div>
          </section>
          <Faqs items={c.faqs} />
        </>
      ) : <><Directory /><section className="section border-t border-line bg-linear-to-b from-tint to-white"><ProductExperience /></section></>}
      <EnquirySection title="Request a demonstration" text="Tell us which product you are interested in, your industry and roughly how many people will use it. We will show you a workflow close to yours." service={c.service} submitLabel="Request a demo" />
    </>
  )
}
