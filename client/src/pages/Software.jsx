import { useLocation } from 'react-router'
import ServicePage from '../components/ServicePage'
import { aiPages, billingPage, enterprisePages, healthcarePages } from '../content/software'
const pages = [...aiPages, ...enterprisePages, ...healthcarePages, billingPage]
export function Component() {
  const { pathname } = useLocation()
  const page = pages.find((p) => p.path === pathname.replace(/\/?$/, '/'))
  return <ServicePage key={page.path} page={page} />
}
