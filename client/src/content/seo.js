// path: [crumb, title, meta description, h1]
const pages = {
  '/': ['Home', 'Poeage Technology | IT, Robotics & Software Company in Erode', 'Poeage Technology Private Limited delivers robotics, AI, CRM, ERP, SaaS, healthcare software, e-learning and digital solutions from Erode, Tamil Nadu.', 'Building Intelligent Technology for a Smarter Tomorrow.'],
  '/about-us/': ['About Us', 'About Poeage Technology | Technology & Innovation Company', 'Discover Poeage Technology Private Limited, an Erode-based technology company delivering robotics, AI, enterprise software and digital innovation.', 'About Poeage Technology – Driving Innovation Through Technology'],
  '/leadership/': ['Leadership', 'Mr. Gowrishankar Gunasekaran | Founder of Poeage Technology', 'Meet Mr. Gowrishankar Gunasekaran, Founder and Managing Director of Poeage Technology Private Limited.', 'Leadership Behind Poeage Technology'],
  '/our-team/': ['Our Team', 'Our Team | Poeage Technology Private Limited', 'Meet the 28-member Poeage Technology team working across software, robotics, AI, automation, digital technology and education.', 'Meet the Team Behind Poeage Technology'],
  '/industries/': ['Industries', 'Industry Technology Solutions | Poeage Technology', 'Explore Poeage technology solutions for healthcare, manufacturing, education, retail, business, logistics and other industries.', 'Technology Solutions for Every Industry'],

  '/robotics-automation/': ['Robotics & Automation', 'Robotics & Automation Solutions | Poeage Technology', 'Explore robotics, industrial automation, AI robotics, computer vision and custom automation engineering capabilities at Poeage Technology.', 'Robotics & Automation – Engineering the Future'],
  '/robotics-automation/industrial-robotics/': ['Industrial Robotics', 'Industrial Robotics Solutions | Poeage Technology', 'Discover industrial robotics and automation engineering solutions for manufacturing, production, inspection and smart factory applications.', 'Industrial Robotics & Smart Manufacturing Solutions'],
  '/robotics-automation/collaborative-robots/': ['Collaborative Robots', 'Collaborative Robots & Cobot Solutions | Poeage Technology', 'Explore collaborative robotics concepts and engineering capabilities for human-centered industrial automation.', 'Collaborative Robotics for Modern Industries'],
  '/robotics-automation/amr-agv/': ['AMR & AGV', 'AMR & AGV Automation Solutions | Poeage Technology', 'Explore autonomous mobile robotics and guided vehicle automation applications for warehouses, manufacturing and logistics.', 'Autonomous Mobile Robots & Automated Guided Vehicles'],
  '/robotics-automation/robotic-process-automation/': ['Robotic Process Automation', 'Robotic Process Automation | Poeage Technology', 'Discover robotic process automation and workflow solutions designed to streamline repetitive business operations.', 'Robotic Process Automation for Smarter Businesses'],
  '/robotics-automation/ai-robotics/': ['AI Robotics & Vision', 'AI Robotics & Computer Vision Solutions | Poeage', 'Explore AI robotics, computer vision, intelligent perception and machine learning capabilities for next-generation automation.', 'AI Robotics & Intelligent Computer Vision'],
  '/robotics-automation/custom-robotics/': ['Custom Robotics', 'Custom Robotics Development | Poeage Technology', 'Explore custom robotics engineering, automation development and research capabilities for industry-specific applications.', 'Custom Robotics Engineering & Development'],

  '/artificial-intelligence/': ['AI & Machine Learning', 'AI & Machine Learning Development | Poeage Technology', 'Explore AI, machine learning, computer vision and intelligent software development solutions from Poeage Technology.', 'Artificial Intelligence & Machine Learning Solutions'],
  '/artificial-intelligence/business-automation/': ['AI Business Automation', 'AI Business Automation | Poeage Technology', 'Automate business workflows with intelligent chatbots, AI voice agents and custom AI-powered business solutions.', 'AI-Powered Business Automation Solutions'],

  '/enterprise-software/': ['Enterprise Software', 'Enterprise Software Development Company | Poeage', 'Build scalable enterprise software with Poeage Technology, including CRM, ERP, healthcare management and business automation systems.', 'Enterprise Software Solutions for Growing Businesses'],
  '/enterprise-software/crm-development/': ['CRM Development', 'CRM Software Development in Erode | Poeage Technology', 'Discover Poeage CRM solutions for customer management, sales operations, lead tracking, business workflows and reporting.', 'Custom CRM Software Development for Businesses'],
  '/enterprise-software/erp-development/': ['ERP Development', 'ERP Software Development in Erode | Poeage Technology', 'Explore custom ERP solutions for business operations, inventory, finance, administration, reporting and workflow management.', 'ERP Software Development & Business Management Solutions'],
  '/healthcare-technology/': ['Healthcare Technology', 'Healthcare Software Development | Poeage Technology', 'See how Poeage healthcare software connects patients, doctors, appointments, billing, pharmacy, laboratory and hospital administration.', 'Healthcare Technology for Clinics & Hospitals'],
  '/healthcare-technology/medical-crm/': ['Medical CRM', 'Medical CRM Software | Healthcare CRM by Poeage', 'Explore Poeage Medical CRM capabilities for patient relationships, appointment coordination, communication and healthcare administration.', 'Medical CRM Software for Modern Healthcare Operations'],
  '/healthcare-technology/medical-erp/': ['Medical ERP', 'Medical ERP Software | Healthcare ERP by Poeage', 'Discover Poeage Medical ERP capabilities for integrated hospital administration, finance, inventory, departments and operational workflows.', 'Medical ERP Software for Integrated Healthcare Management'],
  '/healthcare-technology/hospital-management/': ['Hospital Management', 'Hospital Management Software | Poeage Technology', 'Explore hospital management technology for appointments, patient administration, billing, departments, staff and healthcare operations.', 'Hospital Management Software & Healthcare Technology'],
  '/saas-development/': ['SaaS Development', 'SaaS Development Company | Poeage Technology', 'Build scalable SaaS applications with Poeage Technology, including business platforms, healthcare SaaS and enterprise solutions.', 'Scalable SaaS Product Development & Engineering'],
  '/products/billing-software/': ['Billing Software', 'Billing Software Solutions | Poeage Technology', 'Explore Poeage billing software solutions for invoicing, business transactions, inventory and multi-industry billing workflows.', 'Intelligent Billing & Business Management Software'],

  '/website-development/': ['Website Development', 'Website Development Company in Erode | Poeage', 'Build professional, responsive and SEO-friendly business websites with Poeage Technology in Erode, Tamil Nadu.', 'Professional Website Development Company in Erode'],
  '/web-application-development/': ['Web Application Development', 'Web Application Development | Poeage Technology', 'Develop scalable web applications, enterprise portals and custom business platforms with Poeage Technology.', 'Custom Web Application Development Solutions'],
  '/mobile-app-development/': ['Mobile App Development', 'Mobile App Development Company in Erode | Poeage', 'Build Android, iOS and cross-platform mobile applications with Poeage Technology.', 'Mobile Application Development for Modern Businesses'],

  '/digital-marketing/': ['Digital Marketing', 'Digital Marketing Company in Erode | Poeage', 'Grow your business with digital marketing, social media, advertising, content strategy and performance marketing solutions.', 'Digital Marketing Solutions That Build Business Growth'],
  '/digital-marketing/seo-services/': ['SEO Services', 'SEO Services in Erode | Poeage Technology', 'Improve search visibility through technical SEO, local SEO, content optimization and ethical search engine optimization services.', 'Professional SEO Services in Erode, Tamil Nadu'],

  '/e-learning/': ['E-Learning', 'E-Learning & LMS Development | Poeage Technology', 'Build modern learning management systems with course management, assessments, student dashboards and multi-department education capabilities.', 'E-Learning & Learning Management System Solutions'],
  '/e-learning/engineering/': ['Engineering Education', 'Engineering E-Learning Solutions | Poeage Technology', 'Explore digital engineering education covering computer science, electronics, mechanical, civil, electrical and robotics disciplines.', 'Engineering Education & Digital Learning Solutions'],
  '/e-learning/computer-it/': ['Computer Science & IT', 'Computer Science & IT Learning | Poeage Technology', 'Explore structured IT learning in programming, web development, AI, cybersecurity, cloud computing and software engineering.', 'Computer Science & IT Digital Learning Ecosystem'],
  '/e-learning/management-commerce/': ['Management & Commerce', 'Management & Commerce E-Learning | Poeage', 'Explore digital learning programs for business administration, finance, marketing, accounting, HR and business analytics.', 'Management & Commerce Digital Education'],
  '/e-learning/medical-healthcare/': ['Medical & Allied Health', 'Medical & Healthcare E-Learning | Poeage Technology', 'Explore healthcare education technology for medical learning, healthcare administration and allied health training.', 'Medical & Allied Healthcare Learning Solutions'],

  '/products/': ['Products', 'Poeage Products | Business, AI, Healthcare & SaaS', 'Discover Poeage-owned software products across healthcare, CRM, ERP, billing, AI, education and business automation.', 'Explore the Poeage Technology Product Ecosystem'],
  '/products/healthcare/': ['Healthcare Products', 'Healthcare Software Products | Poeage Technology', 'Discover Poeage healthcare software products for patient management, hospital administration and healthcare business operations.', 'Poeage Healthcare Technology Products'],
  '/products/crm-erp/': ['CRM & ERP Products', 'CRM & ERP Products | Poeage Technology', 'Explore Poeage-owned CRM and ERP products for sales, customers, inventory, administration and business management.', 'Poeage CRM & ERP Software Product Collection'],
  '/products/ai-automation/': ['AI & Automation Products', 'AI & Automation Products | Poeage Technology', 'Explore Poeage-developed AI and automation products for intelligent business workflows and digital transformation.', 'Poeage AI & Business Automation Products'],
  '/products/education/': ['Education Products', 'Education Software Products | Poeage Technology', 'Discover Poeage education products for e-learning, student administration, courses, assessments and institutional management.', 'Poeage Education Technology Products'],
  '/case-studies/': ['Case Studies', 'Technology Case Studies & Projects | Poeage', 'Explore verified Poeage technology projects, product implementations and customer success stories across business domains.', 'Technology Projects & Customer Success Stories'],

  '/locations/erode/': ['Erode', 'Poeage Technology | IT & Software Company in Erode', 'Connect with Poeage Technology Private Limited in Erode for robotics, AI, CRM, ERP, software development and digital solutions.', 'Poeage Technology – IT & Robotics Company in Erode'],
  '/careers/': ['Careers', 'Careers at Poeage Technology | Technology Jobs', 'Explore career opportunities at Poeage Technology across robotics, AI, software development, education and digital technology.', 'Build Your Technology Career with Poeage'],

  '/contact/': ['Contact', 'Contact Poeage Technology | Erode & Guindy, Chennai', 'Call, WhatsApp, email or send a project enquiry to Poeage Technology Private Limited, Kavandhapadi, Erode, Tamil Nadu.', 'Talk to Our Team'],
  '/insights/': ['Insights', 'Technology Insights | Robotics, AI, ERP & Healthcare', 'Practical guides on robotics, AI, ERP, medical software, e-learning and choosing a software partner, written by the Poeage Technology team.', 'Ideas, Technology and Industry Insights'],
  '/privacy-policy/': ['Privacy Policy', 'Privacy Policy | Poeage Technology', 'How Poeage Technology Private Limited collects, uses, stores and protects personal data submitted through this website.', 'Privacy Policy'],
  '/terms-and-conditions/': ['Terms and Conditions', 'Terms and Conditions | Poeage Technology', 'The terms that apply when you use the Poeage Technology Private Limited website.', 'Terms and Conditions'],
  '/cookie-policy/': ['Cookie Policy', 'Cookie Policy | Poeage Technology', 'Which cookies and browser storage the Poeage Technology website uses, and how to change your choice.', 'Cookie Policy'],
}

export const seo = Object.fromEntries(
  Object.entries(pages).map(([path, [crumb, title, description, h1]]) => [path, { crumb, title, description, h1 }]),
)

export const notFoundSeo = {
  crumb: 'Not found',
  title: 'Page not found | Poeage Technology',
  description: 'The page you asked for does not exist on the Poeage Technology website.',
  h1: 'This page does not exist',
}
