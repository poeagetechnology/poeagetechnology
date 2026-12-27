import products from '../content/products.json'
import InteractiveShowcase from './InteractiveShowcase'
import { Arrow, Button, SectionHead, TextLink } from './ui'

/** Related Poeage products on a service page: the first is shown in 3D, the others are linked. */
export default function ThreeDProductShowcase({ title, text, slugs, here }) {
  const [p, ...more] = slugs.map((s) => products.find((x) => x.slug === s))
  const soon = p.availability === 'In development', path = `/products/${p.slug}/`
  return (
    <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.25fr]">
      <div>
        <SectionHead title={title}>{text}</SectionHead>
        <p className="mt-7 font-display text-xl font-bold">{p.name}</p>
        <p className="mt-1 text-muted">{p.summary}</p>
        <p className={`mt-2 text-sm font-semibold ${soon ? 'text-[#8a4b00]' : 'text-brand'}`}>{p.availability}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button to={here === path ? '#enquire' : `${path}#enquire`}>{soon ? 'Register interest' : 'Request a demo'} <Arrow /></Button>
          {here !== path && <Button to={path} variant="line">About {p.name}</Button>}
        </div>
        {more.length > 0 && <p className="mt-6 text-muted">Also see {more.map((m, i) => <span key={m.slug}>{i > 0 && ' and '}<TextLink to={`/products/${m.slug}/`}>{m.name}</TextLink></span>)}.</p>}
      </div>
      <InteractiveShowcase p={p} />
    </div>
  )
}
