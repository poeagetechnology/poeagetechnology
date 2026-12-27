import { seo } from '../content/seo'
import { industries } from '../content/company'
import { ICON, iconSrc, industryIcon } from '../content/visuals'
import { useSeo } from '../components/useSeo'
import { Breadcrumbs, TextLink, trailFor } from '../components/ui'
import EnquirySection from '../components/EnquirySection'

const path = '/industries/'
export function Component() {
  useSeo(seo[path], path)
  return (
    <>
      <div className="wrap pb-14 pt-8"><Breadcrumbs trail={trailFor(path)} /><h1 className="h-page mt-7 max-w-3xl">{seo[path].h1}</h1><p className="lead mt-6 max-w-2xl">A hospital, a weaving unit and a college have little in common on an ordinary day. We start from how each one works and choose the technology afterwards.</p></div>
      <section className="wrap pb-20" aria-label="Industries">
        <ul>{industries.map((i) => (
          <li key={i.name} className="group grid items-center gap-x-10 gap-y-3 border-t border-line py-7 md:grid-cols-[13rem_1fr] lg:grid-cols-[13rem_1fr_1.4fr_1fr]">
            <div className="link-shape bg-linear-to-b from-tint to-white md:row-span-3 lg:row-span-1"><img src={iconSrc(industryIcon[i.name])} width={ICON.w} height={ICON.h} alt="" loading="lazy" decoding="async" className="stage-edge mx-auto h-40 w-auto transition-transform duration-500 group-hover:scale-105" /></div>
            <h2 className="text-2xl font-bold">{i.name}</h2>
            <p className="text-lg text-muted">{i.text}</p>
            <div><p className="font-medium">{i.systems.join(', ')}</p><TextLink to={i.to} className="mt-2 inline-block">Solutions for {i.name.toLowerCase()}</TextLink></div>
          </li>
        ))}</ul>
      </section>
      <EnquirySection title="Do not see your industry?" text="Most of our work transfers. Describe what your organisation does and where time or money is being lost, and we will tell you whether we can help." />
    </>
  )
}
