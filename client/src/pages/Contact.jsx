import { seo } from '../content/seo'
import { company, whatsappLink } from '../site'
import { useSeo } from '../components/useSeo'
import { Breadcrumbs, trailFor } from '../components/ui'
import EnquiryForm from '../components/EnquiryForm'

const path = '/contact/'
export function Component() {
  useSeo(seo[path], path)
  const a = company.address
  const row = 'border-t border-line py-5'
  return (
    <div className="wrap pb-24 pt-8">
      <Breadcrumbs trail={trailFor(path)} />
      <div className="mt-7 grid gap-12 lg:grid-cols-[1fr_1.35fr]">
        <div>
          <h1 className="h-page">{seo[path].h1}</h1>
          <p className="lead mt-5">Ask for a quotation, a product demonstration or a consultation. Tell us the problem; you do not need to know the solution.</p>
          <dl className="mt-9 border-b border-line">
            <div className={row}><dt className="text-sm text-muted">Phone</dt><dd><a className="text-link text-xl" href={`tel:${company.phone}`}>{company.phoneDisplay}</a></dd></div>
            <div className={row}><dt className="text-sm text-muted">WhatsApp</dt><dd><a className="text-link text-xl" href={whatsappLink()}>Start a chat</a></dd></div>
            <div className={row}><dt className="text-sm text-muted">Email</dt><dd><a className="text-link text-xl" href={`mailto:${company.email}`}>{company.email}</a></dd></div>
            <div className={row}><dt className="text-sm text-muted">Main office</dt><dd className="mt-1">{company.legalName}, {a.street}, {a.city}, {a.region} {a.postcode}<br /><a className="text-link" href={company.map} rel="noopener">Get directions</a></dd></div>
            <div className={row}><dt className="text-sm text-muted">Corporate e-office</dt><dd className="mt-1">{company.eOffice}<br /><span className="text-muted">For correspondence and online coordination. Meetings by appointment.</span></dd></div>
          </dl>
        </div>
        <div id="enquire"><h2 className="mb-5 text-2xl font-bold">Send an enquiry</h2><EnquiryForm /></div>
      </div>
    </div>
  )
}
