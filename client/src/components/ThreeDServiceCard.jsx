import { Link } from 'react-router'
import { ICON, iconSrc } from '../content/visuals'
import { Arrow } from './ui'

const fine = () => window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches
/** Spread on a card to make it lean towards the pointer. */
export const tilt = {
  onPointerMove(e) { if (e.pointerType !== 'mouse' || !fine()) return; const r = e.currentTarget.getBoundingClientRect(), s = e.currentTarget.style; s.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 9}deg`); s.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * 7}deg`) },
  onPointerLeave(e) { e.currentTarget.style.removeProperty('--rx'); e.currentTarget.style.removeProperty('--ry') },
}

/** Card with a rendered 3D object. Without `to` its button leads to the enquiry form on the same page. */
export default function ThreeDServiceCard({ title, text, icon, category, to, as: H = 'h3' }) {
  return (
    <article className="card-3d link-shape group grid h-full grid-cols-[7.5rem_1fr] border sm:flex sm:flex-col border-line bg-white" {...tilt}>
      <div className="card-stage flex items-center rounded-[5px_0_5px_29px] bg-linear-to-b from-tint to-white p-2 sm:block sm:rounded-[5px_29px_0_0] sm:px-6 sm:pb-0 sm:pt-5">
        <img src={iconSrc(icon)} width={ICON.w} height={ICON.h} alt="" loading="lazy" decoding="async" className="card-object stage-edge mx-auto w-full sm:h-40 sm:w-auto" />
      </div>
      <div className="flex grow flex-col p-4 pb-2 sm:p-6 sm:pt-3">
        {category && <p className="text-sm font-medium text-brand">{category}</p>}
        <H className="mt-1 text-lg sm:text-xl">{title}</H>
        <p className="mt-1 grow sm:mt-2 text-muted">{text}</p>
        {to ? <Link to={to} aria-label={`Explore ${title}`} className="card-link">Explore <Arrow /></Link> : <a href="#enquire" aria-label={`Ask about ${title}`} className="card-link">Ask about this <Arrow /></a>}
      </div>
    </article>
  )
}
