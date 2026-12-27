import { Link } from 'react-router'
import { seo } from '../content/seo'
import { departments } from '../content/education'
import { experience } from '../content/experience'
import { pageVisuals, sceneFor, still } from '../content/visuals'
import { useSeo } from './useSeo'
import { Arrow, Button, DataTable, Faqs, SectionHead } from './ui'
import Diagram from './Diagram'
import EnquirySection from './EnquirySection'
import RoboticsExplorer from './RoboticsExplorer'
import ServiceSection from './ServiceSection'
import TechnologyGrid from './TechnologyGrid'
import ThreeDHero from './ThreeDHero'
import ThreeDProductShowcase from './ThreeDProductShowcase'
import ThreeDServiceCard from './ThreeDServiceCard'

const Block = {
  cards: ({ h, intro, items, icons, category }) => (
    <div className="wrap">
      <SectionHead title={h}>{intro}</SectionHead>
      <ul className={`mt-10 grid gap-5 sm:grid-cols-2 ${items.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
        {items.map(([title, text, to], i) => <li key={title}><ThreeDServiceCard title={title} text={text} to={to} icon={icons[i]} category={category} /></li>)}
      </ul>
    </div>
  ),
  table: ({ h, intro, head, rows }) => (
    <div className="wrap">
      <SectionHead title={h}>{intro}</SectionHead>
      <div className="mt-8"><DataTable head={head} rows={rows} caption={h} /></div>
    </div>
  ),
  steps: ({ h, intro, items }) => (
    <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr]">
      <SectionHead title={h} className="lg:sticky lg:top-28 lg:self-start">{intro}</SectionHead>
      <ol className="relative space-y-8 border-l-2 border-line pl-8">
        {items.map(([title, text], i) => (
          <li key={title} className="relative">
            <span aria-hidden="true" className="link-shape-sm absolute -left-[3.15rem] top-0 grid size-9 place-items-center bg-brand font-display text-sm font-bold text-white">{i + 1}</span>
            <h3 className="text-xl">{title}</h3>
            <p className="mt-1.5 max-w-[60ch] text-muted">{text}</p>
          </li>
        ))}
      </ol>
    </div>
  ),
  list: ({ h, intro, items }) => (
    <div className="wrap">
      <div className="link-shape-lg grid gap-8 bg-tint p-7 sm:p-12 lg:grid-cols-[1fr_1.5fr]">
        <SectionHead title={h}>{intro}</SectionHead>
        <ul className="space-y-3.5">
          {items.map((t) => <li key={t} className="flex gap-3.5"><span aria-hidden="true" className="mt-[0.55rem] h-3 w-2 shrink-0 rounded-[1px_4px_1px_4px] bg-cyan" />{t}</li>)}
        </ul>
      </div>
    </div>
  ),
  prose: ({ h, p }) => (
    <div className="wrap grid gap-6 lg:grid-cols-[1fr_1.6fr]">
      <h2 className="h-section">{h}</h2>
      <div className="max-w-[65ch] space-y-4 text-lg text-muted">{p.map((t) => <p key={t}>{t}</p>)}</div>
    </div>
  ),
  chips: ({ h, intro, items }) => (
    <div className="wrap">
      <SectionHead title={h}>{intro}</SectionHead>
      <ul className="mt-7 flex flex-wrap gap-2.5">{items.map((t) => <li key={t} className="link-shape-sm border border-line px-4 py-2 font-medium">{t}</li>)}</ul>
    </div>
  ),
  departments: ({ h, intro }) => (
    <div className="wrap">
      <SectionHead title={h}>{intro}</SectionHead>
      <div className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
        {departments.map((d) => (
          <div key={d.name} className="border-t-2 border-brand pt-5">
            <h3 className="text-xl">{d.to === '/e-learning/' ? d.name : <Link to={d.to} className="text-link !font-bold">{d.name}</Link>}</h3>
            <p className="mt-2 text-muted">{d.items.join(', ')}</p>
          </div>
        ))}
      </div>
    </div>
  ),
}

function Applications({ title, items }) {
  return (
    <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.9fr]">
      <h2 className="h-section">{title}</h2>
      <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
        {items.map(([name, text]) => <div key={name} className="border-t-2 border-brand pt-4"><dt className="font-display text-xl font-bold">{name}</dt><dd className="mt-1.5 text-muted">{text}</dd></div>)}
      </dl>
    </div>
  )
}

function RelatedPages({ paths }) {
  return (
    <nav aria-label="Related pages" className="wrap pb-20">
      <h2 className="text-2xl font-bold">Related pages</h2>
      <ul className="mt-6 grid gap-5 md:grid-cols-3">
        {paths.map((to) => {
          const v = sceneFor(to), dark = v?.[1] === 'dark'
          return (
            <li key={to}>
              <Link to={to} className="card-3d link-shape group block h-full border border-line bg-white">
                {v && <div className={`rounded-[5px_29px_0_0] ${dark ? 'bg-brand-deep' : 'bg-tint'}`}><img src={still(v[0], true)} width="750" height="625" alt="" loading="lazy" decoding="async" className="card-object stage-edge mx-auto h-44 w-full object-contain" /></div>}
                <span className="flex items-center justify-between gap-4 p-5 font-display text-lg font-bold">{seo[to].crumb}<Arrow /></span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

// The same order on every service page: what we offer, where it is used, what it is built with, the related product, how the
// work runs, then advice and questions. The article text comes from src/content, the visuals from src/content/visuals.js.
export default function ServicePage({ page }) {
  const meta = seo[page.path], x = experience[page.path], visual = pageVisuals[page.path]
  useSeo(meta, page.path)
  const pick = (...types) => page.blocks.filter((b) => types.includes(b.t))
  const chips = pick('chips')[0]
  const tech = x.tech ? { title: x.tech[0], items: x.tech[1] } : chips && { title: chips.h, intro: chips.intro, items: chips.items }
  const offer = page.blocks.filter((b) => ['cards', 'table', 'departments', 'explorer'].includes(b.t) || (b.t === 'chips' && x.tech))
  const steps = pick('steps')[0] ?? (x.steps && { t: 'steps', h: x.steps[0], items: x.steps[1] })
  const show = (b) => {
    if (b.t === 'explorer') return <ServiceSection key={b.h} tone="dark"><div className="wrap"><SectionHead title={b.h} dark>{b.intro}</SectionHead><div className="mt-12"><RoboticsExplorer /></div></div></ServiceSection>
    const Body = Block[b.t]
    return <ServiceSection key={b.h}><Body {...b} icons={visual[3]} category={meta.crumb} /></ServiceSection>
  }
  return (
    <article key={page.path}>
      <ThreeDHero path={page.path} h1={meta.h1} lead={page.lead} visual={visual}>
        <Button to="#solutions" variant={visual[1] === 'dark' ? 'light' : 'primary'}>{x.cta} <Arrow /></Button>
        <Button to="#enquire" variant={visual[1] === 'dark' ? 'dark' : 'line'}>Discuss your requirement</Button>
      </ThreeDHero>
      <section className="border-b border-line">
        <div className={`wrap grid gap-x-14 gap-y-8 py-12 ${page.visual ? 'items-center lg:grid-cols-[1.25fr_1fr]' : 'lg:grid-cols-[1fr_1.6fr]'}`}>
          {page.visual ? <><div><h2 className="h-section">{page.answer[0]}</h2><p className="mt-5 max-w-[60ch] text-lg">{page.answer[1]}</p></div><Diagram visual={page.visual} /></>
            : <><h2 className="h-section">{page.answer[0]}</h2><p className="max-w-[65ch] text-lg">{page.answer[1]}</p></>}
        </div>
      </section>
      <div id="solutions">{offer.map(show)}</div>
      <ServiceSection tone="tint"><Applications title={x.apps[0]} items={x.apps[1]} /></ServiceSection>
      {tech && <ServiceSection tone="dark"><TechnologyGrid {...tech} /></ServiceSection>}
      <div className="section !pb-6"><ThreeDProductShowcase title={x.product[0]} text={x.product[1]} slugs={x.product[2]} here={page.path} /></div>
      {steps && show(steps)}
      {pick('list', 'prose').map(show)}
      <Faqs items={page.faqs} />
      <RelatedPages paths={page.related} />
      <EnquirySection service={page.service} />
    </article>
  )
}
