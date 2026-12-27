import { Suspense, use, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer, PerformanceMonitor } from '@react-three/drei'
import * as THREE from 'three'
import { Clock3, Tone } from './kit'
import { loadScene } from './scenes'

const v = new THREE.Vector3(), right = new THREE.Vector3(), up = new THREE.Vector3(), box = new THREE.Box3()
const DIR = { object: [0.62, 0.52, 1], scene: [0.36, 0.46, 1] }

// Finds the camera distance and target that make the whole model fill the frame, whatever its size.
function frame(root, camera, view, id) {
  const pts = []
  box.makeEmpty()
  root.updateWorldMatrix(true, true)
  root.traverse((o) => {
    if (!o.isMesh || !o.visible) return
    const pos = o.geometry.attributes.position, step = Math.max(1, Math.floor(pos.count / 220))
    for (let i = 0; i < pos.count; i += step) { v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld); pts.push(v.clone()); box.expandByPoint(v) }
  })
  const dir = new THREE.Vector3(...(view.dir ?? DIR[id.startsWith('icon') ? 'object' : 'scene'])).normalize()
  const target = box.getCenter(new THREE.Vector3())
  let dist = box.getSize(new THREE.Vector3()).length() * 2
  const fill = view.fill ?? 0.88, tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
  for (let n = 0; n < 7; n++) {
    camera.position.copy(target).addScaledVector(dir, dist); camera.lookAt(target); camera.updateMatrixWorld(); camera.updateProjectionMatrix()
    let x0 = 9, x1 = -9, y0 = 9, y1 = -9
    for (const p of pts) { v.copy(p).project(camera); x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y) }
    camera.matrixWorld.extractBasis(right, up, v)
    target.addScaledVector(right, ((x0 + x1) / 2) * dist * tan * camera.aspect).addScaledVector(up, ((y0 + y1) / 2) * dist * tan)
    dist *= Math.max(x1 - x0, y1 - y0) / 2 / fill
  }
  return { target, dist, yaw: Math.atan2(dir.x, dir.z), pitch: Math.asin(dir.y), radius: box.getSize(v).length() / 2, center: box.getCenter(new THREE.Vector3()), floor: box.min.y }
}

function Rig({ id, root, view, input, onReady, onAnchors, tone, shadowSize }) {
  const { camera, size, gl } = useThree()
  const [fit, setFit] = useState(null)
  const frames = useRef(0), now = useRef({ x: 0, y: 0 })
  useEffect(() => { frames.current = 0; setFit(null) }, [size.width, size.height, view])
  useFrame((_, dt) => {
    // Runs after the objects have taken their first pose, because this component is mounted after them.
    let f = fit
    if (!f) { f = frame(root.current, camera, view, id); setFit(f) }
    const i = input.current, k = 1 - Math.exp(-4 * dt)
    now.current.x += ((i.x ?? 0) * 0.2 + (i.drag ?? 0) + (i.scroll ?? 0) * 0.35 - now.current.x) * k
    now.current.y += ((i.y ?? 0) * 0.08 - now.current.y) * k
    const yaw = f.yaw - now.current.x, pitch = THREE.MathUtils.clamp(f.pitch + now.current.y, 0.05, 1.4)
    camera.position.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)).multiplyScalar(f.dist).add(f.target)
    camera.near = f.dist / 20; camera.far = f.dist * 6; camera.updateProjectionMatrix(); camera.lookAt(f.target); camera.updateMatrixWorld()
    if (onAnchors) {
      const out = {}
      root.current.traverse((o) => { if (o.userData.anchor) { o.getWorldPosition(v).project(camera); out[o.userData.anchor] = [(v.x + 1) * 50, (1 - v.y) * 50] } })
      onAnchors(out)
    }
    if (++frames.current === 3) onReady?.(gl)
  })
  if (!fit) return null
  const { center: c, radius: r } = fit
  return (
    <>
      <Key c={c} r={r} size={shadowSize} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[c.x, fit.floor - 0.005, c.z]} receiveShadow>
        <planeGeometry args={[r * 8, r * 8]} /><shadowMaterial color={tone === 'dark' ? '#000000' : '#1e3a8a'} opacity={tone === 'dark' ? 0.5 : 0.2} />
      </mesh>
    </>
  )
}
function Key({ c, r, size }) {
  const target = useMemo(() => { const o = new THREE.Object3D(); o.position.copy(c); return o }, [c])
  return (
    <>
      <primitive object={target} />
      <directionalLight target={target} position={[c.x - r * 0.6, c.y + r * 2.7, c.z + r * 1.1]} intensity={1.9} castShadow shadow-mapSize={[size, size]} shadow-camera-left={-r * 1.15} shadow-camera-right={r * 1.15} shadow-camera-top={r * 1.15} shadow-camera-bottom={-r * 1.15} shadow-camera-near={0.1} shadow-camera-far={r * 6} shadow-radius={5} shadow-bias={-0.0005} shadow-normalBias={0.02} />
    </>
  )
}

function Content({ id, root, extra, ...rig }) {
  const Scene = use(loadScene(id))
  const view = Scene.view ?? NO_VIEW
  return <><group ref={root}><Scene {...extra} /></group><Rig id={id} root={root} view={view} {...rig} /></>
}
const NO_VIEW = {}
function Ticker({ clock, paused }) { useFrame((_, dt) => { if (!paused) clock.current += Math.min(dt, 0.05) }, -1); return null }

export default function Stage({ scene, tone = 'light', paused, visible = true, lite, input, onReady, onAnchors, extra, still }) {
  const clock = useRef(0), root = useRef()
  const none = useRef({})
  const [dpr, setDpr] = useState(lite ? 1.25 : 1.75)
  return (
    <Canvas shadows="percentage" dpr={still ?? [1, dpr]} frameloop={visible ? 'always' : 'never'} camera={{ fov: 26 }} aria-hidden="true"
      gl={{ antialias: true, alpha: true, toneMapping: THREE.NeutralToneMapping, toneMappingExposure: tone === 'dark' ? 1.08 : 1, preserveDrawingBuffer: Boolean(still) }}>
      {!still && <PerformanceMonitor onDecline={() => setDpr(1)} />}
      <Ticker clock={clock} paused={paused || Boolean(still)} />
      <Environment resolution={128} frames={1} environmentIntensity={tone === 'dark' ? 0.75 : 0.85}>
        <color attach="background" args={[tone === 'dark' ? '#5f79b5' : '#aebcd8']} />
        <Lightformer intensity={2.6} position={[0, 5, 2]} rotation={[Math.PI / 2, 0, 0]} scale={[8, 5, 1]} />
        <Lightformer intensity={1.8} position={[-5, 2, 3]} rotation={[0, Math.PI / 2.6, 0]} scale={[4, 4, 1]} />
        <Lightformer intensity={1.6} color="#7fe3f5" position={[5, 1.5, -2]} rotation={[0, -Math.PI / 2, 0]} scale={[5, 2, 1]} />
      </Environment>
      <directionalLight position={[6, 3, -5]} intensity={tone === 'dark' ? 1.5 : 0.6} color="#8fdcf0" />
      <Clock3 value={clock}><Tone value={tone}><Suspense fallback={null}>
        <Content key={scene} id={scene} root={root} extra={extra} input={input ?? none} tone={tone} onReady={onReady} onAnchors={onAnchors} shadowSize={lite ? 512 : 1024} />
      </Suspense></Tone></Clock3>
    </Canvas>
  )
}
