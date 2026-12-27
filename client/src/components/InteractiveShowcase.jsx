import { useState } from 'react'
import { ICON, RATIO, iconSrc, productScene, productVisuals } from '../content/visuals'
import ThreeDTechnologyScene from './ThreeDTechnologyScene'

/** A product on its device, with one platform per feature. Choosing a feature raises it in the scene. */
export default function InteractiveShowcase({ p, priority, heading }) {
  const v = productVisuals[p.slug]
  const [active, setActive] = useState(0)
  return (
    <div>
      <ThreeDTechnologyScene scene={productScene(p.slug)} alt={`Illustration of ${p.name} with an object for each feature: ${p.features.join(', ').toLowerCase()}`} ratio={RATIO.product} width={1100} small={640} priority={priority} extra={{ active }}
        whenStill={active > 0 && <img src={iconSrc(v.icons[active])} width={ICON.w} height={ICON.h} alt="" className="link-shape absolute left-2 top-2 h-24 w-auto border border-line bg-white p-2 shadow-lg shadow-blue-950/10" />} />
      {heading && <h2 className="mt-2 text-xl font-bold">{heading}</h2>}
      <div role="group" aria-label={`Features of ${p.name}`} className="mt-3 grid gap-2 sm:grid-cols-2">
        {p.features.map((f, i) => (
          <button key={f} type="button" aria-pressed={i === active} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)}
            className={`link-shape-sm flex min-h-14 cursor-pointer items-center gap-3 border px-3 py-1.5 text-left font-medium transition-colors ${i === active ? 'border-brand bg-brand text-white' : 'border-line bg-white hover:border-brand'}`}>
            <img src={iconSrc(v.icons[i])} width={ICON.w} height={ICON.h} alt="" loading="lazy" className={`h-11 w-auto rounded-[3px_10px_3px_10px] ${i === active ? 'bg-white' : 'bg-tint'}`} />{f}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm text-muted">Illustration only, not a screenshot of the product.</p>
    </div>
  )
}
