const L = 'E-Learning & LMS'
export const departments = [
  { name: 'Engineering', to: '/e-learning/engineering/', items: ['Computer Science Engineering', 'Information Technology', 'AI and Data Science', 'Electronics and Communication', 'Electrical and Electronics', 'Mechanical', 'Civil', 'Robotics and Automation', 'Mechatronics', 'Biomedical'] },
  { name: 'Computer & IT', to: '/e-learning/computer-it/', items: ['Full Stack Development', 'Mobile App Development', 'Python, Java, C and C++', 'Data Science', 'Machine Learning', 'Cybersecurity', 'Cloud Computing', 'DevOps', 'Database Management', 'UI/UX Design'] },
  { name: 'Management & Commerce', to: '/e-learning/management-commerce/', items: ['Business Administration', 'Marketing', 'Human Resource Management', 'Finance', 'Accounting', 'Entrepreneurship', 'Business Analytics'] },
  { name: 'Science', to: '/e-learning/', items: ['Mathematics', 'Physics', 'Chemistry', 'Biotechnology', 'Computer Science', 'Statistics'] },
  { name: 'Medical & Allied Health', to: '/e-learning/medical-healthcare/', items: ['Medical Education', 'Healthcare Administration', 'Hospital Management', 'Medical Laboratory Technology', 'Medical Coding', 'Healthcare IT'] },
  { name: 'Professional Development', to: '/e-learning/', items: ['Communication Skills', 'Interview Preparation', 'Aptitude Training', 'Soft Skills', 'Corporate Training', 'Internship Programmes', 'Placement Training', 'Industry-Oriented Projects'] },
]

export const educationPages = [
  {
    path: '/e-learning/', service: L,
    visual: { type: 'hub', label: 'One institution, many departments', center: 'Learning platform', nodes: ['Students', 'Instructors', 'Administrators', 'Courses', 'Assessments', 'Certificates'] },
    lead: 'Learning platforms for colleges, schools and training institutes, where each department runs its own programmes and the institution keeps one clear view.',
    answer: ['What is a learning management system?', 'A learning management system (LMS) is software for delivering and managing education. Instructors publish lessons, assignments and tests. Students learn, submit work and see their progress. Administrators handle enrolment, attendance, fees and reports. A college LMS also needs to separate departments, semesters and permissions.'],
    blocks: [
      { t: 'departments', h: 'Departments and subjects', intro: 'The platform can be organised around the way your institution already teaches.' },
      { t: 'table', h: 'What each person can do', head: ['Student', 'Instructor', 'Administrator'], rows: [
        ['Watch lessons and join live classes', 'Publish lessons and schedule classes', 'Set up departments, batches and terms'],
        ['Submit assignments', 'Mark work and give feedback', 'Manage enrolment and fees'],
        ['Take quizzes and online exams', 'Build question banks and tests', 'Issue certificates'],
        ['Follow progress and attendance', 'See who is falling behind', 'Report across departments'],
        ['Ask questions in forums', 'Moderate discussions', 'Control roles and access'],
      ] },
      { t: 'cards', h: 'Ways to work with us', items: [
        ['Use Poeage LMS', 'Our own platform, set up with your branding, departments and courses.', '/products/poeage-lms/'],
        ['Build a custom platform', 'For institutions with unusual workflows, integrations or business models.'],
        ['Improve what you have', 'Extensions, mobile access and reports for an existing LMS.'],
      ] },
      { t: 'steps', h: 'Introducing an LMS that teachers will use', items: [
        ['Start with one department', 'Choose teachers who are willing, and support them closely.'],
        ['Move one semester of material', 'Good organisation matters more than quantity.'],
        ['Run a low-stakes test', 'Students and staff learn the exam process before it counts.'],
        ['Extend with evidence', 'Usage and feedback from the first group guide the next department.'],
      ] },
    ],
    faqs: [
      ['Does Poeage offer courses or only the software?', 'We provide both learning technology and structured technical learning support, including labs, projects and workshops. Degrees and accredited qualifications are awarded only by the institutions that use the platform.'],
      ['Can one LMS serve several departments or campuses?', 'Yes. Departments and campuses can have separate courses, staff and permissions, with combined reporting for management.'],
      ['Can students use it on a phone?', 'Yes. Lessons, assignments and results work in a mobile browser, and a dedicated app can be developed if needed.'],
    ],
    related: ['/e-learning/engineering/', '/e-learning/computer-it/', '/products/education/'],
  },
  {
    path: '/e-learning/engineering/', service: L,
    lead: 'Digital learning for engineering departments that connects theory, simulation, laboratory work and projects.',
    answer: ['How can e-learning support engineering education?', 'E-learning supports engineering by letting students revisit difficult concepts, practise with simulations before entering a lab and submit project work online. It does not replace hands-on laboratories. It works best when recorded lessons free up class time for problem solving and practical sessions.'],
    blocks: [
      { t: 'table', h: 'Support by discipline', head: ['Discipline', 'What the platform can carry'], rows: [
        ['Computer Science, IT, AI and Data Science', 'Coding exercises with automatic checks, project repositories'],
        ['Electronics and Communication', 'Circuit simulation tasks, embedded systems labs'],
        ['Electrical and Electronics', 'Machine and power system simulations, safety modules'],
        ['Mechanical and Mechatronics', 'CAD assignments, mechanism animations, manufacturing videos'],
        ['Civil', 'Drawing reviews, estimation exercises, site documentation'],
        ['Robotics and Automation', 'ROS 2 exercises, robot simulation, project milestones'],
        ['Biomedical', 'Instrumentation lessons, signal analysis tasks'],
      ] },
      { t: 'cards', h: 'Robotics labs for colleges', intro: 'Our robotics and education divisions work together here.', items: [
        ['Lab planning', 'Equipment lists by budget, layout, safety and maintenance.'],
        ['Structured exercises', 'A sequence from sensors and motors to navigation and vision.'],
        ['Project mentoring', 'Guidance on scope, components and documentation for final-year teams.'],
      ] },
      { t: 'list', h: 'Useful for accreditation work', items: ['Course outcomes can be linked to assignments and exam questions.', 'Attendance and submissions are recorded as they happen.', 'Department reports can be exported for internal review.', 'Materials stay available when faculty change.'] },
    ],
    faqs: [
      ['Can the LMS check programming assignments automatically?', 'Yes. Submitted code can be run against test cases and scored, and instructors can still review style and approach.'],
      ['Can you help our college set up a robotics lab?', 'Yes. We help with planning, component selection, exercises and faculty orientation. Send us your student numbers and budget range to begin.'],
      ['Does it follow our university syllabus?', 'Courses are arranged by your own regulation, semester and unit structure. Your faculty decide and approve the content.'],
    ],
    related: ['/e-learning/computer-it/', '/robotics-automation/custom-robotics/', '/e-learning/'],
  },
  {
    path: '/e-learning/computer-it/', service: L,
    visual: { type: 'flow', label: 'A full stack learning path', nodes: ['Programming basics', 'Web pages and interfaces', 'APIs and databases', 'Deployment', 'A project worth showing'] },
    lead: 'Structured learning in programming, web, AI, cloud and security, with projects that prove what a student can do.',
    answer: ['What should a computer science student learn first?', 'Start with one programming language, usually Python, Java or C, and use it to understand logic, data structures and debugging. Then learn databases, version control and one area in depth, such as web development or data science. A finished project shows more than several unfinished courses.'],
    blocks: [
      { t: 'cards', h: 'Learning tracks', items: [
        ['Programming', 'Python, Java, C and C++, from syntax to data structures.'],
        ['Full stack development', 'HTML, CSS, JavaScript, React, Node.js and PostgreSQL.'],
        ['Mobile development', 'React Native and Flutter, ending with an installable app.'],
        ['Data science and machine learning', 'Statistics, data preparation, models and honest evaluation.'],
        ['Cybersecurity', 'Networks, common vulnerabilities, secure coding and responsible practice.'],
        ['Cloud and DevOps', 'Linux, containers, pipelines and monitoring.'],
        ['Databases', 'Design, SQL, indexing and backup.'],
        ['UI/UX design', 'Research, wireframes, prototypes and accessibility.'],
      ] },
      { t: 'steps', h: 'How each track is organised', items: [
        ['Learn', 'Short lessons with one idea each.'],
        ['Practise', 'Exercises with immediate feedback.'],
        ['Build', 'A guided project after every few modules.'],
        ['Review', 'Code review from an instructor or peer.'],
        ['Present', 'Students explain their work, as they will in an interview.'],
      ] },
      { t: 'list', h: 'Who it is for', items: ['Colleges adding practical skills to degree programmes', 'Training institutes that need a platform and structured content', 'Companies bringing new developers up to speed', 'Students looking for internships and project guidance'] },
    ],
    faqs: [
      ['Do students need a powerful computer?', 'No. Most programming exercises run in a browser or on a basic laptop. Machine learning tasks can use cloud notebooks.'],
      ['Are certificates provided?', 'The platform can issue completion certificates in the name of the institution running the programme. They show course completion and are not a university qualification.'],
      ['Do you offer internships?', 'Internship openings are announced on the careers page. You can also send your profile and area of interest by email.'],
    ],
    related: ['/careers/', '/e-learning/engineering/', '/artificial-intelligence/'],
  },
  {
    path: '/e-learning/management-commerce/', service: L,
    visual: { type: 'flow', label: 'Learning by case', nodes: ['Read the situation', 'Work with the figures', 'Take a position', 'Discuss with the group', 'Reflect and submit'] },
    lead: 'Digital programmes for business, finance, marketing, HR and analytics, built around cases, spreadsheets and discussion.',
    answer: ['What makes a good e-learning platform for management studies?', 'Management learning depends on judgement, so the platform should support case discussion, group work and written feedback as well as quizzes. For commerce and accounting, it should allow worksheets, step-wise marking and repeated practice. Reports should show participation, not only marks.'],
    blocks: [
      { t: 'cards', h: 'Subjects', items: [
        ['Business administration', 'Strategy, operations and organisational behaviour through short cases.'],
        ['Finance', 'Ratios, budgeting, valuation and working capital, using spreadsheets.'],
        ['Accounting', 'Journal to final accounts, GST basics and software practice.'],
        ['Marketing', 'Research, branding, digital campaigns and measurement.'],
        ['Human resources', 'Recruitment, payroll concepts, labour law basics and role play.'],
        ['Business analytics', 'Excel, SQL and dashboards on realistic data.'],
        ['Entrepreneurship', 'Problem finding, business models and pitching.'],
      ] },
      { t: 'list', h: 'Platform features that matter here', items: ['Group assignments with individual contribution notes', 'Discussion boards that instructors can grade', 'Spreadsheet uploads with comments', 'Question banks that vary the numbers for each student', 'Live sessions for guest speakers, with recordings', 'Presentation submissions on video'] },
      { t: 'prose', h: 'For companies as well as colleges', p: ['The same platform supports corporate training: induction, product knowledge, sales skills and compliance refreshers. Managers can see who has completed a module, and learners can finish it between other work.'] },
    ],
    faqs: [
      ['Can working professionals use it?', 'Yes. Short modules, mobile access and recorded sessions suit people who study in the evening or at weekends.'],
      ['Can students practise with real accounting software?', 'The LMS can host exercises and submissions, while practice happens in the software your institution has licensed.'],
      ['Can we add our own case studies?', 'Yes. Faculty can upload cases, set discussion questions and reuse them with later batches.'],
    ],
    related: ['/e-learning/', '/e-learning/computer-it/', '/products/education/'],
  },
  {
    path: '/e-learning/medical-healthcare/', service: L,
    visual: { type: 'flow', label: 'Theory first, supervised practice always', nodes: ['Concept lesson', 'Annotated visuals', 'Case-based questions', 'Skills checklist', 'Supervised practice'] },
    lead: 'Learning technology for medical, laboratory, administration and allied health programmes, made to support supervised training.',
    answer: ['Can medical education be delivered online?', 'Theory, revision, case discussion and assessment can be delivered well online. Clinical skills cannot be certified online and need supervised practice with patients or simulation. A medical e-learning platform should therefore record practical sign-offs from supervisors as well as online results.'],
    blocks: [
      { t: 'cards', h: 'Programmes the platform supports', items: [
        ['Medical education', 'Annotated images, case questions and revision tests.'],
        ['Medical laboratory technology', 'Procedures, quality control and sample handling.'],
        ['Healthcare administration', 'Front office, billing, records and patient communication.'],
        ['Hospital management', 'Operations, quality, finance and staffing.'],
        ['Medical coding', 'Classification systems, practice charts and accuracy tracking.'],
        ['Healthcare IT', 'Hospital systems, data standards and privacy.'],
      ] },
      { t: 'list', h: 'What health programmes need from an LMS', items: ['Skills logbooks signed by a named supervisor', 'High-resolution images with labels that can be hidden for self-testing', 'Time-limited exams with question randomisation', 'Version control when guidelines change', 'Clinical posting schedules and attendance', 'Clear removal of patient identity from teaching cases'] },
      { t: 'prose', h: 'Learning on the systems used at work', p: ['We also develop hospital management and medical ERP software. Administration students can therefore practise registration, billing and reporting on a training copy with sample data before they face a real queue.'] },
    ],
    faqs: [
      ['Is the content medically approved?', 'Content is written or approved by the faculty of the institution using the platform. We provide the technology and structure, not clinical authority.'],
      ['Can hospitals use it for staff training?', 'Yes. Hospitals can use it for induction, infection control refreshers, equipment training and record-keeping, with completion reports for each department.'],
      ['Does completing a course allow someone to practise?', 'No. Licences and registration are granted only by the relevant statutory councils after approved, supervised training.'],
    ],
    related: ['/healthcare-technology/hospital-management/', '/e-learning/', '/healthcare-technology/'],
  },
]
