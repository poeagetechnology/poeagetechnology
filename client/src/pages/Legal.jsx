import { useLocation } from 'react-router'
import { seo } from '../content/seo'
import { legal, UPDATED } from '../content/legal'
import { useSeo } from '../components/useSeo'
import { Breadcrumbs, trailFor } from '../components/ui'
export function Component() {
  const path = useLocation().pathname.replace(/\/?$/, '/')
  useSeo(seo[path], path)
  return (
    <article className="mx-auto max-w-[48rem] px-5 pb-24 pt-8">
      <Breadcrumbs trail={trailFor(path)} />
      <h1 className="h-page mt-7">{seo[path].h1}</h1>
      <p className="mt-4 text-muted">Last updated <time dateTime={UPDATED}>{new Date(UPDATED).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}</time></p>
      {legal[path].map(([h, ps]) => <section key={h} className="mt-9"><h2 className="text-xl font-bold">{h}</h2>{ps.map((p) => <p key={p} className="mt-2.5 text-muted">{p}</p>)}</section>)}
    </article>
  )
}
