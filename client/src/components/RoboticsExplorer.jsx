import { useState } from 'react'
import { STATUS, roboticsCategories } from '../content/robotics'
import { RATIO, still } from '../content/visuals'
import ThreeDTechnologyScene from './ThreeDTechnologyScene'
import { Arrow, Button } from './ui'

const groups = [...new Set(roboticsCategories.map((c) => c.group))]

export default function RoboticsExplorer({ start = 'Industrial Robotics' }) {
  const [active, setActive] = useState(() => roboticsCategories.findIndex((c) => c.name === start))
  const cat = roboticsCategories[active]
  return (
    <>
      {/* Below lg every group is an accordion, so all the text is still in the HTML. */}
      <div className="divide-y divide-white/15 border-y border-white/15 lg:hidden">
        {groups.map((g, gi) => (
          <details key={g} open={gi === 0} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between py-4 [&::-webkit-details-marker]:hidden"><h3 className="text-lg text-white">{g}</h3><span aria-hidden="true" className="text-2xl leading-none text-cyan-300 transition-transform group-open:rotate-45">+</span></summary>
            <ul className="space-y-6 pb-6">
              {roboticsCategories.filter((c) => c.group === g).map((c) => (
                <li key={c.name} className="grid grid-cols-[7.5rem_1fr] items-start gap-4 sm:grid-cols-[14rem_1fr] sm:items-center">
                  <img src={still(c.scene)} width="900" height="750" alt="" loading="lazy" decoding="async" className="stage-edge w-full" />
                  <div><h4 className="font-bold text-white">{c.name}</h4>
                  <p className="text-sm font-medium text-cyan-300">{STATUS[c.status]}</p>
                  <p className="mt-1 text-blue-100">{c.text}</p></div>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
      <div className="hidden gap-14 lg:grid lg:grid-cols-[1.1fr_1fr]">
        <div className="columns-2 gap-8">
          {groups.map((g) => (
            <div key={g} className="mb-7 break-inside-avoid">
              <h3 className="mb-2 text-base text-white">{g}</h3>
              <ul>
                {roboticsCategories.map((c, i) => c.group === g && (
                  <li key={c.name}>
                    <button type="button" aria-pressed={i === active} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}
                      className={`link-shape-sm w-full cursor-pointer px-3 py-2 text-left text-[0.95rem] transition-colors ${i === active ? 'bg-cyan font-semibold text-brand-deep' : 'text-blue-100 hover:bg-white/10'}`}>
                      {c.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="sticky top-28 self-start">
          <div className="link-shape-lg blueprint border border-white/15 p-2">
            <ThreeDTechnologyScene scene={cat.scene} tone="dark" alt={`3D illustration: ${cat.name.toLowerCase()}`} ratio={RATIO.area} width={900} />
          </div>
          <div className="mt-6 min-h-56" aria-live="polite">
            <p className="font-medium text-cyan-300">{STATUS[cat.status]}</p>
            <h3 className="mt-1 text-2xl text-white">{cat.name}</h3>
            <p className="mt-2 text-blue-100">{cat.text}</p>
            <p className="mt-3 text-sm text-blue-200">For example: {cat.uses.join(', ').toLowerCase()}</p>
            <div className="mt-5"><Button to={cat.to} variant="dark">See this area <Arrow /></Button></div>
          </div>
        </div>
      </div>
    </>
  )
}
