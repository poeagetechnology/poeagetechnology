import EnquiryForm from './EnquiryForm'
import { company, whatsappLink } from '../site'

export default function EnquirySection({ title = 'Tell us what you need', text = 'Describe the task or problem in your own words. We will reply with questions, an honest view of the options and the next step.', ...form }) {
  return (
    <section id="enquire" className="section bg-tint">
      <div className="wrap grid items-start gap-12 lg:grid-cols-[1fr_1.35fr]">
        <div>
          <h2 className="h-section">{title}</h2>
          <p className="lead mt-4 max-w-md">{text}</p>
          <dl className="mt-8 space-y-4">
            <div><dt className="text-sm text-muted">Call</dt><dd><a className="text-link text-lg" href={`tel:${company.phone}`}>{company.phoneDisplay}</a></dd></div>
            <div><dt className="text-sm text-muted">WhatsApp</dt><dd><a className="text-link text-lg" href={whatsappLink()}>Start a chat</a></dd></div>
            <div><dt className="text-sm text-muted">Email</dt><dd><a className="text-link text-lg" href={`mailto:${company.email}`}>{company.email}</a></dd></div>
          </dl>
        </div>
        <EnquiryForm {...form} />
      </div>
    </section>
  )
}
