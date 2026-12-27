import { seo } from '../content/seo'
import { company, stats } from '../site'
import { process, timeline } from '../content/company'
import { useSeo } from '../components/useSeo'
import ThreeDHero from '../components/ThreeDHero'
import { HOME_SCENE } from '../content/visuals'
import { Arrow, Button, SectionHead, TextLink } from '../components/ui'
import EnquirySection from '../components/EnquirySection'

const path = '/about-us/'
export function Component() {
  useSeo(seo[path], path)
  return (
    <>
      <ThreeDHero path={path} h1={seo[path].h1} lead="Poeage Technology Private Limited is a technology company in Erode, Tamil Nadu. We engineer robotics and automation, develop AI and enterprise software, and build learning platforms, with one team responsible from idea to daily use." visual={[HOME_SCENE, 'light', 'A robot arm assembling the Poeage mark, linked to platforms for AI, enterprise software, healthcare, SaaS, mobile apps, marketing and learning']}>
        <Button to="/robotics-automation/">See our flagship division <Arrow /></Button>
        <Button to="/our-team/" variant="line">Meet the team</Button>
      </ThreeDHero>
      <section className="bg-brand text-white"><div className="wrap section grid gap-12 md:grid-cols-2">
        <div><h2 className="text-xl font-bold text-cyan-200">Our mission</h2><p className="mt-3 font-display text-2xl font-semibold leading-snug">{company.mission}</p></div>
        <div><h2 className="text-xl font-bold text-cyan-200">Our vision</h2><p className="mt-3 font-display text-2xl font-semibold leading-snug">{company.vision}</p></div>
      </div></section>
      <section className="section wrap grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <h2 className="h-section">Why one company works across so many fields</h2>
        <div className="max-w-[65ch] space-y-5 text-lg text-muted">
          <p>A robot on a production line needs vision software, a database and a screen for the operator. A hospital needs billing, stock, appointments and staff to agree with one another. Real problems rarely fit inside one discipline.</p>
          <p>We keep these skills under one roof so that the people designing a system also understand what it has to connect to. Robotics and automation is our main direction. Enterprise and healthcare software, AI, application development, digital marketing and e-learning support it, and each serves customers in its own right.</p>
        </div>
      </section>
      <section className="wrap pb-20"><dl className="grid gap-8 border-y border-line py-10 sm:grid-cols-2 lg:grid-cols-4">{stats.map((s) => <div key={s.label} className="flex flex-col"><dt className="order-2 font-semibold">{s.label}<span className="block text-sm font-normal text-muted">{s.note}</span></dt><dd className="order-1 font-display text-5xl font-extrabold tracking-tighter text-brand">{s.value}</dd></div>)}</dl></section>
      <section className="section bg-tint"><div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <SectionHead title="How we got here" />
        <ol className="space-y-7">{timeline.map(([y, t]) => <li key={y} className="grid gap-1 sm:grid-cols-[7rem_1fr]"><span className="font-display text-2xl font-extrabold text-brand">{y}</span><p className="max-w-[55ch] text-lg">{t}</p></li>)}</ol>
      </div></section>
      <section className="section wrap"><SectionHead title="How we work" /><ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">{process.map(([t, d], i) => <li key={t} className="flex gap-5"><span aria-hidden="true" className="link-shape-sm grid size-11 shrink-0 place-items-center bg-brand font-display font-bold text-white">{i + 1}</span><div><h3 className="text-xl">{t}</h3><p className="mt-1.5 text-muted">{d}</p></div></li>)}</ol></section>
      <section className="section border-t border-line"><div className="wrap grid gap-10 md:grid-cols-2">
        <div><h2 className="text-2xl font-bold">Erode: our main office</h2><p className="mt-3 text-muted">{company.address.street}, {company.address.city}, {company.address.region} {company.address.postcode}. This is where the company is based and where visitors are welcome by appointment.</p><p className="mt-3"><TextLink to="/locations/erode/">About our Erode office</TextLink></p></div>
        <div><h2 className="text-2xl font-bold">Guindy, Chennai: e-office</h2><p className="mt-3 text-muted">A corporate e-office for correspondence and online coordination. It is not a staffed walk-in office. Meetings in Chennai can be arranged in advance.</p></div>
      </div></section>
      <EnquirySection />
    </>
  )
}
