import { useId, useRef, useState } from 'react'
import { company, services, whatsappLink } from '../site'

const INDUSTRIES = ['Healthcare', 'Manufacturing', 'Textiles', 'Education', 'Retail and distribution', 'Logistics', 'Agriculture and food', 'Professional services', 'Other']

const validate = (d) => {
  const e = {}
  if (d.name.trim().length < 2) e.name = 'Enter your name.'
  if (!/^\S+@\S+\.\S{2,}$/.test(d.email.trim())) e.email = 'Enter a valid email address, such as name@company.com.'
  if (!/^\+?[\d\s()-]{8,20}$/.test(d.phone.trim())) e.phone = 'Enter a phone number with at least 8 digits.'
  if (d.message.trim().length < 10) e.message = 'Describe your requirement in a sentence or two.'
  return e
}

export default function EnquiryForm({ service = '', product = '', submitLabel = 'Send enquiry' }) {
  const id = useId()
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | failed
  const started = useRef(0)
  const formRef = useRef(null)

  async function onSubmit(event) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget))
    const found = validate(data)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) return formRef.current.elements[first].focus()
    setStatus('sending')
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, product, page: window.location.pathname, elapsedMs: started.current ? Date.now() - started.current : 0 }),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('sent')
      window.dataLayer?.push({ event: 'generate_lead', service: data.service })
    } catch {
      setStatus('failed')
    }
  }

  if (status === 'sent') {
    return (
      <div role="status" className="link-shape border border-line bg-white p-8 text-ink">
        <h3 className="text-2xl">Enquiry sent</h3>
        <p className="mt-3 text-muted">Thank you. Our team will reply by email or phone. If it is urgent, call {company.phoneDisplay}.</p>
      </div>
    )
  }

  const field = (name, label, props = {}) => {
    const { as: Tag = 'input', children, hint, ...rest } = props
    const err = errors[name]
    return (
      <div className={props.className}>
        <label htmlFor={`${id}-${name}`} className="mb-1.5 block text-sm font-semibold">{label}{!rest.required && <span className="font-normal text-muted"> (optional)</span>}</label>
        <Tag id={`${id}-${name}`} name={name} aria-invalid={err ? 'true' : undefined} aria-describedby={err ? `${id}-${name}-e` : undefined} {...rest} className="field">{children}</Tag>
        {err && <p id={`${id}-${name}-e`} className="mt-1.5 text-sm font-medium text-[#b42318]">{err}</p>}
      </div>
    )
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} onFocus={() => { started.current ||= Date.now() }} noValidate className="link-shape-lg relative grid gap-5 border border-line bg-white p-6 text-ink sm:grid-cols-2 sm:p-9">
      {field('name', 'Name', { required: true, autoComplete: 'name', maxLength: 100 })}
      {field('company', 'Company', { autoComplete: 'organization', maxLength: 150 })}
      {field('email', 'Email', { required: true, type: 'email', autoComplete: 'email', maxLength: 200 })}
      {field('phone', 'Phone', { required: true, type: 'tel', autoComplete: 'tel', maxLength: 20 })}
      {field('industry', 'Industry', { as: 'select', defaultValue: '', children: <><option value="">Select an industry</option>{INDUSTRIES.map((i) => <option key={i}>{i}</option>)}</> })}
      {field('service', 'Interested in', { as: 'select', required: true, defaultValue: service || 'Something else', children: services.map((s) => <option key={s}>{s}</option>) })}
      {field('message', 'Project requirements', { as: 'textarea', required: true, rows: 4, maxLength: 4000, className: 'sm:col-span-2', defaultValue: product ? `I would like a demonstration of ${product}.` : '' })}
      <div aria-hidden="true" className="absolute left-[-9999px]"><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
        <button type="submit" disabled={status === 'sending'} className="btn btn-primary disabled:opacity-60">{status === 'sending' ? 'Sending…' : submitLabel}</button>
        <p className="text-sm text-muted">We use these details only to respond to you. See our <a className="text-link" href="/privacy-policy/">privacy policy</a>.</p>
      </div>
      <div role="alert" className="sm:col-span-2">
        {status === 'failed' && <p className="border-l-4 border-[#b42318] pl-4 text-[#7a1a12]">Your enquiry could not be sent. Nothing you typed is lost, so you can try again. You can also <a className="text-link" href={whatsappLink()}>message us on WhatsApp</a> or call {company.phoneDisplay}.</p>}
      </div>
    </form>
  )
}
