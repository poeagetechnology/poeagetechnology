// Scene ids look like "robotics/industrial". Each division is its own file, so a page downloads only the scenes it shows.
const files = {
  icon: () => import('../props').then((m) => m.icons),
  home: () => import('./home'),
  robotics: () => import('./robotics'),
  software: () => import('./software'),
  digital: () => import('./digital'),
  learning: () => import('./learning'),
  product: () => import('./products').then((m) => m.showcases),
}
const loaded = new Map()
export function loadScene(id) {
  if (!loaded.has(id)) { const [file, name] = id.split('/'); loaded.set(id, files[file]().then((m) => m[name] ?? Promise.reject(new Error(`No 3D scene called ${id}`)))) }
  return loaded.get(id)
}
