// Status wording is deliberate: no robotics category is presented as an off-the-shelf product.
// Change a status here only when the business has confirmed it.
export const STATUS = {
  capability: 'Development capability',
  project: 'Engineered per project',
  research: 'Research and prototyping',
}

export const roboticsCategories = [
  { name: 'Industrial Robotics', group: 'On the factory floor', status: 'project', scene: 'robotics/areaIndustrial', to: '/robotics-automation/industrial-robotics/', text: 'Robot cells for repetitive production work: loading machines, moving parts, welding support and packing.', uses: ['Machine tending', 'Pick and place', 'Palletising'] },
  { name: 'Robotic Arms', group: 'On the factory floor', status: 'project', scene: 'robotics/areaArms', to: '/robotics-automation/industrial-robotics/', text: 'Arm selection, end-of-arm tooling and motion programming, matched to the payload, reach and cycle time of the job.', uses: ['Assembly', 'Dispensing', 'Material handling'] },
  { name: 'Robotic Manufacturing Automation', group: 'On the factory floor', status: 'project', scene: 'robotics/areaLine', to: '/robotics-automation/industrial-robotics/', text: 'Several stations linked so that parts flow between machines without manual staging.', uses: ['Line balancing', 'Conveyor integration', 'In-line checks'] },
  { name: 'Smart Factory Solutions', group: 'On the factory floor', status: 'capability', scene: 'robotics/areaSmart', to: '/robotics-automation/industrial-robotics/', text: 'Production data collected from machines and shown to the people who can act on it.', uses: ['Downtime tracking', 'OEE dashboards', 'Production reporting'] },
  { name: 'IoT-Based Industrial Automation', group: 'On the factory floor', status: 'capability', scene: 'robotics/areaIot', to: '/robotics-automation/industrial-robotics/', text: 'Sensors, gateways and cloud dashboards that monitor equipment and raise alerts.', uses: ['Energy monitoring', 'Condition alerts', 'Remote status'] },
  { name: 'Inspection Robotics', group: 'On the factory floor', status: 'research', scene: 'robotics/areaInspection', to: '/robotics-automation/ai-robotics/', text: 'Cameras on fixed mounts or moving platforms that check parts and places people find hard to reach.', uses: ['Surface defects', 'Dimensional checks', 'Remote inspection'] },

  { name: 'Collaborative Robotics', group: 'Alongside people', status: 'project', scene: 'robotics/areaCobot', to: '/robotics-automation/collaborative-robots/', text: 'Force-limited arms that share a workspace with operators after a proper risk assessment.', uses: ['Screwdriving', 'Light assembly', 'Lab handling'] },
  { name: 'Service Robotics', group: 'Alongside people', status: 'research', scene: 'robotics/areaService', to: '/robotics-automation/custom-robotics/', text: 'Robots for public and commercial spaces, where navigation and simple interaction matter most.', uses: ['Guided delivery', 'Reception', 'Cleaning support'] },
  { name: 'Medical and Healthcare Robotics', group: 'Alongside people', status: 'research', scene: 'robotics/areaMedical', to: '/robotics-automation/custom-robotics/', text: 'Non-clinical support concepts such as internal delivery and sample movement. Clinical devices need separate regulatory approval.', uses: ['Ward delivery', 'Sample transport', 'Stock movement'] },

  { name: 'Autonomous Mobile Robots', group: 'Moving goods', status: 'project', scene: 'robotics/areaAmr', to: '/robotics-automation/amr-agv/', text: 'Vehicles that map a building, plan their own route and go around obstacles.', uses: ['Line feeding', 'Order picking support', 'Inter-department transport'] },
  { name: 'Automated Guided Vehicles', group: 'Moving goods', status: 'project', scene: 'robotics/areaAgv', to: '/robotics-automation/amr-agv/', text: 'Vehicles that follow a fixed path, suited to steady, predictable loads.', uses: ['Pallet transfer', 'Trolley towing', 'Fixed routes'] },
  { name: 'Warehouse and Logistics Automation', group: 'Moving goods', status: 'project', scene: 'robotics/areaWarehouse', to: '/robotics-automation/amr-agv/', text: 'Mobile robots, scanning and warehouse software planned as one system.', uses: ['Put-away', 'Sorting', 'Dispatch staging'] },

  { name: 'AI-Powered Robotics', group: 'Intelligence', status: 'capability', scene: 'robotics/areaAiRobot', to: '/robotics-automation/ai-robotics/', text: 'Learned perception and decision-making for tasks where parts or positions vary.', uses: ['Bin picking', 'Grasp planning', 'Anomaly detection'] },
  { name: 'Computer Vision Robotics', group: 'Intelligence', status: 'capability', scene: 'robotics/areaVision', to: '/robotics-automation/ai-robotics/', text: 'Cameras and models that tell a robot what it is looking at and where it is.', uses: ['Part location', 'Code reading', 'Quality inspection'] },
  { name: 'Robotic Process Automation', group: 'Intelligence', status: 'capability', scene: 'robotics/areaRpa', to: '/robotics-automation/robotic-process-automation/', text: 'Software robots that carry out rule-based office work across existing systems.', uses: ['Invoice entry', 'Report preparation', 'Data transfer'] },

  { name: 'Agricultural Robotics', group: 'New fields', status: 'research', scene: 'robotics/areaAgri', to: '/robotics-automation/custom-robotics/', text: 'Concepts for the crops grown around Erode, including turmeric, coconut and banana.', uses: ['Crop monitoring', 'Targeted spraying', 'Produce grading'] },
  { name: 'Educational Robotics', group: 'New fields', status: 'capability', scene: 'robotics/areaEdu', to: '/robotics-automation/custom-robotics/', text: 'Lab kits, exercises and project guidance for schools and engineering colleges.', uses: ['Robotics labs', 'Student projects', 'Workshops'] },
  { name: 'Robotics Training', group: 'New fields', status: 'capability', scene: 'robotics/areaTraining', to: '/e-learning/engineering/', text: 'Practical learning in robot programming, sensors, ROS 2 and industrial safety.', uses: ['College programmes', 'Operator training', 'Internships'] },
  { name: 'Robotics Research and Development', group: 'New fields', status: 'research', scene: 'robotics/areaResearch', to: '/robotics-automation/custom-robotics/', text: 'Feasibility studies and prototypes that answer one question before a larger budget is committed.', uses: ['Proof of concept', 'Simulation', 'Prototype trials'] },
  { name: 'Custom Robotics Engineering', group: 'New fields', status: 'project', scene: 'robotics/areaCustom', to: '/robotics-automation/custom-robotics/', text: 'Machines designed around a task that standard equipment does not handle well.', uses: ['Special-purpose machines', 'Custom grippers', 'Retrofits'] },
]

const S = 'Robotics & Automation'

export const roboticsHub = {
  path: '/robotics-automation/',
  service: S,
  lead: 'We design and develop robotics and automation systems for factories, warehouses, institutions and research projects, and we write the software that connects them to the rest of the business.',
  answer: ['Which company provides robotics solutions in Tamil Nadu?', 'Poeage Technology Private Limited, based in Kavandhapadi, Erode, works on robotics and automation in Tamil Nadu. Its scope covers industrial and collaborative robots, mobile robots, computer vision, robotic process automation and custom machines. Hardware projects are engineered per site after a feasibility study rather than sold from a catalogue.'],
  blocks: [
    { t: 'explorer', h: 'Twenty areas of robotics, and where each one stands', intro: 'Every area shows its status, so you know whether you are asking for an established development service, a system engineered for your site, or a research project.' },
    { t: 'steps', h: 'How a robotics project runs', intro: 'Automation fails when the robot is chosen before the process is understood. We work in this order.', items: [
      ['Study the task', 'We watch the work, time each cycle and note part variation, floor space, power and air supply.'],
      ['Check feasibility', 'You get a written view on whether automation makes sense, with expected cycle time, risks and rough cost. Sometimes the answer is a jig, not a robot.'],
      ['Simulate and prototype', 'Reach, collisions and cycle time are tested in simulation. Difficult parts, usually gripping and vision, are tried on real samples.'],
      ['Build and integrate', 'Mechanical, electrical, control and software work come together, with safety designed in from the first layout.'],
      ['Commission and train', 'The system is accepted against figures agreed at the start, and your operators learn to run and recover it.'],
    ] },
    { t: 'chips', h: 'Technology we work with', intro: 'The final choice depends on the task, the site and the equipment you already own.', items: ['ROS 2', 'Python', 'C++', 'OpenCV', 'PyTorch', 'PLC integration', 'Modbus TCP', 'OPC UA', 'MQTT', 'Raspberry Pi and NVIDIA Jetson', 'LiDAR and depth cameras', 'Gazebo simulation'] },
  ],
  faqs: [
    ['Do you sell ready-made robots?', 'No. Robot arms and mobile platforms come from equipment manufacturers. We select suitable equipment, design the tooling and cell around it, write the control and vision software, and integrate the result with your process.'],
    ['How much does an industrial robot project cost?', 'Cost depends on payload, tooling, guarding, vision and integration, and the robot itself is often less than half of the total. We give an estimate after the feasibility stage, when the task and cycle time are known.'],
    ['Can a small manufacturer in Erode or Tiruppur use robotics?', 'Yes, if one task is repetitive, stable and hard to staff. Machine tending, packing and end-of-line inspection are common first projects because the benefit is easy to measure.'],
    ['Do you offer robotics training for students?', 'Yes. We support colleges with robotics lab planning, structured learning content and project guidance through our e-learning division.'],
  ],
  related: ['/artificial-intelligence/', '/e-learning/engineering/', '/industries/'],
}

export const roboticsPages = [
  {
    path: '/robotics-automation/industrial-robotics/', service: S,
    lead: 'Robot cells, machine integration and production data for manufacturers who want steadier output from the floor space they already have.',
    answer: ['How does industrial robotics automation work?', 'An industrial robot is a programmable arm, usually with six axes, that repeats a taught or calculated path. A controller moves the joints, a tool on the wrist does the work, and sensors or a PLC tell the robot when a part is ready. Guarding and interlocks stop it when a person enters the cell.'],
    blocks: [
      { t: 'table', h: 'Where industrial robots earn their place', intro: 'A good first project has a clear cycle, consistent parts and a measurable problem.', head: ['Application', 'What the robot does', 'What to check first'], rows: [
        ['Machine tending', 'Loads and unloads CNC machines, presses or moulding machines', 'Door access, part orientation, chip or flash removal'],
        ['Pick and place', 'Moves parts between conveyors, trays and fixtures', 'How consistently parts arrive'],
        ['Palletising', 'Stacks cartons or bags at the end of a line', 'Pallet pattern, carton strength, floor space'],
        ['Welding support', 'Holds or welds repeated joints', 'Fixture accuracy and joint fit-up'],
        ['Dispensing', 'Applies adhesive, sealant or coating on a fixed path', 'Material temperature and cure time'],
        ['Inspection', 'Presents parts to a camera or gauge', 'Lighting and what counts as a defect'],
      ] },
      { t: 'cards', h: 'What we engineer', items: [
        ['Cell layout and simulation', 'Reach, collision and cycle-time studies before any equipment is ordered.'],
        ['End-of-arm tooling', 'Mechanical, vacuum and magnetic grippers designed for your part and tested on samples.'],
        ['Controls integration', 'Signals between robot, PLC, conveyors and machine tools, with clear recovery after a stop.'],
        ['Factory data', 'Machine status, counts and downtime reasons collected over OPC UA, Modbus or added sensors and shown on a dashboard.'],
      ] },
      { t: 'list', h: 'What changes on the shop floor', items: ['Cycle time stays constant through the shift, which makes planning easier.', 'People move from lifting and loading to setting, checking and supervising.', 'Every part is handled the same way, so quality problems are easier to trace.', 'Production counts come from the machine, not from a register filled in later.'] },
      { t: 'prose', h: 'Safety is part of the design', p: ['Industrial robot cells are designed with reference to ISO 10218, the international safety standard for robots and robot systems, revised in 2025. In practice this means a documented risk assessment, guarding or area scanners, interlocked access, emergency stops and a reduced-speed teaching mode.', 'We include this work in the project scope from the first layout, because guarding added later usually costs more and takes floor space nobody planned for.'] },
    ],
    faqs: [
      ['Is industrial robotics suitable for low-volume production?', 'It can be, when parts share similar shapes and changeover is quick. For very small batches with wide variation, a collaborative robot or a better fixture often gives a stronger return.'],
      ['Can a robot be added to an existing machine?', 'Often, yes. The machine needs a way to signal that it is ready, safe door or access control, and room for the arm. We check these during the site study.'],
      ['How long does a robot cell take to deliver?', 'Equipment lead time is usually the longest part of the schedule. We confirm a timeline after the layout and tooling concept are agreed.'],
    ],
    related: ['/robotics-automation/collaborative-robots/', '/robotics-automation/ai-robotics/', '/enterprise-software/erp-development/'],
  },
  {
    path: '/robotics-automation/collaborative-robots/', service: S,
    lead: 'Cobots take over the repetitive half of a job and leave the judgement to the operator standing next to them.',
    answer: ['What is a collaborative robot?', 'A collaborative robot, or cobot, is an arm built to work in the same space as people. It limits its own force and speed and stops on contact. Whether it can run without fencing depends on the whole application, including the tool and the part, so a risk assessment is always needed.'],
    blocks: [
      { t: 'table', h: 'Cobot or industrial robot?', intro: 'Both are useful. The choice comes down to speed, payload and how close people need to be.', head: ['', 'Collaborative robot', 'Industrial robot'], rows: [
        ['Speed', 'Slower when people are near', 'High, inside a guarded cell'],
        ['Payload', 'Light to medium', 'Light to very heavy'],
        ['Floor space', 'Small, often a bench or trolley', 'Larger, with guarding'],
        ['Changeover', 'Quick to re-teach and move', 'Planned and engineered'],
        ['Best for', 'Mixed, smaller batches', 'Long, stable runs'],
      ] },
      { t: 'cards', h: 'Where cobots fit well', items: [
        ['Assembly', 'Screwdriving, pressing and part presentation while the operator handles cables, checks and exceptions.'],
        ['Machine tending', 'Loading one or two machines on a shift where a person used to wait for the cycle to end.'],
        ['Packing', 'Placing items into cartons at a steady rate and calling for help when stock runs low.'],
        ['Laboratories and teaching', 'Repeated handling in test labs, and safe, hands-on programming practice for students.'],
      ] },
      { t: 'list', h: 'What we do on a cobot project', items: ['Study the task and split it between person and robot.', 'Carry out the risk assessment, including the gripper, the part and any sharp edges.', 'Design the gripper, stand and part presentation.', 'Program the routine so that an operator can adjust it without calling an engineer.', 'Train the team on daily use, recovery and cleaning.'] },
      { t: 'prose', h: 'Collaborative does not mean automatically safe', p: ['An arm that stops on contact is still dangerous if it carries a sharp part. ISO/TS 15066 sets out force and pressure limits for contact between people and robots, and its guidance was carried into the 2025 revision of ISO 10218. We use it to decide between speed limits, area scanners, a different gripper or partial guarding.'] },
    ],
    faqs: [
      ['Can a cobot work without a safety fence?', 'Sometimes. It depends on the tool, the part, the speed and where people stand. The risk assessment decides, not the label on the robot.'],
      ['Can our operators program a cobot themselves?', 'Most cobots can be hand-guided and taught through a tablet interface. We train operators to edit positions and start new jobs, and we remain available for larger changes.'],
      ['Is a cobot cheaper than an industrial robot?', 'The arm can cost a similar amount. Savings usually come from less guarding, less floor space and faster changeovers.'],
    ],
    related: ['/robotics-automation/industrial-robotics/', '/robotics-automation/custom-robotics/', '/industries/'],
  },
  {
    path: '/robotics-automation/amr-agv/', service: S,
    lead: 'Move material between stores, production and dispatch without a person pushing every trolley.',
    answer: ['What is the difference between an AMR and an AGV?', 'An automated guided vehicle (AGV) follows a fixed route marked by tape, wire or reflectors and stops when something blocks it. An autonomous mobile robot (AMR) builds a map, plans its own route and drives around obstacles. AGVs suit steady, repeated routes. AMRs suit layouts that change.'],
    blocks: [
      { t: 'table', h: 'Choosing between AMR and AGV', head: ['Question', 'AGV', 'AMR'], rows: [
        ['How does it find its way?', 'Tape, wire, QR codes or reflectors', 'LiDAR or cameras with an internal map'],
        ['What happens at an obstacle?', 'It waits', 'It plans a way around'],
        ['How hard is a route change?', 'Floor markings must move', 'The map is edited in software'],
        ['Where does it fit?', 'Fixed, heavy, frequent transfers', 'Mixed traffic and changing layouts'],
      ] },
      { t: 'cards', h: 'Typical uses', items: [
        ['Line feeding', 'Parts reach the assembly station when the station calls for them.'],
        ['Finished goods transfer', 'Pallets or trolleys move from packing to dispatch on a schedule.'],
        ['Order picking support', 'The robot brings the shelf or tote, and the picker walks less.'],
        ['Hospital and campus delivery', 'Linen, stock and documents move between departments.'],
      ] },
      { t: 'list', h: 'What the site needs', intro: 'We check these before recommending any vehicle.', items: ['Floor condition: slopes, joints, wet areas and thresholds.', 'Aisle width, including space for a person to pass.', 'Wi-Fi coverage along the whole route.', 'Doors, lifts and fire shutters that the vehicle must signal.', 'Places to charge without blocking traffic.', 'Trolleys and pallets that are consistent enough to pick up automatically.'] },
      { t: 'prose', h: 'Software decides whether the fleet is useful', p: ['A mobile robot saves time only if it receives the right job at the right moment. We focus on the connection between the vehicle, the warehouse or ERP system and the people who request a move. That covers task queues, traffic rules, charging and a screen that shows where everything is.', 'Driverless industrial trucks have their own safety standard, ISO 3691-4. It covers speed, detection zones and the operating area, and it shapes the route plan from the beginning.'] },
    ],
    faqs: [
      ['Do AMRs need changes to our building?', 'Usually fewer than AGVs, because they navigate by the walls and racks already there. Floors, doors and Wi-Fi often still need attention.'],
      ['Can AMRs work in the same aisle as forklifts?', 'Yes, with traffic rules, speed zones and clear right of way. Where space is tight, separate routes or time windows are safer.'],
      ['Can mobile robots connect to our ERP?', 'Yes. Transfer orders in the ERP or warehouse system can create robot tasks, and completed moves can update stock locations.'],
    ],
    related: ['/robotics-automation/industrial-robotics/', '/enterprise-software/erp-development/', '/robotics-automation/ai-robotics/'],
  },
  {
    path: '/robotics-automation/robotic-process-automation/', service: S,
    lead: 'Software robots that copy, check, file and report across the systems you already use, so your team stops retyping data.',
    answer: ['What is robotic process automation?', 'Robotic process automation (RPA) uses software to carry out rule-based computer work that a person would do through a screen: opening files, copying values, filling in forms and sending reports. It works best on high-volume tasks with clear rules. Physical robots are not involved.'],
    blocks: [
      { t: 'cards', h: 'Work that suits RPA', items: [
        ['Accounts', 'Entering supplier invoices, matching payments and preparing GST working files.'],
        ['Sales and CRM', 'Creating leads from email enquiries and web forms, then assigning them.'],
        ['HR', 'Collecting attendance data, preparing payroll inputs and creating joining checklists.'],
        ['Operations', 'Downloading portal reports, updating order status and sending daily summaries.'],
      ] },
      { t: 'list', h: 'A quick test for any process', intro: 'If most of these are true, the process is a good candidate.', items: ['The steps are the same every time.', 'The rules can be written down without the word “usually”.', 'Input arrives in digital form.', 'It happens daily or weekly, not twice a year.', 'Errors cost real money or time to fix.'] },
      { t: 'table', h: 'RPA, API integration or AI?', intro: 'RPA is not always the right tool. We recommend the simplest one that will last.', head: ['Approach', 'Use it when', 'Watch out for'], rows: [
        ['API integration', 'Both systems offer a supported interface', 'Needs developer access to both'],
        ['RPA', 'One system has no interface except its screens', 'Breaks when the screen changes'],
        ['AI document reading', 'Input is unstructured, such as scanned bills', 'Needs a person to check low-confidence results'],
      ] },
      { t: 'steps', h: 'How we deliver it', items: [
        ['Map the process', 'We record the real steps, including the exceptions people handle without mentioning.'],
        ['Automate one path', 'The most common case goes live first, with everything unusual passed to a person.'],
        ['Add monitoring', 'Each run is logged. Failures raise an alert with enough detail to act on.'],
        ['Extend', 'Exceptions that appear often are automated next.'],
      ] },
    ],
    faqs: [
      ['Will RPA replace our existing software?', 'No. It works on top of the software you already have. Your ERP, accounting package and portals stay in place.'],
      ['Is RPA the same as AI?', 'No. RPA follows fixed rules. AI handles input that varies, such as reading a scanned invoice. Many useful automations combine the two.'],
      ['What happens when the bot meets something unexpected?', 'It stops that item, records the reason and passes it to a named person. The remaining items continue.'],
    ],
    related: ['/artificial-intelligence/business-automation/', '/enterprise-software/', '/enterprise-software/crm-development/'],
  },
  {
    path: '/robotics-automation/ai-robotics/', service: S,
    lead: 'Perception software that lets machines find parts, spot defects and adjust when the world is not perfectly arranged.',
    answer: ['What does computer vision do for a robot?', 'Computer vision turns camera images into information a robot can use: what an object is, where it sits and which way it faces. With that, a robot can pick parts that are not lined up, read codes, check quality and avoid people, instead of repeating one fixed path.'],
    blocks: [
      { t: 'cards', h: 'What we develop', items: [
        ['Part location', 'Position and orientation from 2D or depth cameras, passed to the robot as coordinates.'],
        ['Visual inspection', 'Models that flag scratches, missing components, wrong labels or poor print on a moving line.'],
        ['Counting and tracking', 'Counts of items, people or vehicles from existing camera feeds.'],
        ['Code and text reading', 'Barcodes, QR codes and printed batch numbers matched against the order.'],
        ['Navigation perception', 'Obstacle and free-space detection for mobile platforms.'],
        ['Edge deployment', 'Models optimised to run on a small computer beside the machine, without depending on the internet.'],
      ] },
      { t: 'steps', h: 'From sample images to a working station', items: [
        ['Agree what counts as a defect', 'Two inspectors often disagree. We settle the definition with real samples first.'],
        ['Fix the lighting', 'Good lighting and a steady camera remove more errors than a larger model does.'],
        ['Collect and label images', 'We gather good and bad examples from your actual line, including the awkward ones.'],
        ['Train and test', 'Results are reported as missed defects and false alarms, measured on images the model has not seen.'],
        ['Run beside the operator', 'The system makes suggestions before it makes decisions, until both sides trust it.'],
      ] },
      { t: 'chips', h: 'Tools and platforms', items: ['OpenCV', 'PyTorch', 'YOLO-family detectors', 'ONNX Runtime', 'NVIDIA Jetson', 'Industrial GigE cameras', 'Depth cameras', 'ROS 2'] },
      { t: 'prose', h: 'What it cannot do', p: ['A vision model is only as good as the images it has learned from. A new defect type, a changed supplier or a dirty lens will lower its accuracy. We plan for that with regular checks, a simple way to add new examples and a clear rule for when a person takes over.'] },
    ],
    faqs: [
      ['How many images are needed to train a defect detection model?', 'A first model can often be trained on a few hundred labelled examples per defect. Rare defects need other techniques, such as learning what a good part looks like and flagging anything different.'],
      ['Can it run without an internet connection?', 'Yes. Most inspection systems we design run on a computer next to the line, which also keeps images on your premises.'],
      ['Can we use our existing CCTV cameras?', 'For counting and basic monitoring, often yes. For quality inspection, dedicated cameras and lighting are nearly always needed.'],
    ],
    related: ['/artificial-intelligence/', '/robotics-automation/industrial-robotics/', '/robotics-automation/custom-robotics/'],
  },
  {
    path: '/robotics-automation/custom-robotics/', service: S,
    lead: 'When no standard machine fits the job, we work out whether one can be built, prove the difficult part and then engineer the rest.',
    answer: ['When does a business need custom robotics?', 'Custom robotics makes sense when a task is valuable and repetitive but standard machines cannot handle the part, the space or the variation. It starts with a small feasibility study on the hardest step, usually gripping, sensing or access, before money is spent on a complete machine.'],
    blocks: [
      { t: 'cards', h: 'Kinds of project', items: [
        ['Special-purpose machines', 'Dedicated equipment for a single operation that your team performs thousands of times.'],
        ['Grippers and fixtures', 'Tooling for soft, irregular or fragile items that standard grippers damage or drop.'],
        ['Agricultural robotics', 'Research into monitoring, spraying and grading for crops grown in the Erode region.'],
        ['Service and healthcare support', 'Prototypes for indoor delivery and routine movement in public buildings. These are not medical devices.'],
        ['Educational robotics', 'Lab kits, exercises and competition platforms for schools and engineering colleges.'],
        ['Retrofits', 'New controls, sensors and software for mechanically sound machines with outdated electronics.'],
      ] },
      { t: 'steps', h: 'Prototype first, commit later', items: [
        ['Define success', 'One page: the task, the target rate, the acceptable failure rate and the budget limit.'],
        ['Test the riskiest step', 'A rough rig answers whether the hard part is possible.'],
        ['Build a working prototype', 'It runs on your parts, in conditions close to yours.'],
        ['Engineer the machine', 'Materials, safety, maintenance access and spare parts are designed for daily use.'],
        ['Hand over', 'Drawings, software, manuals and training are included.'],
      ] },
      { t: 'chips', h: 'Engineering toolkit', items: ['CAD and motion simulation', '3D printing for prototypes', 'ROS 2', 'STM32, Arduino and ESP32', 'Raspberry Pi and Jetson', 'Servo and stepper control', 'PLC and HMI', 'Computer vision'] },
      { t: 'list', h: 'What you own at the end', items: ['The scope of design files and source code agreed in the contract.', 'A test report measured against the success criteria from the first page.', 'A list of wearing parts and where to buy them.', 'Training for the people who will run and maintain the machine.'] },
    ],
    faqs: [
      ['Can you sign a non-disclosure agreement?', 'Yes. We can sign one before you share drawings, samples or process details.'],
      ['Do you work with students and research groups?', 'Yes. We support academic projects with mentoring, component selection and prototype development, and we keep that work separate from commercial projects.'],
      ['What if the prototype shows the idea does not work?', 'Then you have learned it at the lowest possible cost. You receive the findings and any workable alternative we can see.'],
    ],
    related: ['/robotics-automation/ai-robotics/', '/robotics-automation/collaborative-robots/', '/e-learning/engineering/'],
  },
]
