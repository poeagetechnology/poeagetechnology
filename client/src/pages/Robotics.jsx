import { useLocation } from 'react-router'
import ServicePage from '../components/ServicePage'
import { roboticsHub, roboticsPages } from '../content/robotics'
const pages = [roboticsHub, ...roboticsPages]
export function Component() {
  const { pathname } = useLocation()
  const page = pages.find((p) => p.path === pathname.replace(/\/?$/, '/'))
  return <ServicePage key={page.path} page={page} />
}
