import { useLocation } from 'react-router'
import ServicePage from '../components/ServicePage'
import { digitalPages } from '../content/digital'
export function Component() {
  const { pathname } = useLocation()
  const page = digitalPages.find((p) => p.path === pathname.replace(/\/?$/, '/'))
  return <ServicePage key={page.path} page={page} />
}
