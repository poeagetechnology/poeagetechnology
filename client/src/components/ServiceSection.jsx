const tones = { plain: '', tint: 'bg-tint', dark: 'blueprint bg-brand-deep text-white' }
/** Page section with consistent spacing. Its content rises gently as it scrolls in, where the browser supports it. */
export default function ServiceSection({ tone = 'plain', id, children }) {
  return <section id={id} className={`${tones[tone]} ${tone === 'plain' ? 'py-[clamp(2.25rem,3.6vw,3.25rem)]' : 'section'}`}><div className="reveal">{children}</div></section>
}
