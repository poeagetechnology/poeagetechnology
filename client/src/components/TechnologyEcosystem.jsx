import { useCallback, useMemo, useRef } from 'react'
import { Link, useNavigate } from 'react-router'
import anchors from '../content/home-anchors.json'
import { HOME_SCENE, RATIO } from '../content/visuals'
import ThreeDTechnologyScene from './ThreeDTechnologyScene'

const links = [
  ['robotics', 'Robotics & Automation', '/robotics-automation/'], ['ai', 'Artificial intelligence', '/artificial-intelligence/'], ['enterprise', 'Enterprise software', '/enterprise-software/'],
  ['healthcare', 'Healthcare', '/healthcare-technology/'], ['saas', 'SaaS', '/saas-development/'], ['mobile', 'Mobile apps', '/mobile-app-development/'], ['marketing', 'Digital marketing', '/digital-marketing/'], ['learning', 'E-learning', '/e-learning/'],
]

/** Homepage opening: the robotics core with every other division around it. The labels are real links that follow the 3D objects. */
export default function TechnologyEcosystem() {
  const labels = useRef({}), navigate = useNavigate()
  const extra = useMemo(() => ({ onPick: (to) => navigate(to) }), [navigate])
  const place = useCallback((a) => { for (const id in a) { const s = labels.current[id]?.style; if (s) { s.left = `${a[id][0]}%`; s.top = `${a[id][1]}%` } } }, [])
  return (
    <ThreeDTechnologyScene scene={HOME_SCENE} priority ratio={RATIO.home} width={1600} small={750} sizes="(min-width: 1280px) 960px, 92vw" extra={extra} onAnchors={place}
      alt="A robot arm assembling the Poeage mark, linked to platforms for AI, enterprise software, healthcare, SaaS, mobile apps, digital marketing and e-learning">
      <ul aria-label="Poeage divisions" className="hidden md:block">
        {links.map(([id, label, to], i) => (
          <li key={id} ref={(el) => { labels.current[id] = el }} style={{ left: `${anchors[id][0]}%`, top: `${anchors[id][1]}%` }} className="absolute -translate-x-1/2">
            <Link to={to} draggable="false" className={`link-shape-sm block whitespace-nowrap border font-semibold shadow-md shadow-blue-950/10 transition-colors ${i === 0 ? 'border-brand bg-brand px-4 py-2 text-white hover:bg-[#17338c]' : 'border-line bg-white px-3 py-1.5 text-sm hover:border-brand hover:text-brand'}`}>{label}</Link>
          </li>
        ))}
      </ul>
    </ThreeDTechnologyScene>
  )
}
