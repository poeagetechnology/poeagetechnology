import { useContext, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { B, C, Clock3, FloatingObject as Fl, Link3, Plate, T, X, linkPath } from '../kit'
import { Brain, CapBooks, Cloud, Database, Hospital, Megaphone, Monitor3, Phone, Server } from '../props'

// The core of the ecosystem: an arm assembles the Poeage mark. Proportions are measured from the logo artwork.
const TILE = 2.6, PX = TILE / 572
const TILE_POS = new THREE.Vector3(1, 0, 0.35), BASE = new THREE.Vector3(-2, 0, -0.95)
const SHOULDER_Y = 1.12, L1 = 2.05, L2 = 1.95, TOOL = 0.62, REST_Y = 0.13, SEG_H = 0.16, HOVER = 1.15
const STEP = 3.6, HOLD = 3.4, RESET = 1.6, LOOP = STEP * 3 + HOLD + RESET, START = STEP * 2 + 2.62
const HOME = new THREE.Vector3(-0.2, HOVER, 0.9)
const SEGMENTS = [{ len: 314, at: [438, 595], angle: 0, tray: [-1.72, 1.62] }, { len: 210, at: [543, 402], angle: -60, tray: [-1.16, 1.74] }, { len: 210, at: [606.5, 584], angle: 48.5, tray: [-0.62, 1.8] }].map((s) => ({
  len: s.len * PX, yaw: THREE.MathUtils.degToRad(-s.angle),
  place: new THREE.Vector3(TILE_POS.x + (s.at[0] - 540) * PX, REST_Y + 0.05, TILE_POS.z + (s.at[1] - 540) * PX),
  pick: new THREE.Vector3(s.tray[0], REST_Y, s.tray[1]),
}))
const ease = (t) => t * t * (3 - 2 * t)
const clamp01 = (t) => Math.min(1, Math.max(0, t))
const { lerp } = THREE.MathUtils
const tmp = new THREE.Vector3()

// Tool position within one pick-and-place cycle; returns true while a segment is held.
function toolAt(t, i, out) {
  const { pick, place } = SEGMENTS[i], prev = i ? SEGMENTS[i - 1].place : HOME, k = t / STEP
  if (k < 0.24) { out.lerpVectors(prev, pick, ease(k / 0.24)); out.y = HOVER }
  else if (k < 0.34) { out.copy(pick); out.y = lerp(HOVER, pick.y + SEG_H, ease((k - 0.24) / 0.1)) }
  else if (k < 0.44) { out.copy(pick); out.y = lerp(pick.y + SEG_H, HOVER, ease((k - 0.34) / 0.1)) }
  else if (k < 0.76) { const e = ease((k - 0.44) / 0.32); out.lerpVectors(pick, place, e); out.y = HOVER + Math.sin(e * Math.PI) * 0.25 }
  else if (k < 0.87) { out.copy(place); out.y = lerp(HOVER, place.y + SEG_H, ease((k - 0.76) / 0.11)) }
  else { out.copy(place); out.y = lerp(place.y + SEG_H, HOVER, ease((k - 0.87) / 0.13)) }
  return k >= 0.34 && k < 0.87
}

function tileMaterial() {
  const c = document.createElement('canvas'); c.width = c.height = 256
  const g = c.getContext('2d'), grad = g.createLinearGradient(20, 20, 236, 236)
  grad.addColorStop(0.1, '#0000ff'); grad.addColorStop(1, '#0092b8'); g.fillStyle = grad; g.fillRect(0, 0, 256, 256)
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.repeat.set(1 / TILE, 1 / TILE); map.offset.set(0.5, 0.5)
  return new THREE.MeshStandardMaterial({ map, roughness: 0.35, metalness: 0.1 })
}
const Hub = ({ r, w }) => <group rotation={[Math.PI / 2, 0, 0]}><C r={r} h={w} c="blue" mid /><C r={r * 0.72} h={w + 0.03} c="navy" mid /><T R={r * 0.72} r={0.018} rot={[Math.PI / 2, 0, 0]} p={[0, w / 2 + 0.015, 0]} c="cyan" k="glow" /></group>

function MarkArm() {
  const clock = useContext(Clock3), turret = useRef(), shoulder = useRef(), elbow = useRef(), wrist = useRef(), segs = useRef([]), tool = useRef(new THREE.Vector3())
  const tile = useMemo(tileMaterial, [])
  useFrame(() => {
    const t = (clock.current + START) % LOOP, pos = tool.current
    let active = -1, holding = false
    if (t < STEP * 3) { active = Math.floor(t / STEP); holding = toolAt(t - active * STEP, active, pos) }
    else { const u = clamp01((t - STEP * 3) / 1.4); pos.lerpVectors(SEGMENTS[2].place, HOME, ease(u)); pos.y = HOVER + Math.sin(u * Math.PI) * 0.2 }
    // Segments wait on the tray, travel with the tool, rest in the mark, or glide back at the end of the loop.
    const back = ease(clamp01((t - STEP * 3 - HOLD) / RESET))
    SEGMENTS.forEach((s, i) => {
      const m = segs.current[i], u = (t - i * STEP) / STEP
      if (i === active && holding) { m.position.set(pos.x, pos.y - SEG_H, pos.z); m.rotation.y = s.yaw * ease(clamp01((u - 0.44) / 0.32)) }
      else if (t >= STEP * 3 || i < active || (i === active && u >= 0.87)) { m.position.lerpVectors(s.place, s.pick, back); m.position.y += Math.sin(back * Math.PI) * 0.7; m.rotation.y = s.yaw * (1 - back) }
      else { m.position.copy(s.pick); m.rotation.y = 0 }
    })
    // Two-link inverse kinematics in the turret's vertical plane; the tool always points straight down.
    tmp.copy(pos).sub(BASE); turret.current.rotation.y = Math.atan2(-tmp.z, tmp.x)
    const r = Math.hypot(tmp.x, tmp.z), y = pos.y + TOOL - SHOULDER_Y, d = Math.min(Math.hypot(r, y), L1 + L2 - 0.02)
    const a1 = Math.atan2(y, r) + Math.acos((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d)), a2 = Math.acos((L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2)) - Math.PI
    shoulder.current.rotation.z = a1; elbow.current.rotation.z = a2; wrist.current.rotation.z = -(a1 + a2)
  })
  return (
    <>
      <group position={BASE}>
        <C r={[0.72, 0.78]} h={0.18} c="navy" /><C r={[0.44, 0.54]} h={0.44} p={[0, 0.16, 0]} /><T R={0.55} r={0.025} rot={[Math.PI / 2, 0, 0]} p={[0, 0.2, 0]} c="cyan" k="glow" />
        <group ref={turret}><C r={[0.36, 0.42]} h={0.34} p={[0, 0.55, 0]} />
          <group ref={shoulder} position={[0, SHOULDER_Y, 0]}><Hub r={0.33} w={0.66} /><X id="upper" path={linkPath(0.46, L1 + 0.46, 0.06, 0.22)} d={0.3} rot={[0, 0, -Math.PI / 2]} p={[L1 / 2, 0, 0]} />
            <group ref={elbow} position={[L1, 0, 0]}><Hub r={0.26} w={0.52} /><X id="fore" path={linkPath(0.36, L2 + 0.36, 0.05, 0.17)} d={0.24} rot={[0, 0, -Math.PI / 2]} p={[L2 / 2, 0, 0]} />
              <group ref={wrist} position={[L2, 0, 0]}><Hub r={0.19} w={0.4} /><C r={[0.1, 0.13]} h={0.3} p={[0, -0.42, 0]} /><C r={0.055} h={0.16} p={[0, -0.55, 0]} c="navy" /><C r={[0.07, 0.15]} h={0.08} p={[0, -0.62, 0]} c="cyan" k="glow" /></group>
            </group>
          </group>
        </group>
      </group>
      <X id="tile" path={linkPath(TILE, TILE, 0.29, 0.29)} d={0.1} rot={[-Math.PI / 2, 0, 0]} p={[TILE_POS.x, 0.08, TILE_POS.z]} material={tile} />
      <X id="traySlab" path={linkPath(1.95, 1.75, 0.08, 0.5)} d={0.06} bevel={0.02} rot={[-Math.PI / 2, 0, 0]} p={[-1.17, 0.05, 1.72]} c="pale" />
      {SEGMENTS.map((s, i) => <group key={i} ref={(el) => { segs.current[i] = el }}><X id={`seg${s.len}`} path={linkPath(102 * PX, s.len, 9 * PX, 60 * PX)} d={SEG_H - 0.04} bevel={0.02} rot={[-Math.PI / 2, 0, 0]} p={[0, 0.08, 0]} c="paper" /></group>)}
    </>
  )
}

const nodes = [
  ['ai', '/artificial-intelligence/', [-3.7, -4.3], 'violet', 1.05, <Brain key="n" />],
  ['enterprise', '/enterprise-software/', [1.6, -4.4], 'amber', 0.95, <Database key="n" />],
  ['saas', '/saas-development/', [4.9, -3.4], 'sky', 0.72, <group key="n"><Server n={4} /><Cloud k={0.8} p={[0, 1.9, 0]} /></group>],
  ['mobile', '/mobile-app-development/', [6, -0.7], 'green', 0.95, <Phone key="n" rot={[0, 0.2, 0]} />],
  ['learning', '/e-learning/', [4.5, 3.9], 'amber', 0.95, <CapBooks key="n" />],
  ['marketing', '/digital-marketing/', [-5, 3.4], 'orange', 0.8, <Megaphone key="n" />],
  ['healthcare', '/healthcare-technology/', [-6, -1.1], 'coral', 0.72, <Hospital key="n" />],
]
export function ecosystem({ onPick }) {
  const pick = (to) => onPick && { onClick: (e) => { e.stopPropagation(); if (e.delta < 6) onPick(to) }, onPointerOver: () => { document.body.style.cursor = 'pointer' }, onPointerOut: () => { document.body.style.cursor = '' } }
  return (
    <>
      <group {...pick('/robotics-automation/')}><group scale={1.16}><Plate w={6} d={5} h={0.22} p={[-0.35, 0, 0.25]} /><MarkArm /></group><group position={[-0.5, 0, 3.4]} userData={{ anchor: 'robotics' }} /></group>
      {nodes.map(([id, to, [x, z], c, k, el], i) => (
        <group key={id}>
          <group position={[x, 0, z]} {...pick(to)}><Plate w={2.3} d={1.9} c="paper" rim={c} /><Fl y={0.03} sway={0} phase={i} scale={k}>{el}</Fl><group position={[0, 0, 1.05]} userData={{ anchor: id }} /></group>
          <Link3 a={[x * 0.8, 0.02, z * 0.8]} b={[x * 0.5, 0.02, z * 0.55]} lift={0.45} phase={i / 7} c={c} />
        </group>
      ))}
    </>
  )
}
ecosystem.view = { dir: [0.1, 0.6, 1], fill: 0.95 }
