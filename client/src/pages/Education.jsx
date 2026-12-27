import { useLocation } from 'react-router'
import ServicePage from '../components/ServicePage'
import { educationPages } from '../content/education'
export function Component() {
  const { pathname } = useLocation()
  const page = educationPages.find((p) => p.path === pathname.replace(/\/?$/, '/'))
  return <ServicePage key={page.path} page={page} />
}
