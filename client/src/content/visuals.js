// Central map of 3D visuals: which scene each page shows, which object each card shows, and how it is described.
// Scenes live in src/three/scenes, objects in src/three/props.jsx. After changing a scene run `npm run render3d`.

// path: [scene, background, description for people who cannot see it, objects for the feature cards in order]
export const pageVisuals = {
  '/robotics-automation/': ['robotics/hub', 'dark', 'A large robot arm lifting a part from a conveyor while mobile robots circle in front of it'],
  '/robotics-automation/industrial-robotics/': ['robotics/industrial', 'dark', 'Two industrial arms working on parts moving along a conveyor beside a CNC machine and safety fence', ['cell', 'gripper', 'plc', 'gauge']],
  '/robotics-automation/collaborative-robots/': ['robotics/cobot', 'dark', 'A collaborative robot arm sharing an assembly bench with a person', ['cobot', 'cnc', 'carton', 'flask']],
  '/robotics-automation/amr-agv/': ['robotics/mobile', 'dark', 'A mobile robot steering around a cone in a warehouse, with a guided vehicle moving a pallet', ['conveyor', 'pallet', 'rack', 'cartbot']],
  '/robotics-automation/robotic-process-automation/': ['robotics/rpa', 'dark', 'A software robot passing documents through gears into a dashboard', ['invoice', 'contact', 'badge', 'gears']],
  '/robotics-automation/ai-robotics/': ['robotics/vision', 'dark', 'A camera above a conveyor marking good parts in green and a faulty part in red', ['camera', 'inspect', 'counter', 'scanner', 'lidar', 'chip']],
  '/robotics-automation/custom-robotics/': ['robotics/custom', 'dark', 'A machine separated into its parts above a blueprint, with a 3D printer, a press and a small robot', ['press', 'gripper', 'rover', 'servicebot', 'kitbot', 'wrench']],
  '/artificial-intelligence/': ['software/ai', 'dark', 'A brain above a processor, connected to an eye, a microphone, a chat bubble and a trend chart', ['sparkle', 'mic', 'trend', 'eye', 'chat', 'stars']],
  '/artificial-intelligence/business-automation/': ['software/automation', 'dark', 'A phone conversation flowing through a neural network into a calendar, a contact record and a reminder', ['chat', 'headset', 'doc', 'bell', 'envelope', 'bars']],
  '/enterprise-software/': ['software/enterprise', 'light', 'A central database connected to customer, stock, billing, staff and reporting modules', ['twodocs', 'key', 'calendar', 'envelope']],
  '/enterprise-software/crm-development/': ['software/crm', 'light', 'Customer cards climbing four steps of a sales pipeline towards a star', ['funnel', 'people', 'bell', 'doc', 'folder', 'pie']],
  '/enterprise-software/erp-development/': ['software/erp', 'light', 'Goods moving from factory to pallet to truck to payment in front of a dashboard', ['cart', 'rack', 'gears', 'tag', 'coins', 'lock']],
  '/healthcare-technology/': ['software/healthcare', 'light', 'A hospital with a doctor at the entrance and an ambulance arriving', ['heart', 'hospital', 'pills']],
  '/healthcare-technology/medical-crm/': ['software/medicalCrm', 'light', 'A patient record on a phone beside patients, a calendar, a message and a reminder bell', ['headset', 'calendar', 'bell', 'cycle', 'stars', 'bars']],
  '/healthcare-technology/medical-erp/': ['software/medicalErp', 'light', 'A cutaway hospital with a ward, an accounts room, a pharmacy and a laboratory', ['hospital', 'carton', 'pills', 'microscope', 'coins', 'doctor']],
  '/healthcare-technology/hospital-management/': ['software/hospital', 'light', 'A hospital ward with a front desk, a doctor, waiting patients, beds and a monitor', ['desk', 'steth', 'bed', 'invoice', 'blocks', 'clipboard']],
  '/products/billing-software/': ['software/billing', 'light', 'A billing counter with a till, barcode scanner, invoice, payment cards and coins', ['invoice', 'scanner', 'card', 'trend', 'shop', 'plug']],
  '/saas-development/': ['digital/saas', 'dark', 'A shop, a hospital, a factory and a college connected to servers and one cloud', ['database', 'people', 'cycle', 'plug', 'cloud', 'gauge']],
  '/website-development/': ['digital/website', 'light', 'A laptop and phone showing a website while its image, button and colour blocks float around it', ['browser', 'cart', 'click', 'pencil', 'lock', 'layers']],
  '/web-application-development/': ['digital/webapp', 'light', 'Three people working in connected browser windows backed by a database', ['contact', 'truck', 'wrench', 'monitor', 'calendar', 'shop']],
  '/mobile-app-development/': ['digital/mobile', 'light', 'Two phones showing an app and a map, surrounded by floating app icons', ['phone', 'pin', 'heart', 'cap', 'bag', 'briefcase']],
  '/digital-marketing/': ['digital/marketing', 'light', 'A megaphone beside rising bars, a target, a funnel and a social network', ['magnifier', 'target', 'megaphone', 'network', 'play', 'funnel']],
  '/digital-marketing/seo-services/': ['digital/seo', 'light', 'A magnifying glass over a page of search results beside a podium with a map pin', ['code', 'pin', 'doc', 'pencil', 'sparkle', 'trend']],
  '/e-learning/': ['learning/hub', 'light', 'A graduation cap on a stack of books with students, a course tablet and a certificate', ['laptop', 'blocks', 'wrench']],
  '/e-learning/engineering/': ['learning/engineering', 'light', 'A suspension bridge, gears, a circuit board and a student robot', ['kitbot', 'circuit', 'people']],
  '/e-learning/computer-it/': ['learning/computing', 'light', 'A monitor showing code with a keyboard, server, processor, shield and padlock', ['code', 'layers', 'phone', 'neural', 'shield', 'cloud', 'database', 'palette']],
  '/e-learning/management-commerce/': ['learning/commerce', 'light', 'A briefcase under a light bulb beside growth bars, coins and a calculator', ['briefcase', 'coins', 'calculator', 'megaphone', 'people', 'pie', 'bulb']],
  '/e-learning/medical-healthcare/': ['learning/medical', 'light', 'A microscope with a DNA strand, a heart model, textbooks and a flask', ['heart', 'microscope', 'hospital', 'clipboard', 'doc', 'monitor']],
}

// The interface on each device is an abstract drawing. Replace it with real screenshots when they are approved for publishing.
export const productVisuals = {
  'poeage-crm': { device: 'crm', rim: 'cyan', icons: ['funnel', 'bell', 'layers', 'folder', 'bars'] },
  'poeage-erp': { device: 'erp', rim: 'amber', icons: ['cart', 'rack', 'tag', 'coins', 'trend'] },
  'poeage-medical-crm': { device: 'medicalCrm', rim: 'coral', icons: ['headset', 'calendar', 'cycle', 'pin', 'lock'] },
  'poeage-medical-erp': { device: 'medicalErp', rim: 'coral', icons: ['blocks', 'invoice', 'pills', 'flask', 'doctor', 'bars'] },
  'billing-software': { device: 'billing', rim: 'amber', icons: ['invoice', 'scanner', 'card', 'calculator', 'trend'] },
  'poeage-lms': { device: 'lms', rim: 'green', icons: ['monitor', 'play', 'clipboard', 'calendar', 'certificate', 'people'] },
  'poeage-hub': { device: 'hub', rim: 'violet', icons: ['shop', 'carton', 'truck'] },
}
export const industryIcon = { Healthcare: 'hospital', Manufacturing: 'factory', Textiles: 'spool', Education: 'cap', 'Retail and distribution': 'shop', 'Logistics and warehousing': 'truck', 'Agriculture and food processing': 'rover', 'Professional services': 'briefcase' }

// Product collection pages: [scene, background, description]. Entries without a description are only used as thumbnails.
export const collectionVisuals = {
  '/products/healthcare/': ['product/medicalErp', 'light', 'A computer showing the Poeage Medical ERP illustration, surrounded by objects for departments, billing, pharmacy and laboratory'],
  '/products/crm-erp/': ['product/erp', 'light', 'A computer showing the Poeage ERP illustration, surrounded by objects for purchase, stock, sales, finance and reports'],
  '/products/ai-automation/': ['software/automation', 'dark', 'A phone conversation flowing through a neural network into a calendar, a contact record and a reminder'],
  '/products/': ['product/hub', 'light', ''],
  '/industries/': ['digital/saas', 'dark', ''],
  '/insights/': ['learning/hub', 'light', ''],
  '/careers/': ['robotics/custom', 'dark', ''],
  '/locations/erode/': ['home/ecosystem', 'light', ''],
  '/products/education/': ['product/lms', 'light', 'A laptop showing the Poeage LMS illustration, surrounded by objects for lessons, assessments and certificates'],
}
export const productScene = (slug) => `product/${productVisuals[slug].device}`
// Scene used as the thumbnail when another page links to this one.
export const sceneFor = (path) => pageVisuals[path] ?? collectionVisuals[path] ?? (productVisuals[path.split('/')[2]] ? [productScene(path.split('/')[2]), 'light'] : null)

export const HOME_SCENE = 'home/ecosystem'
export const still = (scene, small) => `/3d/${scene.replace('/', '-')}${small ? '-s' : ''}.webp`
export const iconSrc = (name) => `/3d/i-${name}.webp`
export const ICON = { w: 440, h: 400 }
export const RATIO = { hero: 1.2, home: 1.62, area: 1.2, product: 1.42 }

const iconNames = ["cell","gripper","plc","gauge","cobot","cnc","carton","flask","conveyor","pallet","rack","cartbot","invoice","contact","badge","gears","camera","inspect","counter","scanner","lidar","chip","press","rover","servicebot","kitbot","wrench","sparkle","mic","trend","eye","chat","stars","headset","doc","bell","envelope","bars","twodocs","key","calendar","funnel","people","folder","pie","cart","tag","coins","lock","heart","hospital","pills","cycle","star","doctor","desk","steth","bed","blocks","clipboard","pos","card","shop","plug","database","cloud","browser","click","pencil","layers","truck","monitor","phone","pin","cap","bag","briefcase","magnifier","target","megaphone","network","play","laptop","circuit","code","shield","neural","palette","calculator","bulb","microscope","brain","books","server","factory","sensor","spool","certificate","arm","amr"]
const areas = ['Industrial', 'Arms', 'Line', 'Smart', 'Iot', 'Inspection', 'Cobot', 'Service', 'Medical', 'Amr', 'Agv', 'Warehouse', 'AiRobot', 'Vision', 'Rpa', 'Agri', 'Edu', 'Training', 'Research', 'Custom']
// Every still image the render script produces: files are [name, width, quality].
export function stills() {
  const scene = (id, tone, ratio, w, small) => ({ scene: id, tone, w, h: Math.round(w / ratio), files: [[still(id).slice(4), w, 78], ...(small ? [[still(id, true).slice(4), small, 72]] : [])] })
  return [
    ...iconNames.map((n) => ({ scene: `icon/${n}`, tone: 'light', ...ICON, files: [[`i-${n}.webp`, ICON.w, 80]] })),
    ...Object.values(pageVisuals).map(([id, tone]) => scene(id, tone, RATIO.hero, 1320, 750)),
    ...areas.map((a) => scene(`robotics/area${a}`, 'dark', RATIO.area, 900)),
    ...Object.values(productVisuals).map((v) => scene(`product/${v.device}`, 'light', RATIO.product, 1100, 640)),
    scene(HOME_SCENE, 'light', RATIO.home, 1600, 750),
  ]
}
