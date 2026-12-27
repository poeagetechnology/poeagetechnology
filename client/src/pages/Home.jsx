import { Link } from 'react-router'
import { seo } from '../content/seo'
import { ICON, RATIO, iconSrc, industryIcon, pageVisuals, still } from '../content/visuals'
import { company, stats } from '../site'
import { homeFaqs, industries, process } from '../content/company'
import { departments } from '../content/education'
import { articleIndex } from '../content/article-index'
import products from '../content/products.json'
import caseStudies from '../content/case-studies.json'
import { useSeo } from '../components/useSeo'
import { Arrow, Button, Faqs, SectionHead, TextLink } from '../components/ui'
import TechnologyEcosystem from '../components/TechnologyEcosystem'
import RoboticsExplorer from '../components/RoboticsExplorer'
import ThreeDServiceCard, { tilt } from '../components/ThreeDServiceCard'
import ThreeDTechnologyScene from '../components/ThreeDTechnologyScene'
import ProductCard from '../components/ProductCard'
import EnquirySection from '../components/EnquirySection'

const divisions = [
  ['Artificial Intelligence', 'Assistants, prediction and computer vision inside the software you already use.', '/artificial-intelligence/', 'brain'],
  ['Enterprise Software', 'CRM, ERP, billing and HR working from one set of records.', '/enterprise-software/', 'database'],
  ['Healthcare Technology', 'Medical CRM, medical ERP and hospital management.', '/healthcare-technology/', 'heart'],
  ['SaaS & Application Development', 'Websites, portals, mobile apps and subscription products.', '/saas-development/', 'laptop'],
  ['E-Learning & Digital Education', 'Learning platforms for colleges, schools and institutes.', '/e-learning/', 'cap'],
  ['Digital Marketing & SEO', 'Search, content and campaigns planned around real enquiries.', '/digital-marketing/', 'megaphone'],
]
const enterprise = [
  ['CRM Software', 'Every enquiry has an owner and a next step.', '/enterprise-software/crm-development/', 'funnel'],
  ['ERP Software', 'Purchase, stock, production and finance together.', '/enterprise-software/erp-development/', 'gears'],
  ['Billing Software', 'Fast invoices that update stock and dues.', '/products/billing-software/', 'pos'],
  ['HRMS', 'Attendance, leave, payroll and documents.', '/enterprise-software/', 'badge'],
  ['Inventory Management', 'Stock by item, batch and location.', '/enterprise-software/erp-development/', 'rack'],
  ['Business Automation', 'Approvals, reminders and reports that run themselves.', '/artificial-intelligence/business-automation/', 'cycle'],
]
const Scene = ({ path, className }) => <ThreeDTechnologyScene scene={pageVisuals[path][0]} tone={pageVisuals[path][1]} alt={pageVisuals[path][2]} ratio={RATIO.hero} width={1320} small={750} className={className} />
const visit = [
  ['Appointment', 'Slots by doctor and branch, with reminders', 'Appointment Management'],
  ['Registration', 'One patient ID and a full visit history', 'Patient Management'],
  ['Consultation', 'Notes, prescriptions and doctor schedules', 'Doctor Management'],
  ['Laboratory', 'Orders, samples and results', 'Laboratory Management'],
  ['Pharmacy', 'Batch, expiry and stock', 'Pharmacy Management'],
  ['Billing', 'Charges captured where care happens', 'Medical Billing'],
  ['Administration', 'Departments, staff and tariffs', 'Hospital Administration'],
  ['Reports', 'Collections, footfall and dues each morning', 'Healthcare Reporting'],
]
const lms = ['LMS Platforms', 'Student Management', 'Course Management', 'Online Assessments', 'Learning Analytics', 'Certificates', 'Instructor Dashboards', 'Institutional Administration']
const why = [
  ['Several disciplines, one team', 'Robotics, AI, software and design people work together, so a machine and its dashboard are planned at the same time.'],
  ['We build our own products', 'Running our own CRM, ERP and LMS products teaches us what breaks after launch.'],
  ['Healthcare experience in depth', 'Medical CRM and ERP are dedicated product lines with their own workflows.'],
  ['Plain advice before a proposal', 'If a simpler tool will do the job, we say so.'],
  ['Made to grow', 'Modular design lets you begin with one problem and add the rest later.'],
]

export function Component() {
  useSeo(seo['/'], '/')
  return (
    <>
      <section className="overflow-x-clip bg-linear-to-b from-tint to-white">
        <div className="mx-auto grid w-full max-w-[100rem] items-center gap-y-8 px-[clamp(1.25rem,4vw,2.5rem)] pb-10 pt-10 xl:grid-cols-[1fr_1.75fr] xl:gap-x-4 xl:pt-6">
          <div className="relative z-10 max-xl:max-w-3xl xl:pl-[max(0px,calc((min(100vw,100rem)-78rem)/2))]">
            <h1 className="h-page">{seo['/'].h1}</h1>
            <p className="lead mt-6 max-w-xl">From advanced robotics and artificial intelligence to enterprise software, healthcare technology and digital innovation, Poeage Technology delivers solutions that help businesses and industries move forward.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="#solutions">Explore Our Solutions <Arrow /></Button>
              <Button to="/products/" variant="line">Discover Poeage Products</Button>
            </div>
          </div>
          <TechnologyEcosystem />
        </div>
      </section>

      <section aria-label="Poeage Technology in figures" className="wrap">
        <dl className="grid gap-x-10 gap-y-8 border-y border-line py-10 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col">
              <dt className="order-2 mt-1 font-semibold">{s.label}<span className="mt-1 block text-sm font-normal text-muted">{s.note}</span></dt>
              <dd className="order-1 font-display text-5xl font-extrabold tracking-tighter text-brand">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="solutions" className="section wrap">
        <SectionHead title="Technology Expertise Across Multiple Domains">Our integrated technology ecosystem combines engineering, software development, artificial intelligence, automation and digital innovation to address modern business challenges.</SectionHead>
        <Link to="/robotics-automation/" {...tilt} className="card-3d link-shape-lg blueprint group mt-12 grid items-center overflow-hidden bg-brand-deep text-white lg:grid-cols-[1fr_1.3fr]">
          <div className="p-8 max-lg:order-2 lg:p-12">
            <h3 className="text-3xl font-bold tracking-tight lg:text-4xl">Robotics & Automation</h3>
            <p className="mt-4 max-w-md text-lg text-blue-100">Industrial robots, cobots, mobile robots, vision and custom machines, engineered around your process.</p>
            <span className="mt-6 inline-flex items-center gap-2 font-semibold group-hover:underline">Explore our flagship division <Arrow /></span>
          </div>
          <img src={still('robotics/hub')} srcSet={`${still('robotics/hub', true)} 750w, ${still('robotics/hub')} 1320w`} sizes="(min-width: 1024px) 640px, 92vw" width="1320" height="1100" alt={pageVisuals['/robotics-automation/'][2]} loading="lazy" decoding="async" className="stage-edge w-full" />
        </Link>
        <ul className="reveal mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {divisions.map(([title, text, to, icon]) => <li key={to}><ThreeDServiceCard title={title} text={text} to={to} icon={icon} /></li>)}
        </ul>
      </section>

      <section className="section bg-brand-deep text-white">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHead title="Engineering the Next Generation of Robotics" dark>We explore and develop intelligent robotics and automation capabilities designed for modern industrial, commercial, educational and specialized applications.</SectionHead>
            <Button to="/robotics-automation/" variant="light">Explore Robotics & Automation <Arrow /></Button>
          </div>
          <div className="reveal mt-14"><RoboticsExplorer start="Autonomous Mobile Robots" /></div>
        </div>
      </section>

      <section className="section wrap grid items-center gap-12 lg:grid-cols-2">
        <div className="link-shape-lg blueprint bg-brand-deep p-2"><Scene path="/artificial-intelligence/" /></div>
        <div>
          <SectionHead title="Transforming Business with Artificial Intelligence">Explore intelligent software, computer vision, machine learning, conversational AI and workflow automation designed to improve how organizations operate.</SectionHead>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {[['See', 'Vision systems that find defects, count and read codes'], ['Answer', 'Chat and voice agents in Tamil and English'], ['Predict', 'Demand, dues and stock forecasts from your own records'], ['Act', 'Workflows that create the task and tell the right person']].map(([a, b]) => <li key={a} className="grid grid-cols-[6rem_1fr] gap-4 py-4"><strong className="font-display text-lg text-brand">{a}</strong><span>{b}</span></li>)}
          </ul>
          <div className="mt-8"><Button to="/artificial-intelligence/">Explore AI Solutions <Arrow /></Button></div>
        </div>
      </section>

      <section className="section bg-tint">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.7fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead title="Smart Enterprise Software for Modern Businesses">Poeage develops enterprise technology that connects business processes, customer relationships, operational workflows and organizational data.</SectionHead>
            <div className="mt-8"><Button to="/enterprise-software/">Explore Enterprise Software <Arrow /></Button></div>
          </div>
          <ul className="reveal grid gap-5 sm:grid-cols-2">
            {enterprise.map(([t, d, to, icon]) => <li key={t}><ThreeDServiceCard title={t} text={d} to={to} icon={icon} /></li>)}
          </ul>
        </div>
      </section>

      <section className="section wrap">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <SectionHead title="Advancing Healthcare Through Intelligent Software">Our healthcare technology ecosystem focuses on medical CRM, medical ERP and hospital management solutions that support connected healthcare administration and operational workflows.</SectionHead>
            <div className="mt-8"><Button to="/healthcare-technology/">Explore Healthcare Solutions <Arrow /></Button></div>
          </div>
          <Scene path="/healthcare-technology/" />
        </div>
        <p className="mt-12 font-semibold">One patient visit, and the module behind each step</p>
        <ol className="mt-4 grid gap-px overflow-hidden rounded-[8px_40px_8px_40px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {visit.map(([step, text, mod]) => (
            <li key={step} className="bg-white p-6"><h3 className="text-lg">{step}</h3><p className="mt-1 text-muted">{text}</p><p className="mt-4 text-sm font-semibold text-brand">{mod}</p></li>
          ))}
        </ol>
        <p className="mt-6"><TextLink to="/healthcare-technology/medical-crm/">Medical CRM</TextLink>, <TextLink to="/healthcare-technology/medical-erp/">Medical ERP</TextLink> and <TextLink to="/healthcare-technology/hospital-management/">Hospital Management</TextLink></p>
      </section>

      <section className="border-y border-line">
        <div className="wrap grid divide-y divide-line lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {[
            ['Scalable SaaS Products Built for Business Growth', 'Explore Poeage’s portfolio of business-focused software products designed to support different industries and organizational requirements.', '/saas-development/', 'Explore SaaS development', 'cloud'],
            ['Digital Experiences Engineered for Performance', 'From corporate websites to enterprise applications and mobile platforms, Poeage delivers custom digital experiences built around usability, scalability and business objectives.', '/website-development/', 'Explore website development', 'browser'],
            ['Build a Stronger Digital Presence', 'Our digital marketing capabilities combine search optimization, performance marketing, content strategy and social media to help businesses strengthen their online presence.', '/digital-marketing/', 'Explore digital marketing', 'network'],
          ].map(([h, p, to, cta, icon]) => (
            <div key={to} className="flex flex-col py-12 lg:px-9 lg:py-16 lg:first:pl-0 lg:last:pr-0">
              <img src={iconSrc(icon)} width={ICON.w} height={ICON.h} alt="" loading="lazy" decoding="async" className="stage-edge -ml-3 mb-4 h-44 w-auto self-start" />
              <h2 className="text-2xl font-bold leading-tight tracking-tight">{h}</h2>
              <p className="mb-6 mt-4 text-muted">{p}</p>
              <TextLink to={to} className="mt-auto self-start">{cta}</TextLink>
              {to === '/website-development/' && <p className="mt-3 text-sm text-muted">Also: <TextLink to="/web-application-development/">web applications</TextLink> and <TextLink to="/mobile-app-development/">mobile apps</TextLink></p>}
            </div>
          ))}
        </div>
      </section>

      <section className="section wrap grid items-center gap-12 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <SectionHead title="Empowering Education Through Technology">Poeage’s education technology ecosystem supports structured digital learning across engineering, computer science, management, commerce, science, healthcare and professional development.</SectionHead>
          <ul className="mt-7 flex flex-wrap gap-2">{lms.map((t) => <li key={t} className="link-shape-sm bg-tint px-3.5 py-2 text-[0.94rem] font-medium">{t}</li>)}</ul>
          <div className="mt-8"><Button to="/e-learning/">Explore E-Learning <Arrow /></Button></div>
        </div>
        <Scene path="/e-learning/" />
        <dl className="grid gap-x-10 border-b border-line md:grid-cols-2 lg:col-span-2">
          {departments.map((d) => <div key={d.name} className="grid content-start gap-1 border-t border-line py-5 sm:grid-cols-[13rem_1fr] sm:gap-6"><dt className="font-display text-lg font-bold">{d.to === '/e-learning/' ? d.name : <Link to={d.to} className="hover:text-brand hover:underline">{d.name}</Link>}</dt><dd className="text-muted">{d.items.slice(0, 5).join(', ')}</dd></div>)}
        </dl>
      </section>

      <section className="section bg-tint">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHead title="Discover Technology Products Developed by Poeage">Explore our growing portfolio of 70+ ready products across enterprise software, healthcare, AI, automation, education and digital business solutions.</SectionHead>
            <Button to="/products/">Explore Our Products <Arrow /></Button>
          </div>
          <ul className="reveal mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{products.slice(0, 6).map((p) => <li key={p.slug}><ProductCard p={p} /></li>)}</ul>
        </div>
      </section>

      <section className="section wrap">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <div><SectionHead title="Industries we serve">The same engineering, applied to very different working days.</SectionHead><p className="mt-6"><TextLink to="/industries/">See solutions by industry</TextLink></p></div>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {industries.map((i) => <li key={i.name} className="grid grid-cols-[6.5rem_1fr] items-center gap-4 border-t border-line py-4"><img src={iconSrc(industryIcon[i.name])} width={ICON.w} height={ICON.h} alt="" loading="lazy" decoding="async" className="stage-edge w-full" /><div><h3 className="text-lg"><Link to={i.to} className="hover:text-brand hover:underline">{i.name}</Link></h3><p className="mt-1 text-muted">{i.systems.join(', ')}</p></div></li>)}
          </ul>
        </div>
      </section>

      <section className="wrap pb-[clamp(4rem,8vw,7rem)]">
        <SectionHead title="From first call to daily use" />
        <ol className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {process.map(([t, d], i) => <li key={t} className="flex gap-5"><span aria-hidden="true" className="link-shape-sm grid size-11 shrink-0 place-items-center bg-brand font-display font-bold text-white">{i + 1}</span><div><h3 className="text-xl">{t}</h3><p className="mt-1.5 text-muted">{d}</p></div></li>)}
        </ol>
      </section>

      <section className="section bg-brand text-white">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div><h2 className="h-section">Why Businesses Choose Poeage Technology</h2><p className="mt-6 max-w-sm text-lg text-blue-100"><strong className="block font-display text-white">Poeage Technology</strong>{company.tagline}</p></div>
          <ul className="space-y-7">{why.map(([t, d]) => <li key={t} className="border-l-2 border-cyan pl-6"><h3 className="text-xl">{t}</h3><p className="mt-1 max-w-[60ch] text-blue-100">{d}</p></li>)}</ul>
        </div>
      </section>

      <section className="section wrap grid gap-14 lg:grid-cols-2">
        <div>
          <SectionHead title="Leadership Driving Technology Innovation" />
          <p className="mt-6 font-display text-2xl font-bold">Mr. {company.founder}</p>
          <p className="text-brand">{company.founderTitle}</p>
          <p className="mt-4 max-w-lg text-muted">Under the leadership of Mr. {company.founder}, Poeage Technology is building an integrated technology ecosystem focused on robotics, AI, enterprise software and digital innovation.</p>
          <div className="mt-6"><Button to="/leadership/" variant="line">Discover Our Leadership</Button></div>
        </div>
        <div>
          <SectionHead title="A Team Driven by Technology and Innovation" />
          <p className="mt-6 max-w-lg text-lg text-muted">Our 28-member professional team brings together expertise across engineering, software development, robotics, AI, design, digital technology and business operations.</p>
          <div className="mt-6"><Button to="/our-team/" variant="line">Meet Our Team</Button></div>
          <h2 className="mt-12 text-2xl font-bold">Our Corporate Presence</h2>
          <dl className="mt-4 space-y-4">
            <div><dt className="font-semibold"><TextLink to="/locations/erode/">Erode, Tamil Nadu</TextLink></dt><dd className="text-muted">Primary physical office: {company.address.street}, {company.address.city} {company.address.postcode}</dd></div>
            <div><dt className="font-semibold">Guindy, Chennai</dt><dd className="text-muted">Corporate e-office presence. Meetings by appointment.</dd></div>
          </dl>
        </div>
      </section>

      {caseStudies.length > 0 && (
        <section className="section bg-tint"><div className="wrap"><SectionHead title="Customer success stories" /><ul className="mt-10 grid gap-6 md:grid-cols-3">{caseStudies.slice(0, 3).map((c) => <li key={c.title}><h3 className="text-xl">{c.title}</h3><p className="mt-2 text-muted">{c.summary}</p></li>)}</ul></div></section>
      )}

      <section className="section border-t border-line">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6"><SectionHead title="Ideas, Technology and Industry Insights" /><TextLink to="/insights/">All articles</TextLink></div>
          <ul className="mt-10 grid gap-10 md:grid-cols-3">
            {articleIndex.slice(0, 3).map((a) => <li key={a.slug} className="border-t-2 border-brand pt-5"><p className="text-sm text-muted">{a.category}</p><h3 className="mt-2 text-xl"><Link to={`/insights/${a.slug}/`} className="hover:text-brand hover:underline">{a.title}</Link></h3><p className="mt-2 text-muted">{a.description}</p></li>)}
          </ul>
        </div>
      </section>

      <Faqs items={homeFaqs} title="Frequently Asked Questions About Poeage Technology" className="border-t border-line" />
      <EnquirySection title="Let’s Build the Future of Technology Together." text="Whether you are exploring robotics, developing enterprise software, transforming healthcare operations or building an intelligent digital platform, connect with Poeage Technology to discuss your requirements." />
    </>
  )
}
