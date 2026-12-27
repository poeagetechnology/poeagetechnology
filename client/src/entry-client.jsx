import { hydrateRoot, createRoot } from 'react-dom/client'
import { createBrowserRouter, matchRoutes } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { MotionConfig } from 'motion/react'
import './index.css'
import { routes } from './routes'

// Load the current page's code before hydrating so the prerendered HTML is never replaced by a blank screen.
const lazyRoutes = (matchRoutes(routes, window.location) ?? []).map((m) => m.route).filter((r) => r.lazy)
await Promise.all(lazyRoutes.map(async (route) => Object.assign(route, await route.lazy(), { lazy: undefined })))

const app = (
  <MotionConfig reducedMotion="user">
    <RouterProvider router={createBrowserRouter(routes)} />
  </MotionConfig>
)
const root = document.getElementById('root')
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
