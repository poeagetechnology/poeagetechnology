import Layout from './components/Layout'

const group = (paths, lazy) => paths.map((path) => ({ path, lazy }))

export const routes = [
  {
    element: <Layout />,
    children: [
      { path: '/', lazy: () => import('./pages/Home') },
      ...group(['/robotics-automation/', '/robotics-automation/industrial-robotics/', '/robotics-automation/collaborative-robots/', '/robotics-automation/amr-agv/', '/robotics-automation/robotic-process-automation/', '/robotics-automation/ai-robotics/', '/robotics-automation/custom-robotics/'], () => import('./pages/Robotics')),
      ...group(['/artificial-intelligence/', '/artificial-intelligence/business-automation/', '/enterprise-software/', '/enterprise-software/crm-development/', '/enterprise-software/erp-development/', '/healthcare-technology/', '/healthcare-technology/medical-crm/', '/healthcare-technology/medical-erp/', '/healthcare-technology/hospital-management/', '/products/billing-software/'], () => import('./pages/Software')),
      ...group(['/saas-development/', '/website-development/', '/web-application-development/', '/mobile-app-development/', '/digital-marketing/', '/digital-marketing/seo-services/'], () => import('./pages/Digital')),
      ...group(['/e-learning/', '/e-learning/engineering/', '/e-learning/computer-it/', '/e-learning/management-commerce/', '/e-learning/medical-healthcare/'], () => import('./pages/Education')),
      ...group(['/products/', '/products/healthcare/', '/products/crm-erp/', '/products/ai-automation/', '/products/education/'], () => import('./pages/Products')),
      { path: '/products/:slug/', lazy: () => import('./pages/ProductDetail') },
      { path: '/about-us/', lazy: () => import('./pages/About') },
      { path: '/leadership/', lazy: () => import('./pages/Leadership') },
      { path: '/our-team/', lazy: () => import('./pages/Team') },
      { path: '/industries/', lazy: () => import('./pages/Industries') },
      { path: '/case-studies/', lazy: () => import('./pages/CaseStudies') },
      { path: '/locations/erode/', lazy: () => import('./pages/Erode') },
      { path: '/careers/', lazy: () => import('./pages/Careers') },
      { path: '/contact/', lazy: () => import('./pages/Contact') },
      { path: '/insights/', lazy: () => import('./pages/Insights') },
      { path: '/insights/:slug/', lazy: () => import('./pages/Article') },
      ...group(['/privacy-policy/', '/terms-and-conditions/', '/cookie-policy/'], () => import('./pages/Legal')),
      { path: '*', lazy: () => import('./pages/NotFound') },
    ],
  },
]
