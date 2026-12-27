import { createHmac } from 'node:crypto'
import nodemailer from 'nodemailer'

let prisma
async function saveToDatabase(enquiry) {
  if (!prisma) {
    const { PrismaClient } = await import('@prisma/client')
    prisma = new PrismaClient()
  }
  await prisma.enquiry.create({ data: enquiry })
}

let mailer
async function sendEmail(e) {
  const { SMTP_HOST, SMTP_PORT = '587', SMTP_USER, SMTP_PASS, MAIL_FROM, MAIL_TO } = process.env
  mailer ??= nodemailer.createTransport({
    host: SMTP_HOST, port: Number(SMTP_PORT), secure: SMTP_PORT === '465',
    auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
    connectionTimeout: 8000, socketTimeout: 8000,
  })
  const rows = [['Name', e.name], ['Company', e.company], ['Email', e.email], ['Phone', e.phone], ['Industry', e.industry], ['Service', e.service], ['Product', e.product], ['Page', e.page]]
  await mailer.sendMail({
    from: MAIL_FROM, to: MAIL_TO, replyTo: { name: e.name, address: e.email },
    subject: `Website enquiry: ${e.product ?? e.service} from ${e.name}`,
    text: `${rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n')}\n\n${e.message}\n`,
  })
}

async function sendToCrm(enquiry) {
  const body = JSON.stringify({ event: 'enquiry.created', enquiry })
  const headers = { 'Content-Type': 'application/json' }
  if (process.env.CRM_WEBHOOK_SECRET) headers['X-Signature-SHA256'] = createHmac('sha256', process.env.CRM_WEBHOOK_SECRET).update(body).digest('hex')
  const res = await fetch(process.env.CRM_WEBHOOK_URL, { method: 'POST', headers, body, signal: AbortSignal.timeout(8000) })
  if (!res.ok) throw new Error(`CRM webhook returned ${res.status}`)
}

/** Sends an enquiry everywhere that is configured. Returns true once it is safely in the database or the inbox. */
export async function deliver(enquiry) {
  const env = process.env
  const jobs = [
    env.DATABASE_URL && { name: 'database', durable: true, run: saveToDatabase },
    env.SMTP_HOST && env.MAIL_TO && { name: 'email', durable: true, run: sendEmail },
    env.CRM_WEBHOOK_URL && { name: 'crm', durable: false, run: sendToCrm },
  ].filter(Boolean)
  const results = await Promise.allSettled(jobs.map((j) => j.run(enquiry)))
  let safe = false
  results.forEach((r, i) => {
    if (r.status === 'fulfilled') safe ||= jobs[i].durable
    else console.error(`Enquiry delivery failed (${jobs[i].name}):`, r.reason?.message)
  })
  if (!jobs.some((j) => j.durable)) console.error('No DATABASE_URL or SMTP settings found, so enquiries cannot be accepted.')
  return safe
}
