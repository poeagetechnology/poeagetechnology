import { useParams } from 'react-router'
import products from '../content/products.json'
import { productSeo } from '../content/dynamic-seo'
import { useSeo } from '../components/useSeo'
import { Arrow, Breadcrumbs, Button, TextLink } from '../components/ui'
import InteractiveShowcase from '../components/InteractiveShowcase'
import EnquirySection from '../components/EnquirySection'
import { Component as NotFound } from './NotFound'

const serviceFor = { CRM: 'CRM Software', ERP: 'ERP Software', Healthcare: 'Healthcare Software', Education: 'E-Learning & LMS', Billing: 'Billing Software' }

export function Component() {
  const { slug } = useParams()
  const p = products.find((x) => x.slug === slug && !x.ownPage)
  return p ? <Detail key={slug} p={p} /> : <NotFound />
}

function Detail({ p }) {
  const path = `/products/${p.slug}/`
  useSeo(productSeo(p), path)
  const others = products.filter((x) => x.slug !== p.slug && x.collections.some((c) => p.collections.includes(c)))
  return (
    <>
      <div className="bg-linear-to-b from-tint to-white"><div className="wrap grid items-center gap-12 pb-16 pt-8 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <Breadcrumbs trail={[['Home', '/'], ['Products', '/products/'], [p.name, path]]} />
          <h1 className="h-page mt-7">{p.name}</h1>
          <p className="lead mt-5 max-w-xl">{p.summary}</p>
          <dl className="mt-7 flex flex-wrap gap-x-10 gap-y-4">
            {[['Category', p.category], ['Made for', p.industry], ['Availability', p.availability]].map(([k, v]) => <div key={k}><dt className="text-sm text-muted">{k}</dt><dd className="font-semibold">{v}</dd></div>)}
          </dl>
          <div className="mt-8"><Button to="#enquire">{p.availability === 'In development' ? 'Register your interest' : 'Request a demo'} <Arrow /></Button></div>
        </div>
        <InteractiveShowcase p={p} heading="Key features" priority />
      </div></div>
      <section className="section border-t border-line">
        <div className="wrap grid gap-8 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="h-section">What it is for</h2>
          <div className="max-w-[65ch] space-y-5 text-lg"><p>{p.description}</p><p><TextLink to={p.related}>Read how we work in this area</TextLink></p>
            {others.length > 0 && <p className="text-muted">Often considered with {others.map((o, i) => <span key={o.slug}>{i > 0 && (i === others.length - 1 ? ' and ' : ', ')}<TextLink to={`/products/${o.slug}/`}>{o.name}</TextLink></span>)}.</p>}
          </div>
        </div>
      </section>
      <EnquirySection title={`Ask about ${p.name}`} text="Tell us how you handle this work today and roughly how many people are involved. We will arrange a demonstration that matches." service={serviceFor[p.category]} product={p.name} submitLabel="Request a demo" />
    </>
  )
}
