import { useParams } from 'react-router'
import { articles } from '../content/articles'
import { articleSeo, productSeo } from '../content/dynamic-seo'
import products from '../content/products.json'
import { seo } from '../content/seo'
import { useSeo } from '../components/useSeo'
import { Breadcrumbs, DataTable, TextLink } from '../components/ui'
import EnquirySection from '../components/EnquirySection'
import { Component as NotFound } from './NotFound'

const fmt = (d) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
const label = (to) => seo[to]?.crumb ?? productSeo(products.find((p) => to === `/products/${p.slug}/`)).crumb

export function Component() {
  const { slug } = useParams()
  const a = articles.find((x) => x.slug === slug)
  return a ? <Body key={slug} a={a} /> : <NotFound />
}

function Body({ a }) {
  const path = `/insights/${a.slug}/`
  useSeo(articleSeo(a), path)
  return (
    <>
      <article className="mx-auto max-w-[48rem] px-5 pb-20 pt-8">
        <Breadcrumbs trail={[['Home', '/'], ['Insights', '/insights/'], [a.title, path]]} />
        <h1 className="h-page mt-7 !text-[clamp(2rem,4.4vw,3.1rem)]">{a.title}</h1>
        <p className="mt-5 text-muted">By the <TextLink to="/our-team/">Poeage Technology team</TextLink> · <time dateTime={a.date}>{fmt(a.date)}</time>{a.updated !== a.date && <> · Updated <time dateTime={a.updated}>{fmt(a.updated)}</time></>}</p>
        <div className="link-shape mt-8 bg-tint p-7"><h2 className="text-lg font-bold">In short</h2><p className="mt-2 text-lg">{a.summary}</p></div>
        <div className="mt-10 space-y-5 text-[1.09rem] leading-[1.75]">
          {a.body.map((b, i) => {
            if (typeof b === 'string') return <p key={i}>{b}</p>
            if (b.h) return <h2 key={i} className="!mt-12 text-2xl font-bold tracking-tight">{b.h}</h2>
            if (b.l) return <ul key={i} className="space-y-2.5">{b.l.map((t) => <li key={t} className="flex gap-3.5"><span aria-hidden="true" className="mt-[0.68rem] h-3 w-2 shrink-0 rounded-[1px_4px_1px_4px] bg-cyan" />{t}</li>)}</ul>
            return <DataTable key={i} head={b.t[0]} rows={b.t.slice(1)} caption={a.body[i - 1]?.h ?? a.title} />
          })}
        </div>
        {a.refs.length > 0 && <div className="mt-14 border-t border-line pt-6"><h2 className="text-lg font-bold">References</h2><ul className="mt-2 space-y-1">{a.refs.map(([t, u]) => <li key={u}><a className="text-link" href={u} rel="noopener">{t}</a></li>)}</ul></div>}
        <p className="mt-8">Related: {a.related.map((to, i) => <span key={to}>{i > 0 && ', '}<TextLink to={to}>{label(to)}</TextLink></span>)}</p>
      </article>
      <EnquirySection title="Have a question about this?" text="Send it to us. If we can answer it in an email, we will." />
    </>
  )
}
