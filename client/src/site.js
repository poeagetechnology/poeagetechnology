// Single source of truth for company facts. Name, address and phone must match the
// Google Business Profile exactly, so change them here and nowhere else.
export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://www.poeagetechnology.com').replace(/\/$/, '')

export const company = {
  name: 'Poeage Technology',
  legalName: 'Poeage Technology Private Limited',
  founded: '2023',
  founder: 'Gowrishankar Gunasekaran',
  founderTitle: 'Founder & Managing Director',
  email: 'info@poeage.com',
  phone: '+917358039616',
  phoneDisplay: '+91 73580 39616',
  whatsapp: '917358039616',
  address: {
    street: '36A, Main Road, Kavandhapadi',
    city: 'Erode',
    region: 'Tamil Nadu',
    postcode: '638455',
    country: 'IN',
  },
  eOffice: 'Guindy, Chennai, Tamil Nadu',
  map: 'https://maps.app.goo.gl/vSACbdNxtd5eqruD8',
  tagline: 'Engineering the Future Through Technology, Robotics, AI & Digital Innovation.',
  social: {
    linkedin: 'https://www.linkedin.com/in/poeage-technology-private-limited-aa09183a6/',
    x: 'https://x.com/PoeageTech',
    youtube: 'https://www.youtube.com/@PoeageTechnology',
    instagram: 'https://www.instagram.com/poeage_technology/',
  },
  mission:
    'To build accessible, intelligent and scalable technology solutions that empower businesses, industries and educational institutions.',
  vision:
    'To become a globally recognized technology and innovation ecosystem delivering meaningful impact through robotics, AI, enterprise software and digital transformation.',
}

export const stats = [
  { value: '70+', label: 'Ready products', note: 'Software products and modules available to deploy or configure' },
  { value: '100+', label: 'Customers handled', note: 'Customers served across all divisions since the company began' },
  { value: '28', label: 'Team members', note: 'Professionals across engineering, design, marketing and operations' },
  { value: '2–5 yrs', label: 'Team experience', note: 'Typical professional experience of a team member' },
]

export const whatsappLink = (text = 'Hello Poeage Technology, I would like to discuss a requirement.') =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`

// The enquiry API accepts exactly these values (server/src/enquiries.js holds the same list; a test compares them).
export const services = [
  'Robotics & Automation',
  'AI & Machine Learning',
  'CRM Software',
  'ERP Software',
  'Healthcare Software',
  'Billing Software',
  'SaaS Development',
  'Website Development',
  'Web Application Development',
  'Mobile App Development',
  'Digital Marketing & SEO',
  'E-Learning & LMS',
  'Something else',
]
