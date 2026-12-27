import { seo } from '../content/seo'
import { roles } from '../content/company'
import { company } from '../site'
import { useSeo } from '../components/useSeo'
import { Breadcrumbs, Button, trailFor } from '../components/ui'

const path = '/careers/'
const mail = (role) => `mailto:${company.email}?subject=${encodeURIComponent(`Application: ${role}`)}`
export function Component() {
  useSeo(seo[path], path)
  return (
    <>
      <div className="wrap pb-14 pt-8"><Breadcrumbs trail={trailFor(path)} /><h1 className="h-page mt-7 max-w-3xl">{seo[path].h1}</h1><p className="lead mt-6 max-w-2xl">Work on robots, AI, hospital systems and learning platforms from Erode, in a team small enough that your work is noticed.</p></div>
      <section className="wrap pb-20" aria-labelledby="roles"><h2 id="roles" className="h-section">Roles we hire for</h2>
        <ul className="mt-8">{roles.map((r) => <li key={r.title} className="grid gap-4 border-t border-line py-8 lg:grid-cols-[1fr_1.6fr_auto] lg:items-center lg:gap-10"><div><h3 className="text-2xl">{r.title}</h3><p className="text-muted">{r.type}</p></div><div><p className="text-lg">{r.work}</p><p className="mt-1 text-muted">{r.needs}</p></div><Button to={mail(r.title)} variant="line">Apply by email</Button></li>)}</ul>
        <p className="mt-4 text-muted">Openings change through the year. Write to us to confirm that a role is open before you apply.</p>
      </section>
      <section className="section bg-tint"><div className="wrap grid gap-10 lg:grid-cols-[1fr_2fr]"><h2 className="h-section">What to expect</h2><ul className="grid gap-9 sm:grid-cols-2">{[
        ['Variety', 'You may work on a clinic’s billing screen one month and a vision system the next.'],
        ['Responsibility early', 'You will own real features and speak to the people who use them.'],
        ['Honest reviews', 'Code, designs and tests are reviewed by colleagues, and so are the reviewers’ own.'],
        ['Room to learn', 'Our education division gives you material, labs and people to learn from.'],
      ].map(([t, d]) => <li key={t} className="border-t-2 border-brand pt-5"><h3 className="text-xl">{t}</h3><p className="mt-2 text-muted">{d}</p></li>)}</ul></div></section>
      <section className="section wrap grid gap-10 lg:grid-cols-2"><div><h2 className="h-section">How to apply</h2><p className="lead mt-4">Email your CV with links to two things you have made. Tell us what was difficult about one of them. That is more useful to us than a long list of tools.</p><div className="mt-6"><Button to={mail('General')}>Email {company.email}</Button></div></div><div><h2 className="h-section">Internships</h2><p className="lead mt-4">We consider students in computer science, electronics, mechatronics and related fields. Write with your college, year, area of interest and available dates.</p><div className="mt-6"><Button to={mail('Internship')} variant="line">Ask about internships</Button></div></div></section>
    </>
  )
}
