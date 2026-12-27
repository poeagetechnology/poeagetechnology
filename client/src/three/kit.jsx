// Building blocks for every 3D object on the site. All geometry is generated here, so there are no model files
// to download or decode: the whole library costs less than one compressed GLB.
import { createContext, useContext, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

const cache = new Map()
const memo = (key, make) => { if (!cache.has(key)) cache.set(key, make()); return cache.get(key) }

export const col = {
  white: '#f1f5fd', pale: '#c9d9f5', mist: '#dfe8f8', blue: '#1e40af', sky: '#3b82f6', cyan: '#06b6d4', navy: '#1b2747', ink: '#0f1830', steel: '#8fa3c7',
  amber: '#f5a524', orange: '#f97316', coral: '#ee4266', green: '#12a674', leaf: '#5bbf4a', violet: '#6d4be8', wood: '#d39a5c', soil: '#7a5236', skin: '#e8b48c', paper: '#ffffff',
}
// kind: '' | glow | metal | glass | gloss
const kinds = {
  '': { roughness: 0.38, metalness: 0.04 },
  gloss: { roughness: 0.16, metalness: 0.08 },
  metal: { roughness: 0.26, metalness: 0.75 },
  glow: { roughness: 0.4, emissiveIntensity: 0.55 },
  glass: { roughness: 0.08, metalness: 0.05, transparent: true, opacity: 0.34, depthWrite: false },
}
export const mat = (c = 'white', kind = '') => memo(`m|${c}|${kind}`, () => {
  const color = col[c] ?? c
  return new THREE.MeshStandardMaterial({ color, ...kinds[kind], ...(kind === 'glow' && { emissive: color }) })
})

const Mesh = ({ geometry, c, k, p, rot, s, flat, material }) => (
  <mesh geometry={geometry} material={material ?? mat(c, k)} position={p} rotation={rot} scale={s} castShadow={!flat && k !== 'glass'} receiveShadow={!flat} />
)

/** Rounded box, resting on y = 0 unless `mid` is set. */
export function B({ s = [1, 1, 1], r = 0.06, p = [0, 0, 0], mid, scale, ...o }) {
  const rad = Math.min(r, Math.min(...s) / 2 - 0.001)
  const g = memo(`b|${s}|${rad}`, () => new RoundedBoxGeometry(...s, 4, rad))
  return <Mesh geometry={g} p={mid ? p : [p[0], p[1] + s[1] / 2, p[2]]} s={scale} {...o} />
}
/** Cylinder or cone, resting on y = 0 unless `mid` is set. r is one radius or [top, bottom]. */
export function C({ r = 0.5, h = 1, p = [0, 0, 0], mid, seg = 40, open, ...o }) {
  const [a, b] = Array.isArray(r) ? r : [r, r]
  const g = memo(`c|${a}|${b}|${h}|${seg}|${open}`, () => new THREE.CylinderGeometry(a, b, h, seg, 1, !!open))
  return <Mesh geometry={g} p={mid ? p : [p[0], p[1] + h / 2, p[2]]} {...o} />
}
export function S({ r = 0.5, cut, ...o }) {
  const g = memo(`s|${r}|${cut}`, () => new THREE.SphereGeometry(r, 36, 24, 0, Math.PI * 2, 0, cut ?? Math.PI))
  return <Mesh geometry={g} {...o} />
}
export function T({ R = 0.5, r = 0.06, arc = Math.PI * 2, ...o }) {
  const g = memo(`t|${R}|${r}|${arc}`, () => new THREE.TorusGeometry(R, r, 14, 56, arc))
  return <Mesh geometry={g} {...o} />
}
export function Pill({ r = 0.15, h = 0.4, ...o }) {
  const g = memo(`p|${r}|${h}`, () => new THREE.CapsuleGeometry(r, h, 10, 24))
  return <Mesh geometry={g} {...o} />
}
/** Tube through a list of points. */
export function Tube({ pts, r = 0.05, closed, ...o }) {
  const g = memo(`u|${JSON.stringify(pts)}|${r}|${closed}`, () => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((v) => new THREE.Vector3(...v)), !!closed, 'catmullrom', 0.5), Math.max(24, pts.length * 14), r, 12, !!closed))
  return <Mesh geometry={g} {...o} />
}
/** Straight rod between two points. */
export function Rod({ a, b, r = 0.03, ...o }) {
  const { p, q, len } = useMemo(() => {
    const A = new THREE.Vector3(...a), D = new THREE.Vector3(...b).sub(A)
    return { p: A.clone().addScaledVector(D, 0.5), q: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.clone().normalize()), len: D.length() }
  }, [String(a), String(b)]) // eslint-disable-line
  return <group position={p} quaternion={q}><C r={r} h={len} mid seg={14} {...o} /></group>
}
/** Extruded outline. `path` draws on a THREE.Shape; `id` names it for the cache. Stands upright, facing +z. */
export function X({ id, path, d = 0.2, bevel = 0.03, ...o }) {
  const g = memo(`x|${id}|${d}|${bevel}`, () => {
    const s = new THREE.Shape(); path(s)
    const e = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 3, curveSegments: 20 })
    e.translate(0, 0, -d / 2); return e
  })
  return <Mesh geometry={g} {...o} />
}
export const poly = (pts) => (s) => { pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath() }

// The Poeage link: two tight corners, two wide ones.
export const linkPath = (w, h, a, b) => (s) => {
  const x = w / 2, y = h / 2
  s.moveTo(-x + a, y); s.lineTo(x - b, y); s.quadraticCurveTo(x, y, x, y - b); s.lineTo(x, -y + a); s.quadraticCurveTo(x, -y, x - a, -y)
  s.lineTo(-x + b, -y); s.quadraticCurveTo(-x, -y, -x, -y + b); s.lineTo(-x, y - a); s.quadraticCurveTo(-x, y, -x + a, y)
}
export const Tone = createContext('light')
/** Link-shaped platform that objects stand on. Its top is at y = 0. */
export function Plate({ w = 5, d = 4, h = 0.16, p = [0, 0, 0], c, rim = 'cyan', rot = 0 }) {
  const dark = useContext(Tone) === 'dark'
  const a = Math.min(w, d) * 0.06, b = Math.min(w, d) * 0.24
  return (
    <group position={[p[0], p[1] - h / 2, p[2]]} rotation={[-Math.PI / 2, 0, rot]}>
      <X id={`plate${w}|${d}`} path={linkPath(w, d, a, b)} d={h - 0.06} bevel={0.03} c={c ?? (dark ? '#22345f' : 'mist')} />
      {rim && <X id={`rim${w}|${d}`} path={linkPath(w + 0.07, d + 0.07, a, b)} d={0.03} bevel={0} c={rim} k="glow" p={[0, 0, -h * 0.28]} flat />}
    </group>
  )
}

// ---- movement -------------------------------------------------------------------------------------------------
/** Shared scene clock. It stops when the visitor presses pause, and starts at zero, where the still image was taken. */
export const Clock3 = createContext({ current: 0 })
export function Move({ fn, children, ...o }) {
  const ref = useRef(), t = useContext(Clock3)
  useFrame(() => fn(ref.current, t.current))
  return <group {...o}><group ref={ref}>{children}</group></group>
}
/** Gentle vertical float with an optional sway. */
export const FloatingObject = ({ y = 0.07, speed = 1, phase = 0, sway = 0.03, ...o }) => (
  <Move fn={(g, t) => { g.position.y = Math.sin(t * speed + phase) * y; g.rotation.z = Math.sin(t * speed * 0.7 + phase) * sway }} {...o} />
)
export const Spin = ({ speed = 1, axis = 'y', ...o }) => <Move fn={(g, t) => { g.rotation[axis] = t * speed }} {...o} />
/** Travels along points and starts again; items share the path by phase (0–1). */
export function Along({ pts, speed = 0.12, phase = 0, children, closed, face }) {
  const curve = useMemo(() => new THREE.CatmullRomCurve3(pts.map((v) => new THREE.Vector3(...v)), !!closed, 'catmullrom', closed ? 0.5 : 0.1), [JSON.stringify(pts), closed]) // eslint-disable-line
  return (
    <Move fn={(g, t) => {
      const u = (t * speed + phase) % 1
      curve.getPointAt(u, g.position)
      if (face) { const d = curve.getTangentAt(u); g.rotation.y = Math.atan2(-d.z, d.x) }
      if (!closed) g.scale.setScalar(Math.max(0.001, Math.min(1, u * 9, (1 - u) * 9)))
    }}>{children}</Move>
  )
}
/** A glowing link between two points with a pulse travelling along it. */
export function Link3({ a, b, lift = 0.6, c = 'cyan', r = 0.022, speed = 0.3, phase = 0 }) {
  const m = [(a[0] + b[0]) / 2, Math.max(a[1], b[1]) + lift, (a[2] + b[2]) / 2]
  return <><Tube pts={[a, m, b]} r={r} c={c} k="glow" flat /><Along pts={[a, m, b]} speed={speed} phase={phase}><S r={r * 3.2} c={c} k="glow" flat /></Along></>
}

// ---- screens --------------------------------------------------------------------------------------------------
// Abstract interface drawings: blocks and lines only, with no names, figures or readable text.
const bar = (g, x, y, w, h, c, r = 6) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill() }
const line = (g, pts, c, w = 6) => { g.strokeStyle = c; g.lineWidth = w; g.lineJoin = g.lineCap = 'round'; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke() }
const dot = (g, x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill() }
const K = { bg: '#f7faff', side: '#1e40af', soft: '#dbe6fa', mid: '#a9bfe8', cy: '#06b6d4', bl: '#3b82f6', am: '#f5a524', gr: '#12a674', co: '#ee4266', vi: '#6d4be8' }
const draw = {
  dashboard(g, w, h) {
    bar(g, 0, 0, w * 0.17, h, K.side, 0); for (let i = 0; i < 5; i++) bar(g, w * 0.04, 40 + i * 46, w * 0.09, 14, i ? '#5b78cf' : '#fff')
    ;[K.bl, K.cy, K.gr].forEach((c, i) => { bar(g, w * (0.21 + i * 0.26), 26, w * 0.235, h * 0.2, '#fff', 12); bar(g, w * (0.23 + i * 0.26), 42, w * 0.07, 12, K.mid); bar(g, w * (0.23 + i * 0.26), 66, w * 0.13, 18, c) })
    bar(g, w * 0.21, h * 0.34, w * 0.5, h * 0.58, '#fff', 12); bar(g, w * 0.73, h * 0.34, w * 0.235, h * 0.58, '#fff', 12)
    ;[0.45, 0.7, 0.55, 0.85, 0.65, 1].forEach((v, i) => bar(g, w * (0.245 + i * 0.075), h * (0.86 - v * 0.4), w * 0.045, h * v * 0.4, i === 5 ? K.cy : K.bl))
    g.lineWidth = 22; [[0, 3.6, K.bl], [3.7, 5.2, K.cy], [5.3, 6.2, K.am]].forEach(([a, b, c]) => { g.strokeStyle = c; g.beginPath(); g.arc(w * 0.847, h * 0.62, w * 0.07, a, b); g.stroke() })
  },
  pipeline(g, w, h) {
    ;[K.mid, K.bl, K.cy, K.gr].forEach((c, i) => { const x = w * (0.03 + i * 0.242); bar(g, x, 24, w * 0.215, h - 48, K.soft, 14); bar(g, x + 14, 42, w * 0.11, 14, c)
      for (let j = 0; j < 4 - i; j++) { bar(g, x + 12, 76 + j * 74, w * 0.215 - 24, 62, '#fff', 10); bar(g, x + 24, 90 + j * 74, w * 0.1, 10, K.mid); dot(g, x + 34, 120 + j * 74, 9, c); bar(g, x + 50, 115 + j * 74, w * 0.07, 9, K.soft) } })
  },
  site(g, w, h) {
    bar(g, 0, 0, w, 44, '#fff', 0); bar(g, 24, 15, 70, 15, K.side); for (let i = 0; i < 4; i++) bar(g, w - 280 + i * 64, 17, 44, 10, K.mid)
    const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#1e40af'); gr.addColorStop(1, '#06b6d4'); g.fillStyle = gr; g.fillRect(0, 44, w, h * 0.46)
    bar(g, 34, 84, w * 0.4, 22, '#fff'); bar(g, 34, 116, w * 0.3, 22, '#fff'); bar(g, 34, 158, w * 0.17, 28, K.am, 8); bar(g, w * 0.6, 76, w * 0.33, h * 0.32, '#ffffff44', 16)
    for (let i = 0; i < 3; i++) { bar(g, 30 + i * (w - 40) / 3, h * 0.64, (w - 100) / 3, h * 0.3, '#fff', 12); dot(g, 62 + i * (w - 40) / 3, h * 0.72, 14, [K.bl, K.cy, K.am][i]); bar(g, 46 + i * (w - 40) / 3, h * 0.8, w * 0.2, 11, K.mid); bar(g, 46 + i * (w - 40) / 3, h * 0.86, w * 0.15, 9, K.soft) }
  },
  code(g, w, h) {
    bar(g, 0, 0, w, h, '#0f1830', 0); [K.co, K.am, K.gr].forEach((c, i) => dot(g, 26 + i * 24, 24, 7, c))
    ;[[0, .3, K.vi], [1, .42, K.cy], [1, .25, K.am], [2, .5, '#dbe6fa'], [2, .32, K.gr], [1, .2, K.cy], [0, .12, K.vi], [0, .36, K.bl], [1, .46, '#dbe6fa'], [1, .28, K.am]].forEach(([t, l, c], i) => { const y = 58 + i * ((h - 78) / 10); bar(g, 28 + t * 34, y, w * l, 13, c); if (i % 3 === 1) bar(g, 40 + t * 34 + w * l, y, w * 0.14, 13, '#5b78cf') })
  },
  calendar(g, w, h) {
    for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) { const on = { '0,2': K.cy, '1,1': K.bl, '1,4': K.cy, '2,3': K.co, '3,0': K.bl, '3,3': K.gr }[`${r},${c}`]; bar(g, w * (0.05 + c * 0.183), h * (0.06 + r * 0.232), w * 0.16, h * 0.19, on ?? K.soft, 10) }
  },
  chat(g, w, h) {
    ;[[0, .56], [1, .42], [0, .66], [1, .5]].forEach(([me, l], i) => { const y = h * (0.1 + i * 0.2); bar(g, me ? w * (0.93 - l) : w * 0.07, y, w * l, h * 0.14, me ? K.bl : '#fff', 22); bar(g, (me ? w * (0.93 - l) : w * 0.07) + 18, y + h * 0.055, w * l * 0.65, 10, me ? '#bcd1ff' : K.mid) })
  },
  course(g, w, h) {
    bar(g, w * 0.04, h * 0.07, w * 0.6, h * 0.56, K.side, 14); g.fillStyle = '#fff'; g.beginPath(); const x = w * 0.32, y = h * 0.35; g.moveTo(x - 18, y - 28); g.lineTo(x + 30, y); g.lineTo(x - 18, y + 28); g.fill()
    for (let i = 0; i < 5; i++) { bar(g, w * 0.68, h * (0.07 + i * 0.18), w * 0.28, h * 0.15, '#fff', 10); dot(g, w * 0.72, h * (0.145 + i * 0.18), 10, i < 3 ? K.gr : K.mid); bar(g, w * 0.76, h * (0.13 + i * 0.18), w * 0.15, 10, K.mid) }
    bar(g, w * 0.04, h * 0.72, w * 0.6, 14, K.soft); bar(g, w * 0.04, h * 0.72, w * 0.38, 14, K.cy); bar(g, w * 0.04, h * 0.82, w * 0.4, 14, K.mid)
  },
  exam(g, w, h) { for (let i = 0; i < 4; i++) { const y = h * (0.1 + i * 0.22); dot(g, w * 0.14, y + 18, 17, i === 1 ? K.gr : K.soft); bar(g, w * 0.26, y + 4, w * (i % 2 ? .5 : .62), 13, i === 1 ? K.gr : K.mid); bar(g, w * 0.26, y + 26, w * 0.34, 10, K.soft) } },
  patient(g, w, h) {
    dot(g, w * 0.17, h * 0.19, w * 0.09, K.bl); bar(g, w * 0.32, h * 0.12, w * 0.4, 16, K.side); bar(g, w * 0.32, h * 0.2, w * 0.26, 12, K.mid); bar(g, w * 0.05, h * 0.38, w * 0.9, h * 0.27, '#fff', 14)
    line(g, [[.08, .52], [.27, .52], [.33, .42], [.41, .62], [.48, .47], [.53, .52], [.92, .52]].map(([a, b]) => [a * w, b * h]), K.co, 7); [K.cy, K.gr, K.am].forEach((c, i) => bar(g, w * (0.05 + i * 0.31), h * 0.72, w * 0.28, h * 0.2, c, 12))
  },
  invoice(g, w, h) { bar(g, w * 0.1, h * 0.07, w * 0.34, 20, K.side); for (let i = 0; i < 5; i++) { bar(g, w * 0.1, h * (0.24 + i * 0.105), w * 0.42, 11, K.mid); bar(g, w * 0.72, h * (0.24 + i * 0.105), w * 0.18, 11, K.bl) } bar(g, w * 0.1, h * 0.8, w * 0.8, 4, K.mid); bar(g, w * 0.56, h * 0.86, w * 0.34, 22, K.cy) },
  shop(g, w, h) { for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) { const x = w * (0.06 + c * 0.46), y = h * (0.05 + r * 0.315); bar(g, x, y, w * 0.42, h * 0.285, '#fff', 14); bar(g, x + 12, y + 12, w * 0.42 - 24, h * 0.15, [K.cy, K.am, K.bl, K.co, K.gr, K.vi][r * 2 + c], 10); bar(g, x + 14, y + h * 0.195, w * 0.22, 11, K.mid); bar(g, x + 14, y + h * 0.235, w * 0.13, 11, K.side) } },
  search(g, w, h) { bar(g, w * 0.06, h * 0.07, w * 0.88, h * 0.12, '#fff', 30); dot(g, w * 0.12, h * 0.13, 10, K.bl); bar(g, w * 0.17, h * 0.118, w * 0.4, 12, K.mid); for (let i = 0; i < 4; i++) { const y = h * (0.27 + i * 0.18); if (!i) bar(g, w * 0.04, y - 12, w * 0.92, h * 0.17, '#d8f4fa', 14); bar(g, w * 0.08, y, w * 0.5, 15, i ? K.mid : K.side); bar(g, w * 0.08, y + 26, w * 0.78, 9, K.soft); bar(g, w * 0.08, y + 43, w * 0.62, 9, K.soft) } },
  vision(g, w, h) { bar(g, 0, 0, w, h, '#0f1830', 0); [[.08, .3, .22, K.gr], [.39, .26, .24, K.co], [.71, .32, .21, K.gr]].forEach(([x, y, s, c]) => { dot(g, w * (x + s / 2), h * (y + s * 0.8), w * s * 0.3, '#8fa3c7'); dot(g, w * (x + s / 2), h * (y + s * 0.8), w * s * 0.11, '#0f1830'); g.strokeStyle = c; g.lineWidth = 7; g.strokeRect(w * x, h * y, w * s, h * s * 1.6); bar(g, w * x, h * y - 24, w * s * 0.6, 16, c, 3) }) },
  app(g, w, h) { const gr = g.createLinearGradient(0, 0, w, h * 0.4); gr.addColorStop(0, '#1e40af'); gr.addColorStop(1, '#06b6d4'); g.fillStyle = gr; g.fillRect(0, 0, w, h * 0.36); dot(g, w * 0.17, h * 0.12, 26, '#fff'); bar(g, w * 0.32, h * 0.1, w * 0.4, 18, '#fff'); bar(g, w * 0.08, h * 0.22, w * 0.84, h * 0.2, '#fff', 24); bar(g, w * 0.15, h * 0.27, w * 0.3, 14, K.mid); bar(g, w * 0.15, h * 0.33, w * 0.5, 22, K.bl)
    for (let i = 0; i < 4; i++) { bar(g, w * (0.08 + (i % 2) * 0.44), h * (0.47 + (i >> 1) * 0.2), w * 0.4, h * 0.17, '#fff', 20); dot(g, w * (0.2 + (i % 2) * 0.44), h * (0.53 + (i >> 1) * 0.2), 20, [K.cy, K.am, K.vi, K.gr][i]) } bar(g, 0, h * 0.9, w, h * 0.1, '#fff', 0); for (let i = 0; i < 4; i++) dot(g, w * (0.16 + i * 0.23), h * 0.95, 11, i ? K.mid : K.bl) },
  map(g, w, h) { bar(g, 0, 0, w, h, '#e4eefc', 0); [[0, .3, 1, .42], [.3, 0, .42, 1], [0, .8, 1, .62], [.75, 0, .66, 1]].forEach(([a, b, c, d]) => line(g, [[a * w, b * h], [c * w, d * h]], '#fff', 26)); line(g, [[.1, .9], [.38, .72], [.36, .38], [.7, .34], [.73, .12]].map(([a, b]) => [a * w, b * h]), K.bl, 12) },
  shapes(g, w, h) { bar(g, w * .08, h * .1, w * .38, h * .36, K.bl, 16); dot(g, w * .72, h * .28, h * .17, K.am); bar(g, w * .08, h * .56, w * .84, h * .13, K.soft); bar(g, w * .08, h * .76, w * .5, h * .13, K.cy) },
}
const screenMat = (kind, ratio) => memo(`scr|${kind}|${ratio.toFixed(2)}`, () => {
  const c = document.createElement('canvas'); c.width = ratio >= 1 ? 640 : 400; c.height = Math.round(c.width / ratio)
  const g = c.getContext('2d'); g.fillStyle = K.bg; g.fillRect(0, 0, c.width, c.height); draw[kind](g, c.width, c.height)
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8
  return new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: '#ffffff', emissiveIntensity: 0.32, roughness: 0.3 })
})
/** Upright flat screen facing +z, centred on p. */
export function Screen({ w = 1.6, h = 1, kind = 'dashboard', p, rot }) {
  const g = memo(`pl|${w}|${h}`, () => new THREE.PlaneGeometry(w, h))
  return <Mesh geometry={g} material={screenMat(kind, w / h)} p={p} rot={rot} flat />
}
/** Floating interface panel with a rounded frame. */
export const Panel = ({ w = 1.6, h = 1, kind, c = 'white', ...o }) => <group {...o}><B s={[w + 0.1, h + 0.1, 0.07]} r={0.05} c={c} mid /><Screen w={w} h={h} kind={kind} p={[0, 0, 0.037]} /></group>
