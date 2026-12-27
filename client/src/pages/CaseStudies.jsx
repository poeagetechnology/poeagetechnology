import { seo } from '../content/seo'
import caseStudies from '../content/case-studies.json'
import { useSeo } from '../components/useSeo'
import { Arrow, Breadcrumbs, Button, TextLink, trailFor } from '../components/ui'
import EnquirySection from '../components/EnquirySection'

const path = '/case-studies/'
const own = [
  ['Poeage Hub', 'A multi-vendor marketplace', 'Several sellers need to manage their own products while buyers see one shop. We are developing vendor management, a shared catalogue and order workflows as a Poeage-owned platform.', '/products/poeage-hub/'],
  ['Poeage Medical CRM and ERP', 'Connected healthcare operations', 'Clinics and hospitals often run bookings, billing and stock separately. These products bring multi-branch workflows, role-based access and operational modules together.', '/products/healthcare/'],
  ['Poeage CRM', 'A sales pipeline that does not leak', 'Leads arrive by phone, web and WhatsApp. Poeage CRM gives each one an owner, a stage and a follow-up date, with reports a manager can act on.', '/products/poeage-crm/'],
]
export function Component() {
  useSeo(seo[path], path)
  return (
    <>
      <div className="wrap pb-14 pt-8"><Breadcrumbs trail={trailFor(path)} /><h1 className="h-page mt-7 max-w-3xl">{seo[path].h1}</h1><p className="lead mt-6 max-w-2xl">Here are the platforms we develop ourselves. Customer projects are published only with the customer’s permission and with figures they have confirmed.</p></div>
      {caseStudies.length > 0 && <section className="wrap pb-20"><h2 className="h-section">Customer projects</h2><ul className="mt-8 grid gap-8 md:grid-cols-2">{caseStudies.map((c) => <li key={c.title} className="link-shape border border-line p-8"><p className="text-sm text-muted">{c.industry}</p><h3 className="mt-1 text-2xl">{c.title}</h3><p className="mt-3 text-muted">{c.summary}</p></li>)}</ul></section>}
      <section className="wrap pb-20" aria-labelledby="own"><h2 id="own" className="h-section">Platforms we are building</h2>
        <ul className="mt-6">{own.map(([n, s, t, to]) => <li key={n} className="grid gap-3 border-t border-line py-9 lg:grid-cols-[1fr_1.6fr] lg:gap-10"><div><h3 className="text-2xl">{n}</h3><p className="text-brand">{s}</p></div><div><p className="max-w-[60ch] text-lg text-muted">{t}</p><TextLink to={to} className="mt-3 inline-block">See {n}</TextLink></div></li>)}</ul>
      </section>
      <section className="section bg-tint"><div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr]"><h2 className="h-section">Would you like to speak to a customer?</h2><div className="max-w-[60ch] text-lg text-muted"><p>References are more useful than logos. Tell us your industry and the kind of project you have in mind. Where a customer in a similar field has agreed to take calls, we will introduce you.</p><p className="mt-6"><Button to="#enquire">Ask for a reference <Arrow /></Button></p></div></div></section>
      <EnquirySection title="Ask about relevant work" text="Mention your industry and the problem you want to solve." />
    </>
  )
}
