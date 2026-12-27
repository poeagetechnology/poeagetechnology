import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { AnimatePresence, LazyMotion, domAnimation, m } from 'motion/react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { productMenu, serviceMenu, solutions } from '../content/nav'
import { company } from '../site'

const NAV = [
  ['Home', '/'], ['About', '/about-us/'], ['Solutions', 'solutions'], ['Robotics', '/robotics-automation/'], ['Products', 'products'],
  ['Services', 'services'], ['E-Learning', '/e-learning/'], ['Insights', '/insights/'], ['Careers', '/careers/'], ['Contact', '/contact/'],
]

function MenuGrid({ items }) {
  return (
    <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(([label, to, text]) => (
        <li key={to}><Link to={to} className="block link-shape-sm px-4 py-3 hover:bg-tint"><span className="font-semibold">{label}</span><span className="block text-sm text-muted">{text}</span></Link></li>
      ))}
    </ul>
  )
}

function SolutionsMenu() {
  return (
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr_1fr]">
      {solutions.map((s, i) => (
        <div key={s.to} className={i === 0 ? 'link-shape bg-brand-deep p-6 text-white' : 'pt-2 lg:pt-6'}>
          <Link to={s.to} className="font-display text-lg font-bold hover:underline">{s.heading}</Link>
          <p className={`text-sm ${i === 0 ? 'text-blue-200' : 'text-muted'}`}>{s.text}</p>
          <ul className="mt-3">
            {s.links.map(([label, to]) => <li key={to}><Link to={to} className={`block py-1.5 text-[0.95rem] hover:underline ${i === 0 ? '' : 'hover:text-brand'}`}>{label}</Link></li>)}
          </ul>
        </div>
      ))}
    </div>
  )
}

const panels = { solutions: <SolutionsMenu />, products: <MenuGrid items={productMenu} />, services: <MenuGrid items={serviceMenu} /> }

export default function Header() {
  const [open, setOpen] = useState(null) // panel id, or 'mobile'
  const { pathname } = useLocation()
  const ref = useRef(null)

  useEffect(() => setOpen(null), [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setOpen(null)
      ref.current.querySelector(`[aria-controls="menu-${open}"]`)?.focus()
    }
    const onDown = (e) => { if (!ref.current.contains(e.target)) setOpen(null) }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDown) }
  }, [open])
  useEffect(() => {
    document.body.style.overflow = open === 'mobile' ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const toggle = (id) => setOpen((o) => (o === id ? null : id))
  const link = ({ isActive }) => `rounded px-2 py-2 transition-colors hover:text-brand ${isActive ? 'text-brand' : ''}`

  return (
    <LazyMotion features={domAnimation} strict>
      <header ref={ref} className="sticky top-0 z-50 border-b border-line bg-white">
        <div className="wrap flex h-[4.75rem] items-center justify-between gap-4">
          <Link to="/" aria-label="Poeage Technology home" className="shrink-0"><img src="/poeage-logo.webp" alt="Poeage" width="682" height="146" className="h-9 w-auto" /></Link>
          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center whitespace-nowrap text-[0.92rem] font-medium">
              {NAV.map(([label, to]) => (
                <li key={label}>
                  {to.startsWith('/')
                    ? <NavLink to={to} end={to === '/'} className={link}>{label}</NavLink>
                    : (
                      <button type="button" aria-expanded={open === to} aria-controls={`menu-${to}`} onClick={() => toggle(to)} className={`flex cursor-pointer items-center gap-1 rounded px-2 py-2 transition-colors hover:text-brand ${open === to ? 'text-brand' : ''}`}>
                        {label}<ChevronDown aria-hidden="true" size={15} className={`transition-transform ${open === to ? 'rotate-180' : ''}`} />
                      </button>
                    )}
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/contact/" className="btn btn-primary !min-h-11 !px-4 text-sm max-[400px]:hidden">Talk to Our Team</Link>
            <button type="button" aria-label={open === 'mobile' ? 'Close menu' : 'Open menu'} aria-expanded={open === 'mobile'} aria-controls="menu-mobile" onClick={() => toggle('mobile')} className="grid size-11 cursor-pointer place-items-center xl:hidden">
              {open === 'mobile' ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {panels[open] && (
            <m.div key={open} id={`menu-${open}`} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.1 } }} transition={{ duration: 0.2 }} className="absolute inset-x-0 top-full hidden border-b border-line bg-white shadow-xl shadow-blue-950/5 xl:block">
              <div className="wrap py-8">{panels[open]}</div>
            </m.div>
          )}
          {open === 'mobile' && (
            <m.nav key="mobile" id="menu-mobile" aria-label="Main" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} className="absolute inset-x-0 top-full h-[calc(100dvh-4.75rem)] overflow-y-auto bg-white pb-16 xl:hidden">
              <ul className="wrap divide-y divide-line">
                {NAV.map(([label, to]) => (
                  <li key={label}>
                    {to.startsWith('/')
                      ? <Link to={to} className="block py-4 text-lg font-semibold">{label}</Link>
                      : (
                        <details>
                          <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">{label}<ChevronDown aria-hidden="true" size={20} /></summary>
                          <div className="pb-6">{panels[to]}</div>
                        </details>
                      )}
                  </li>
                ))}
              </ul>
              <div className="wrap mt-6 flex flex-col gap-3"><Link to="/contact/" className="btn btn-primary">Talk to Our Team</Link><a href={`tel:${company.phone}`} className="btn btn-line">Call {company.phoneDisplay}</a></div>
            </m.nav>
          )}
        </AnimatePresence>
      </header>
    </LazyMotion>
  )
}
