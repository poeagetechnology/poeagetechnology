import { seo } from '../content/seo'
import { teamDivisions } from '../content/company'
import { useSeo } from '../components/useSeo'
import { Arrow, Breadcrumbs, Button, trailFor } from '../components/ui'

const path = '/our-team/'
export function Component() {
  useSeo(seo[path], path)
  return (
    <>
      <div className="wrap grid gap-10 pb-16 pt-8 lg:grid-cols-[1.6fr_1fr] lg:items-end">
        <div><Breadcrumbs trail={trailFor(path)} /><h1 className="h-page mt-7">{seo[path].h1}</h1><p className="lead mt-6 max-w-2xl">Twenty-eight professionals work across engineering, software, robotics, AI, design, marketing and operations. Most bring between two and five years of professional experience in their field.</p></div>
        <p className="font-display text-[clamp(6rem,14vw,11rem)] font-extrabold leading-none tracking-tighter text-brand" aria-hidden="true">28</p>
      </div>
      <section className="section bg-tint"><div className="wrap">
        <h2 className="h-section">How the team is organised</h2>
        <ul className="mt-10 grid gap-x-10 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">{teamDivisions.map(([t, d]) => <li key={t} className="border-t border-[#b9c7e2] py-5"><h3 className="text-lg">{t}</h3><p className="mt-1 text-muted">{d}</p></li>)}</ul>
      </div></section>
      <section className="section wrap grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <h2 className="h-section">Who you will work with</h2>
        <div className="max-w-[65ch] space-y-5 text-lg text-muted">
          <p>Every project has one named contact who understands both your business and the technical plan. Specialists join when they are needed: a designer early on, a tester before every release and a trainer at launch.</p>
          <p>Because the divisions share an office and a way of working, a question about a sensor, a report or a mobile screen goes to the person who can answer it, usually on the same day.</p>
          <p className="flex flex-wrap gap-3 pt-3"><Button to="/careers/">Join the team <Arrow /></Button><Button to="/contact/" variant="line">Talk to our team</Button></p>
        </div>
      </section>
    </>
  )
}
