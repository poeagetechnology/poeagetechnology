import { Link } from 'react-router'
import { seo } from '../content/seo'
import { articles } from '../content/articles'
import { useSeo } from '../components/useSeo'
import { Breadcrumbs, trailFor } from '../components/ui'

const path = '/insights/'
export function Component() {
  useSeo(seo[path], path)
  const [first, ...rest] = articles
  return (
    <div className="wrap pb-24 pt-8">
      <Breadcrumbs trail={trailFor(path)} />
      <h1 className="h-page mt-7 max-w-3xl">{seo[path].h1}</h1>
      <p className="lead mt-6 max-w-2xl">Practical guides for people who have to choose, buy or run technology.</p>
      <article className="link-shape-lg blueprint mt-12 bg-brand-deep p-8 text-white sm:p-14">
        <p className="text-cyan-300">{first.category}</p>
        <h2 className="mt-3 max-w-3xl text-3xl font-bold leading-tight sm:text-4xl"><Link to={`/insights/${first.slug}/`} className="hover:underline">{first.title}</Link></h2>
        <p className="mt-4 max-w-2xl text-lg text-blue-100">{first.description}</p>
      </article>
      <ul className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {rest.map((a) => <li key={a.slug} className="border-t-2 border-brand pt-5"><p className="text-sm text-muted">{a.category}</p><h2 className="mt-2 text-xl font-bold leading-snug"><Link to={`/insights/${a.slug}/`} className="hover:text-brand hover:underline">{a.title}</Link></h2><p className="mt-2 text-muted">{a.description}</p></li>)}
      </ul>
    </div>
  )
}
