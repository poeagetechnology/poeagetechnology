import { Link } from 'react-router'
import { RATIO, productScene, still } from '../content/visuals'
import { tilt } from './ThreeDServiceCard'

export default function ProductCard({ p, as: H = 'h3' }) {
  return (
    <article className="card-3d link-shape flex h-full flex-col border border-line bg-white" {...tilt}>
      <div className="card-stage rounded-[5px_29px_0_0] bg-linear-to-b from-tint to-white px-4 pt-3">
        <img src={still(productScene(p.slug), true)} width="640" height={640 / RATIO.product} alt="" loading="lazy" decoding="async" className="card-object stage-edge mx-auto h-52 w-full object-contain" />
      </div>
      <div className="flex grow flex-col p-7 pt-2">
      <p className={`text-sm font-medium ${p.availability === 'In development' ? 'text-[#8a4b00]' : 'text-brand'}`}>{p.availability}</p>
      <H className="mt-1 text-xl font-bold"><Link to={`/products/${p.slug}/`} className="hover:text-brand hover:underline">{p.name}</Link></H>
      <p className="text-sm text-muted">{p.category} · {p.industry}</p>
      <p className="mt-3 grow">{p.summary}</p>
      <div className="mt-6 flex gap-5"><Link className="text-link" to={`/products/${p.slug}/`} aria-label={`View details of ${p.name}`}>View details</Link><Link className="text-link" to={`/products/${p.slug}/#enquire`} aria-label={p.availability === 'In development' ? `Register interest in ${p.name}` : `Request a demo of ${p.name}`}>{p.availability === 'In development' ? 'Register interest' : 'Request demo'}</Link></div>
      </div>
    </article>
  )
}
