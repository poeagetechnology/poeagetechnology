import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Plate } from '../kit'
import { Calendar3, Hospital, Laptop, Monitor3, Phone, Pos, Shop, Tablet3, icons } from '../props'
import { productVisuals } from '../../content/visuals'

const G = (o) => <group {...o} />
const devices = {
  crm: <G position={[0, 0, -0.5]}><Laptop kind="pipeline" k={1.5} /></G>,
  erp: <G position={[0, 0, -1]}><Monitor3 kind="dashboard" k={1.55} /></G>,
  medicalCrm: <><G position={[-0.7, 0, -0.7]}><Phone kind="patient" k={1.6} rot={[0, 0.15, 0]} c="blue" /></G><G position={[0.95, 0, -0.9]}><Phone kind="chat" k={1.4} rot={[0, -0.15, 0]} /></G></>,
  medicalErp: <><G position={[-1.5, 0, -1]}><Hospital k={1.1} /></G><G position={[1.45, 0, -0.9]}><Monitor3 kind="patient" k={1.05} /></G></>,
  billing: <G position={[-0.45, 0, -0.8]} scale={1.65}><Pos /></G>,
  lms: <><G position={[-0.65, 0, -0.55]}><Laptop kind="course" k={1.35} /></G><G position={[1.95, 0, -0.5]}><Tablet3 kind="exam" k={0.85} rot={[-0.1, -0.25, 0]} /></G></>,
  hub: <><G position={[-0.95, 0, -0.8]} scale={1.35}><Shop /></G><G position={[1.3, 0, -0.7]}><Phone kind="shop" k={1.35} rot={[0, -0.15, 0]} /></G></>,
}
/** The chosen feature rises from its platform. */
function Lift({ on, children, ...o }) {
  const ref = useRef(), y = useRef(on ? 1 : 0)
  useFrame((_, dt) => { y.current = THREE.MathUtils.damp(y.current, on ? 1 : 0, 7, dt); ref.current.position.y = y.current * 0.28; ref.current.scale.setScalar(1 + y.current * 0.32) })
  return <group {...o}><group ref={ref}>{children}</group></group>
}
const make = ({ device, icons: names, rim }) => function Showcase({ active = 0 }) {
  const n = names.length, span = 5.4
  return (
    <>
      <Plate w={6.8} d={4.4} rim={rim} />{devices[device]}
      {names.map((name, i) => {
        const x = ((i + 0.5) / n - 0.5) * span, z = 1.35 + 0.3 * (1 - (x / 2.7) ** 2), I = icons[name]
        return <G key={name} position={[x, 0.08, z]}><Plate w={span / n - 0.12} d={0.9} h={0.12} c={i === active ? 'cyan' : 'paper'} rim={null} /><Lift on={i === active} scale={0.42}><I /></Lift></G>
      })}
    </>
  )
}
export const showcases = Object.fromEntries(Object.values(productVisuals).map((v) => [v.device, make(v)]))
