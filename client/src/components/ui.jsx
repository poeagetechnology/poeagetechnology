import { Link as RouterLink } from 'react-router'
import { ArrowRight, ChevronRight } from 'lucide-react'
import { seo } from '../content/seo'

export function Arrow() {
  return <ArrowRight aria-hidden="true" size={18} strokeWidth={2.2} className="shrink-0" />
}

export function Button({ to, variant = 'primary', children, ...rest }) {
  const cls = { primary: 'btn btn-primary', light: 'btn btn-light', line: 'btn btn-line', dark: 'btn btn-line-dark' }[variant]
  if (/^(https?:|mailto:|tel:|#)/.test(to)) return <a href={to} className={cls} {...rest}>{children}</a>
  return <RouterLink to={to} className={cls} {...rest}>{children}</RouterLink>
}

export function TextLink({ to, children, className = '' }) {
  return <RouterLink to={to} className={`text-link ${className}`}>{children}</RouterLink>
}

export function SectionHead({ title, children, dark, className = '' }) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <h2 className="h-section">{title}</h2>
      {children && <p className={`lead mt-4 ${dark ? '!text-blue-100' : ''}`}>{children}</p>}
    </div>
  )
}

// trail: [[label, path], ...]; the last entry is the current page
export function Breadcrumbs({ trail, dark }) {
  return (
    <nav aria-label="Breadcrumb" className={`text-sm ${dark ? 'text-blue-200' : 'text-muted'}`}>
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
        {trail.map(([label, path], i) => (
          <li key={path} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight aria-hidden="true" size={14} />}
            {i < trail.length - 1 ? <RouterLink to={path} className={`py-1 hover:underline ${dark ? 'hover:text-white' : 'hover:text-brand'}`}>{label}</RouterLink> : <span aria-current="page" className={dark ? 'text-white' : 'text-ink'}>{label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function trailFor(path) {
  const parts = path.split('/').filter(Boolean)
  const trail = [['Home', '/']]
  parts.forEach((_, i) => {
    const p = `/${parts.slice(0, i + 1).join('/')}/`
    if (seo[p]) trail.push([seo[p].crumb, p])
  })
  return trail
}

export function Faqs({ items, title = 'Common questions', className = '' }) {
  return (
    <section className={`section ${className}`} id="faq">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_2fr]">
        <h2 className="h-section">{title}</h2>
        <div className="divide-y divide-line border-y border-line">
          {items.map(([q, a]) => (
            <details key={q} className="group">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                <h3 className="text-lg">{q}</h3>
                <span aria-hidden="true" className="mt-1 text-2xl leading-none text-brand transition-transform duration-200 group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-[65ch] pb-6 text-muted">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function DataTable({ head, rows, caption }) {
  return (
    <div className="table-scroll" tabIndex={0} role="region" aria-label={caption}>
      <table className={`w-full border-collapse text-left ${head.length > 2 ? "min-w-[34rem]" : ""}`}>
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>{head.map((h, i) => <th key={i} scope="col" className="border-b-2 border-brand py-3 pr-6 font-display font-bold">{h || <span className="sr-only">Aspect</span>}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.join('|')} className="border-b border-line align-top">
              {r.map((c, i) => i === 0
                ? <th key={i} scope="row" className="py-4 pr-6 font-semibold">{c}</th>
                : <td key={i} className="py-4 pr-6 text-muted">{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
