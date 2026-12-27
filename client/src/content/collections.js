export const collections = {
  '/products/': { lead: 'Every product listed here is developed and owned by Poeage. Search by name, industry or feature, then ask for a demonstration.', service: '', faqs: [] },
  '/products/healthcare/': {
    id: 'healthcare', service: 'Healthcare Software',
    lead: 'Two products cover the relationship side and the operational side of a clinic or hospital. They can be used separately or together.',
    h: 'Which one should you look at first?',
    rows: [
      ['Missed enquiries', 'Poeage Medical CRM records every call and message and follows up until the patient books.', '/products/poeage-medical-crm/'],
      ['Missed appointments', 'Medical CRM reminders and recall lists keep the schedule full.', '/healthcare-technology/medical-crm/'],
      ['Billing gaps', 'Poeage Medical ERP captures charges in the department where care happens.', '/products/poeage-medical-erp/'],
      ['Expired stock', 'Medical ERP tracks batches and expiry dates across pharmacy and stores.', '/healthcare-technology/medical-erp/'],
      ['Several branches', 'Both products support branch-wise work with combined reports for management.'],
    ],
    faqs: [
      ['Can we use Medical CRM and Medical ERP together?', 'Yes. The CRM handles enquiries, bookings and follow-ups, and the ERP handles departments, billing, stock and finance. Used together, they share patient identity, so details are not entered twice.'],
      ['Are these products certified medical devices?', 'No. They are administrative software. They do not diagnose, monitor or treat patients.'],
    ],
  },
  '/products/crm-erp/': {
    id: 'crm-erp', service: 'CRM Software',
    lead: 'Products for winning customers, running operations and keeping the books, for general businesses and for healthcare.',
    h: 'Match the product to the problem',
    rows: [
      ['Enquiries are being lost', 'Poeage CRM: every lead has an owner, a stage and a next date.', '/products/poeage-crm/'],
      ['Stock and accounts do not agree', 'Poeage ERP: purchase, inventory, sales and finance share records.', '/products/poeage-erp/'],
      ['Billing takes too long', 'Poeage Billing: quick invoices that update stock and dues.', '/products/billing-software/'],
      ['You run a clinic or hospital', 'Medical CRM and Medical ERP, with healthcare workflows.', '/products/healthcare/'],
      ['Nothing standard fits', 'Custom development for the steps that make you different.', '/enterprise-software/'],
    ],
    faqs: [
      ['Should we start with CRM or ERP?', 'Start with CRM if you are losing enquiries or cannot see your sales pipeline. Start with ERP if stock, purchase and accounts do not match. If both are true, begin with the one that costs you more each month.'],
      ['Can the products be customised?', 'Yes. Fields, stages, approvals, print formats and reports can be configured, and custom modules can be developed where needed.'],
    ],
  },
  '/products/ai-automation/': {
    id: 'ai-automation', service: 'AI & Machine Learning',
    lead: 'AI and automation modules that connect to your website, WhatsApp, CRM or ERP. Each one is set up for a single workflow and tested on your own data before launch.',
    h: 'Modules available for a demonstration',
    rows: [
      ['Enquiry assistant', 'Answers common questions on your website and WhatsApp, collects details and creates a lead.', '/artificial-intelligence/business-automation/'],
      ['Voice agent', 'Handles booking, reminder and status calls, with transfer to a person.', '/artificial-intelligence/business-automation/'],
      ['Document reader', 'Reads bills and forms, checks the fields and passes them for approval.', '/robotics-automation/robotic-process-automation/'],
      ['Knowledge assistant', 'Finds answers in your manuals and policies and shows the source.', '/artificial-intelligence/'],
      ['Workflow automation', 'Approvals, follow-ups and scheduled reports across your systems.', '/robotics-automation/robotic-process-automation/'],
    ],
    faqs: [
      ['Are these ready to use on the first day?', 'The base modules exist, but each needs your content, rules and connections. We set up one workflow, test it with your team and then switch it on.'],
      ['Do they work with software from other companies?', 'Usually, if the software has an API or supports exports. Where it has neither, robotic process automation may be an option.'],
    ],
  },
  '/products/education/': {
    id: 'education', service: 'E-Learning & LMS',
    lead: 'Software for teaching, assessment and administration in colleges, schools and training institutes.',
    h: 'What an institution can run on it',
    rows: [
      ['Courses and lessons', 'Video, documents and live classes, arranged by department and semester.', '/e-learning/'],
      ['Assessments', 'Assignments, quizzes and online examinations with question banks.'],
      ['Student administration', 'Enrolment, batches, attendance and fee status.'],
      ['Certificates', 'Issued on completion, in your institution’s name.'],
      ['Reports', 'Progress by student, course and department.'],
    ],
    faqs: [
      ['Is Poeage LMS suitable for schools as well as colleges?', 'Yes. Colleges usually organise it by department and semester, and schools by class and section. Training institutes can use batches and course durations.'],
      ['Can we use our own branding?', 'Yes. The logo, colours, domain name and certificates can carry your institution’s identity.'],
    ],
  },
}
