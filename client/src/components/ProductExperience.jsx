import { useState } from 'react'
import products from '../content/products.json'
import InteractiveShowcase from './InteractiveShowcase'
import { Arrow, Button, SectionHead } from './ui'

/** Choose a product and look round it in 3D. */
export default function ProductExperience() {
  const [slug, setSlug] = useState(products[0].slug)
  const p = products.find((x) => x.slug === slug), soon = p.availability === 'In development'
  return (
    <div className="wrap">
      <SectionHead title="Product Experience Centre">Pick a product, then choose a feature to bring it forward.</SectionHead>
      <div role="group" aria-label="Choose a product" className="mt-8 flex flex-wrap gap-2">
        {products.map((x) => <button key={x.slug} type="button" aria-pressed={x.slug === slug} onClick={() => setSlug(x.slug)} className={`link-shape-sm min-h-11 cursor-pointer border px-4 text-[0.94rem] font-medium ${x.slug === slug ? 'border-brand bg-brand text-white' : 'border-line bg-white hover:border-brand'}`}>{x.name}</button>)}
      </div>
      <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1fr_1.35fr]">
        <div aria-live="polite">
          <h3 className="text-3xl font-bold tracking-tight">{p.name}</h3>
          <p className={`mt-2 text-sm font-semibold ${soon ? 'text-[#8a4b00]' : 'text-brand'}`}>{p.availability}</p>
          <p className="mt-4 text-lg text-muted">{p.description}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button to={`/products/${p.slug}/#enquire`}>{soon ? 'Register interest' : 'Request a demo'} <Arrow /></Button>
            <Button to={`/products/${p.slug}/`} variant="line">Product details</Button>
          </div>
        </div>
        <InteractiveShowcase key={slug} p={p} />
      </div>
    </div>
  )
}
