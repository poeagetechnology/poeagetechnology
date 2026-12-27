import { Link } from 'react-router'
import { footer } from '../content/nav'
import { company, whatsappLink } from '../site'

const icons = {
  LinkedIn: 'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.8h4V21H3V9.800ZM9.500 9.800h3.800v1.600c.6-1 1.900-1.900 3.700-1.900 3.900 0 4.500 2.500 4.500 5.700V21h-4v-5.200c0-1.300 0-2.900-1.800-2.900s-2.200 1.400-2.200 2.800V21h-4V9.800Z',
  X: 'M17.500 3h3.200l-7 8 8.200 10h-6.400l-5-6.200L4.700 21H1.500l7.500-8.600L1.200 3h6.600l4.500 5.700L17.500 3Zm-1.100 16.100h1.800L6.800 4.800H4.900l11.500 14.300Z',
  YouTube: 'M23 7.200a3 3 0 0 0-2.100-2.100C19 4.600 12 4.600 12 4.600s-7 0-8.900.5A3 3 0 0 0 1 7.200 31 31 0 0 0 .600 12 31 31 0 0 0 1 16.800a3 3 0 0 0 2.100 2.100c1.900.5 8.900.5 8.900.5s7 0 8.900-.5a3 3 0 0 0 2.100-2.100 31 31 0 0 0 .4-4.800 31 31 0 0 0-.4-4.800ZM9.800 15.200V8.800l5.700 3.200-5.700 3.200Z',
  Instagram: 'M7.500 2h9A5.500 5.500 0 0 1 22 7.500v9a5.500 5.500 0 0 1-5.500 5.500h-9A5.500 5.500 0 0 1 2 16.500v-9A5.500 5.500 0 0 1 7.500 2Zm0 2A3.500 3.500 0 0 0 4 7.500v9A3.500 3.500 0 0 0 7.500 20h9a3.500 3.500 0 0 0 3.500-3.500v-9A3.500 3.500 0 0 0 16.500 4h-9ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.300-3.500a1.200 1.200 0 1 1 0 2.400 1.200 1.200 0 0 1 0-2.400Z',
  WhatsApp: 'M12 2a10 10 0 0 0-8.600 15L2 22l5.200-1.400A10 10 0 1 0 12 2Zm5.800 14.100c-.2.700-1.400 1.300-2 1.400-.5.100-1.100.1-1.800-.1-3.600-1.200-6-4.300-6.200-4.600-.2-.2-1.500-2-1.500-3.700s1-2.600 1.300-3c.6-.6 1.400-.4 1.700.2l.8 1.900c.1.300 0 .5-.1.700l-.6.700c-.2.200-.3.400-.1.700a7 7 0 0 0 3.300 2.900c.3.100.5.100.7-.1l.9-1.100c.2-.3.500-.2.800-.1l1.800.9c.3.100.5.200.6.400.1.100.1.500-.1 1Z',
}
export const Icon = ({ name, size = 20 }) => <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill="currentColor"><path d={icons[name]} /></svg>

export default function Footer() {
  const a = company.address
  const social = [['LinkedIn', company.social.linkedin], ['X', company.social.x], ['YouTube', company.social.youtube], ['Instagram', company.social.instagram], ['WhatsApp', whatsappLink()]]
  return (
    <footer className="bg-brand-deep text-blue-100">
      <div className="wrap py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_3fr]">
          <div>
            <img src="/poeage-logo-white.webp" alt="Poeage" width="682" height="146" className="h-10 w-auto" loading="lazy" />
            <p className="mt-5 max-w-xs"><strong className="block font-display text-lg text-white">Poeage Technology</strong>{company.tagline}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {social.map(([n, href]) => <li key={n}><a href={href} rel="noopener" aria-label={`Poeage Technology on ${n}`} className="link-shape-sm grid size-11 place-items-center bg-white/10 text-white hover:bg-white/20"><Icon name={n} /></a></li>)}
            </ul>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {footer.map(([heading, links]) => (
              <div key={heading}>
                <h2 className="text-base font-bold text-white">{heading}</h2>
                <ul className="mt-3 text-[0.94rem]">{links.map(([l, to]) => <li key={to}><Link to={to} className="block py-1.5 hover:text-white hover:underline">{l}</Link></li>)}</ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-14 grid gap-8 border-t border-white/15 pt-10 md:grid-cols-3">
          <address className="not-italic">
            <h2 className="text-base font-bold text-white"><Link to="/locations/erode/" className="hover:underline">Erode, Tamil Nadu</Link></h2>
            <p className="mt-2">{a.street}, {a.city}, {a.region} {a.postcode}</p>
          </address>
          <div>
            <h2 className="text-base font-bold text-white">Guindy, Chennai</h2>
            <p className="mt-2">E-office for correspondence and online coordination. Meetings by appointment.</p>
          </div>
          <div>
            <h2 className="text-base font-bold text-white">Contact</h2>
            <p className="mt-2"><a href={`tel:${company.phone}`} className="hover:text-white hover:underline">{company.phoneDisplay}</a><br /><a href={`mailto:${company.email}`} className="hover:text-white hover:underline">{company.email}</a></p>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-4 border-t border-white/15 pt-6 text-sm sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {company.legalName}</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {[['Privacy Policy', '/privacy-policy/'], ['Terms and Conditions', '/terms-and-conditions/'], ['Cookie Policy', '/cookie-policy/']].map(([l, to]) => <li key={to}><Link to={to} className="hover:text-white hover:underline">{l}</Link></li>)}
          </ul>
        </div>
      </div>
    </footer>
  )
}
