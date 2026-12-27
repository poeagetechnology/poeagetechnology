// Structured data. Used only while prerendering, so none of this reaches the browser bundle.
import { SITE_URL as U, company as c } from './site'

const ORG = `${U}/#organization`
const country = (name) => ({ '@type': 'AdministrativeArea', name })

export const organization = {
  '@type': ['Organization', 'ProfessionalService'],
  '@id': ORG,
  name: c.name, legalName: c.legalName, url: `${U}/`,
  logo: { '@type': 'ImageObject', url: `${U}/logo-512.png`, width: 512, height: 512 },
  image: `${U}/og.png`,
  description: 'Technology company in Erode, Tamil Nadu, working in robotics and automation, artificial intelligence, enterprise and healthcare software, application development, digital marketing and e-learning.',
  foundingDate: c.founded,
  founder: { '@id': `${U}/leadership/#founder` },
  numberOfEmployees: { '@type': 'QuantitativeValue', value: 28 },
  email: c.email, telephone: c.phone,
  address: { '@type': 'PostalAddress', streetAddress: c.address.street, addressLocality: c.address.city, addressRegion: c.address.region, postalCode: c.address.postcode, addressCountry: c.address.country },
  hasMap: c.map,
  areaServed: [country('Erode'), country('Tamil Nadu'), { '@type': 'Country', name: 'India' }],
  contactPoint: { '@type': 'ContactPoint', contactType: 'sales', telephone: c.phone, email: c.email, areaServed: 'IN', availableLanguage: ['en', 'ta'] },
  sameAs: Object.values(c.social),
  knowsAbout: ['Robotics', 'Industrial automation', 'Computer vision', 'Artificial intelligence', 'CRM software', 'ERP software', 'Hospital management software', 'SaaS', 'Learning management systems'],
}
const founder = { '@type': 'Person', '@id': `${U}/leadership/#founder`, name: c.founder, honorificPrefix: 'Mr.', jobTitle: c.founderTitle, worksFor: { '@id': ORG }, url: `${U}/leadership/` }

export function graph({ path, meta, trail, service, faqs, product, article, list, image }) {
  const url = U + path
  const type = { '/about-us/': 'AboutPage', '/contact/': 'ContactPage', '/leadership/': 'ProfilePage', '/products/': 'CollectionPage', '/insights/': 'CollectionPage' }[path] ?? 'WebPage'
  const page = { '@type': type, '@id': `${url}#webpage`, url, name: meta.title, description: meta.description, inLanguage: 'en-IN', isPartOf: { '@id': `${U}/#website` }, about: { '@id': ORG } }
  if (path === '/leadership/') page.mainEntity = { '@id': founder['@id'] }
  const g = [organization, founder, { '@type': 'WebSite', '@id': `${U}/#website`, url: `${U}/`, name: c.name, publisher: { '@id': ORG }, inLanguage: 'en-IN' }, page]
  if (trail.length > 1) {
    page.breadcrumb = { '@id': `${url}#breadcrumb` }
    g.push({ '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: trail.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: U + p })) })
  }
  if (service) g.push({ '@type': 'Service', '@id': `${url}#service`, name: meta.crumb, serviceType: service, description: meta.description, url, provider: { '@id': ORG }, areaServed: organization.areaServed })
  if (product) g.push({ '@type': 'SoftwareApplication', '@id': `${url}#product`, name: product.name, applicationCategory: 'BusinessApplication', operatingSystem: 'Web', description: product.description, featureList: product.features, url, creator: { '@id': ORG }, publisher: { '@id': ORG } })
  if (article) g.push({ '@type': 'Article', '@id': `${url}#article`, headline: article.title, description: article.description, articleSection: article.category, datePublished: article.date, dateModified: article.updated, author: { '@type': 'Organization', '@id': ORG, name: c.name, url: `${U}/our-team/` }, publisher: { '@id': ORG }, mainEntityOfPage: { '@id': page['@id'] }, image, ...(article.refs.length && { citation: article.refs.map(([, u]) => u) }) })
  if (list) g.push({ '@type': 'ItemList', '@id': `${url}#list`, itemListElement: list.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, url: U + p })) })
  if (faqs?.length) g.push({ '@type': 'FAQPage', '@id': `${url}#faqs`, mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) })
  return { '@context': 'https://schema.org', '@graph': g }
}
