// Development only: renders scenes to still images for scripts/render-3d.mjs. Not part of the website build.
import { createRoot } from 'react-dom/client'
import Stage from './Stage'

const root = createRoot(document.getElementById('s'))
let n = 0
window.shoot = ({ scene, tone, w, h, scale = 1 }) => new Promise((resolve, reject) => {
  let anchors = {}
  const timer = setTimeout(() => reject(new Error(`${scene} did not render`)), 40000)
  root.render(<div key={n++} style={{ width: w, height: h }}><Stage scene={scene} tone={tone} still={scale} onAnchors={(a) => { anchors = a }}
    onReady={(gl) => requestAnimationFrame(() => { clearTimeout(timer); resolve({ png: gl.domElement.toDataURL('image/png'), anchors }) })} /></div>)
})
