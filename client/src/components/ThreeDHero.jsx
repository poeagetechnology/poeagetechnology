import { HOME_SCENE, RATIO } from '../content/visuals'
import { Breadcrumbs, trailFor } from './ui'
import ThreeDTechnologyScene from './ThreeDTechnologyScene'

/** Page opening with its own 3D scene. visual: [scene, tone, alt] */
export default function ThreeDHero({ path, h1, lead, visual, trail, children }) {
  const [scene, tone, alt] = visual, dark = tone === 'dark', [ratio, width, small] = scene === HOME_SCENE ? [RATIO.home, 1600, 750] : scene.startsWith('product') ? [RATIO.product, 1100, 640] : [RATIO.hero, 1320, 750]
  return (
    <div className={dark ? 'blueprint bg-brand-deep text-white' : 'bg-linear-to-b from-tint to-white'}>
      <div className="mx-auto grid w-full max-w-[90rem] items-center gap-x-6 gap-y-8 px-[clamp(1.25rem,4vw,2.5rem)] pb-12 pt-8 lg:grid-cols-[1fr_1.18fr] lg:pb-14">
        <div className="lg:pl-[max(0px,calc((min(100vw,90rem)-78rem)/2))]">
          <Breadcrumbs trail={trail ?? trailFor(path)} dark={dark} />
          <h1 className="h-page mt-7">{h1}</h1>
          <p className={`lead mt-6 max-w-xl ${dark ? '!text-blue-100' : ''}`}>{lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">{children}</div>
        </div>
        <ThreeDTechnologyScene scene={scene} tone={tone} alt={alt} priority ratio={ratio} width={width} small={small} sizes="(min-width: 1024px) 700px, 92vw" />
      </div>
    </div>
  )
}
