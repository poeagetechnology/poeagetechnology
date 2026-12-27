import { Outlet, ScrollRestoration } from 'react-router'
import Header from './Header'
import Footer, { Icon } from './Footer'
import Analytics from './Analytics'
import { whatsappLink } from '../site'

export default function Layout() {
  return (
    <>
      <a href="#main" className="btn btn-primary fixed left-4 top-3 z-[60] -translate-y-24 focus:translate-y-0">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none"><Outlet /></main>
      <Footer />
      <a href={whatsappLink()} rel="noopener" aria-label="Message Poeage Technology on WhatsApp" className="link-shape-sm fixed bottom-5 right-5 z-40 grid size-14 place-items-center bg-[#0f7a45] text-white shadow-lg shadow-blue-950/20 hover:bg-[#0b6338]"><Icon name="WhatsApp" size={28} /></a>
      <Analytics />
      <ScrollRestoration />
    </>
  )
}
