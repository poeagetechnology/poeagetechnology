import { SectionHead } from './ui'

export default function TechnologyGrid({ title, intro, items }) {
  return (
    <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.9fr]">
      <SectionHead title={title} dark>{intro}</SectionHead>
      <ul className="tech-floor grid grid-cols-2 gap-3 md:grid-cols-3">
        {items.map((t) => <li key={t} className="tech-tile link-shape-sm flex min-h-20 items-center px-4 py-3 font-medium leading-snug">{t}</li>)}
      </ul>
    </div>
  )
}
