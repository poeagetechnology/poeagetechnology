import { Link } from 'react-router'
import { seo } from '../content/seo'
import { company, whatsappLink } from '../site'
import { erodeFaqs } from '../content/company'
import { useSeo } from '../components/useSeo'
import { Breadcrumbs, Button, Faqs, trailFor } from '../components/ui'
import EnquirySection from '../components/EnquirySection'

const path = '/locations/erode/'
const local = [
  ['Textile and garment units', 'Lots, shades, job work and dispatch tracked from yarn to carton.', '/enterprise-software/erp-development/'],
  ['Turmeric, coconut and agri trade', 'Grades, bag weights, commission and seasonal stock.', '/enterprise-software/erp-development/'],
  ['Engineering workshops', 'Machine tending studies, job cards and production dashboards.', '/robotics-automation/industrial-robotics/'],
  ['Clinics and hospitals', 'Appointments, billing, pharmacy and follow-ups in one system.', '/healthcare-technology/'],
  ['Colleges and schools', 'Learning platforms, robotics labs and student projects.', '/e-learning/'],
  ['Shops and showrooms', 'Billing, websites and local search visibility.', '/website-development/'],
]
export function Component() {
  useSeo(seo[path], path)
  const a = company.address
  return (
    <>
      <div className="wrap grid gap-12 pb-16 pt-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
        <div><Breadcrumbs trail={trailFor(path)} /><h1 className="h-page mt-7">{seo[path].h1}</h1><p className="lead mt-6 max-w-xl">Our main office is in Kavandhapadi, in Erode district. We work with local factories, traders, hospitals, colleges and shops, and we can visit your site when a project calls for it.</p></div>
        <div className="link-shape-lg blueprint bg-brand-deep p-8 text-white sm:p-10">
          <h2 className="text-2xl font-bold">Visit or contact us</h2>
          <address className="mt-4 not-italic text-blue-100">{company.legalName}<br />{a.street}<br />{a.city}, {a.region} {a.postcode}</address>
          <p className="mt-4"><a href={`tel:${company.phone}`} className="font-semibold underline underline-offset-4">{company.phoneDisplay}</a><br /><a href={`mailto:${company.email}`} className="font-semibold underline underline-offset-4">{company.email}</a></p>
          <div className="mt-6 flex flex-wrap gap-3"><Button to={company.map} variant="light">Get directions</Button><Button to={whatsappLink()} variant="dark">WhatsApp</Button></div>
        </div>
      </div>
      <section className="section bg-tint"><div className="wrap"><h2 className="h-section max-w-2xl">What we do for businesses in the district</h2><ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">{local.map(([t, d, to]) => <li key={t} className="border-t-2 border-brand pt-5"><h3 className="text-xl"><Link to={to} className="hover:text-brand hover:underline">{t}</Link></h3><p className="mt-2 text-muted">{d}</p></li>)}</ul></div></section>
      <section className="section wrap grid gap-10 lg:grid-cols-[1fr_1.6fr]"><h2 className="h-section">When being nearby helps</h2><div className="max-w-[65ch] space-y-5 text-lg text-muted"><p>Some work is easier in person. Robotics studies need someone to stand beside the machine. ERP projects go better when we have watched goods arrive and leave. Hospital staff learn faster with a trainer at the counter, speaking Tamil.</p><p>For websites, mobile apps and digital marketing, most of the work happens online. The advantage of a local office is simply that you know where to find us.</p></div></section>
      <Faqs items={erodeFaqs} title="Questions about working with us in Erode" className="border-t border-line" />
      <EnquirySection />
    </>
  )
}
