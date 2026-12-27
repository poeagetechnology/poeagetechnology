import { z } from 'zod'

// Must match `services` in client/src/site.js. server/test/enquiries.test.js compares the two.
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

// Single-line fields must not contain line breaks, which also keeps them safe in email headers.
const line = (max) => z.string().trim().max(max).regex(/^[^\r\n]*$/)
const optional = (max) => line(max).optional().transform((v) => v || null)

export const enquirySchema = z.object({
  name: line(100).min(2),
  company: optional(150),
  email: z.email().trim().max(200),
  phone: line(20).regex(/^\+?[\d\s()-]{8,20}$/),
  industry: optional(60),
  service: z.enum(services),
  product: optional(80),
  message: z.string().trim().min(10).max(4000),
  page: optional(200),
})

// Bots fill the hidden field or submit almost instantly. Real people do neither.
export const looksAutomated = (body) => Boolean(body?.website) || (Number(body?.elapsedMs) > 0 && Number(body.elapsedMs) < 1500)
