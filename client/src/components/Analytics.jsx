import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'

const GTM = import.meta.env.VITE_GTM_ID
const GA = import.meta.env.VITE_GA_ID
const KEY = 'poeage-consent'

function load() {
  if (window.__analytics) return
  window.__analytics = true
  window.dataLayer = window.dataLayer || []
  const s = document.createElement('script')
  s.async = true
  if (GTM) {
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
    s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM}`
  } else {
    window.gtag = function gtag() { window.dataLayer.push(arguments) }
    window.gtag('js', new Date())
    window.gtag('config', GA)
    s.src = `https://www.googletagmanager.com/gtag/js?id=${GA}`
  }
  document.head.append(s)
}

// Renders nothing at all unless an analytics ID is configured.
export default function Analytics() {
  const [ask, setAsk] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => {
    if (!GTM && !GA) return
    const saved = localStorage.getItem(KEY)
    if (saved === 'yes') load()
    else if (!saved) setAsk(true)
  }, [])
  useEffect(() => { if (GTM && window.__analytics) window.dataLayer.push({ event: 'page_view_spa', page_path: pathname }) }, [pathname])
  if (!ask) return null
  const choose = (v) => { localStorage.setItem(KEY, v); setAsk(false); if (v === 'yes') load() }
  return (
    <section aria-label="Analytics choice" className="link-shape fixed inset-x-4 bottom-4 z-50 max-w-md border border-line bg-white p-6 shadow-xl sm:left-6 sm:right-auto">
      <p>May we use analytics cookies to see which pages are useful? <a href="/cookie-policy/" className="text-link">Cookie policy</a></p>
      <div className="mt-4 flex gap-3"><button type="button" className="btn btn-primary" onClick={() => choose('yes')}>Accept</button><button type="button" className="btn btn-line" onClick={() => choose('no')}>Decline</button></div>
    </section>
  )
}
