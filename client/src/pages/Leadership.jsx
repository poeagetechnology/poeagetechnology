import { seo } from '../content/seo'
import { company } from '../site'
import { useSeo } from '../components/useSeo'
import { Arrow, Breadcrumbs, Button, trailFor } from '../components/ui'
import EnquirySection from '../components/EnquirySection'

const path = '/leadership/'
const beliefs = [
  ['Technology with a purpose', 'A system should remove a real difficulty for the person who uses it. If it does not, it is not finished, however advanced it looks.'],
  ['Products teach better engineering', 'Developing our own products makes us responsible for what happens after launch: support, updates and the unusual case nobody planned for.'],
  ['Robotics as the direction', 'Software, AI and machines are coming together. Building all three in one company lets Poeage serve industries that need them as a single system.'],
  ['Opportunity outside the big cities', 'Serious technology can be developed in Erode. That gives local industry a partner close by and gives young engineers a reason to build careers here.'],
]
export function Component() {
  useSeo(seo[path], path)
  return (
    <>
      <div className="wrap pb-14 pt-8">
        <Breadcrumbs trail={trailFor(path)} />
        <h1 className="h-page mt-7 max-w-3xl">{seo[path].h1}</h1>
      </div>
      <section className="wrap grid gap-10 pb-20 lg:grid-cols-[1fr_1.4fr]">
        <div className="link-shape-lg blueprint flex min-h-72 flex-col justify-end bg-brand-deep p-9 text-white">
          <h2 className="text-3xl font-bold leading-tight">Mr. {company.founder}</h2>
          <p className="mt-2 text-lg text-cyan-300">{company.founderTitle}</p>
          <a href={company.social.linkedin} rel="noopener" className="mt-5 self-start font-semibold underline underline-offset-4">Poeage Technology on LinkedIn</a>
        </div>
        <div className="max-w-[65ch] space-y-5 text-lg text-muted">
          <p className="text-xl text-ink">Mr. Gowrishankar Gunasekaran founded Poeage Technology Private Limited in 2023 and leads the company as Managing Director.</p>
          <p>With a Diploma in Computer Engineering and a practical grounding in technology, the founder started Poeage with web and application development. AI development followed in 2024, and software products became a focus in 2025. Today the company’s main direction is robotics and automation, supported by enterprise software, healthcare technology and education.</p>
          <p>As Managing Director, Mr. Gunasekaran sets the technology direction, oversees product development and stays closely involved with customers whose projects cross several divisions.</p>
        </div>
      </section>
      <section className="section bg-tint"><div className="wrap grid gap-10 lg:grid-cols-[1fr_2fr]"><h2 className="h-section">Leadership philosophy</h2><ul className="grid gap-9 sm:grid-cols-2">{beliefs.map(([t, d]) => <li key={t} className="border-t-2 border-brand pt-5"><h3 className="text-xl">{t}</h3><p className="mt-2 text-muted">{d}</p></li>)}</ul></div></section>
      <section className="section wrap grid gap-12 md:grid-cols-2"><div><h2 className="text-2xl font-bold">Vision</h2><p className="lead mt-3">{company.vision}</p></div><div><h2 className="text-2xl font-bold">Mission</h2><p className="lead mt-3">{company.mission}</p></div></section>
      <div className="wrap flex flex-wrap gap-3 pb-20"><Button to="/our-team/">Meet the team <Arrow /></Button><Button to="/about-us/" variant="line">About the company</Button></div>
      <EnquirySection title="Discuss a partnership or project" text="For partnerships, strategic projects or media questions, send a message and it will reach the right person." />
    </>
  )
}
