import { Along, B, C, FloatingObject as Fl, Link3, Panel, Plate, Rod, S, T, Tube } from '../kit'
import { Badge, Bars, Bed, Bell, Blocks, Brain, Bubble, Calendar3, Card, Chip, Cnc, Coin, Coins, Contact, Crate, Cross, Database, Desk, Doctor, Doc, Envelope, Eye, Factory, Flask, Funnel, Heart, Hospital, Invoice, Mic, Microscope, Monitor3, Neural, Pallet, People, Person, Phone, Pills, Pos, Rack, Scanner, Star, Trend, Truck } from '../props'

const G = (o) => <group {...o} />
const ring = (n, rx, rz, start = 0) => Array.from({ length: n }, (_, i) => { const a = start + (i / n) * Math.PI * 2; return [Math.cos(a) * rx, Math.sin(a) * rz] })

export function ai() {
  const around = [[-2.5, 0.9, <Eye key="e" />, 0.62], [2.5, 0.9, <Trend key="t" />, 0.7], [-2.45, -1.2, <Mic key="m" />, 0.72], [2.45, -1.2, <Bubble key="b" c="cyan" />, 0.85]]
  return <><Plate w={6.8} d={4.6} rim="violet" /><G position={[0, 0, -0.1]} scale={1.7}><Chip /></G><G position={[0, 0.65, -0.1]} scale={1.75}><Fl y={0.03} sway={0.01}><Brain /></Fl></G>
    {around.map(([x, z, el, k], i) => <G key={i}><Plate w={1.6} d={1.3} h={0.12} p={[x, 0.12, z]} c="blue" /><G position={[x, 0.14, z]} scale={k}>{el}</G><Link3 a={[x * 0.72, 0.15, z * 0.8]} b={[x * 0.2, 1.6, 0]} lift={0.25} phase={i / 4} c={i % 2 ? 'cyan' : 'violet'} /></G>)}</>
}
export function automation() {
  const out = [[2.1, 1.75, -0.9, <Calendar3 key="a" k={0.7} />], [2.65, 0.05, 0.1, <Contact key="b" />, 0.8], [1.65, 0.0, 1.45, <Bell key="c" />, 0.55]]
  return <><Plate w={6.8} d={4.4} rim="violet" /><G position={[-1.75, 0, 0]}><Phone kind="chat" k={1.55} rot={[0, 0.25, 0]} /></G><Fl position={[-2.9, 1.65, 0.75]} y={0.05}><Bubble c="sky" k={0.75} /></Fl>
    <G position={[0.25, 0, 0]}><C r={[0.5, 0.62]} h={0.35} c="blue" /><T R={0.56} r={0.03} rot={[Math.PI / 2, 0, 0]} p={[0, 0.2, 0]} c="cyan" k="glow" /><G position={[0, 0.7, 0]} scale={0.95}><Fl y={0.05}><Neural /></Fl></G></G>
    <Link3 a={[-1.1, 1.5, 0.1]} b={[-0.1, 1.4, 0]} lift={0.4} />{out.map(([x, y, z, el, k = 1], i) => <G key={i}><Link3 a={[0.5, 1.4, 0]} b={[x - 0.35, y + 0.55, z]} lift={0.3} phase={i / 3} c={['cyan', 'violet', 'amber'][i]} /><Fl position={[x, y, z]} y={y ? 0.05 : 0} sway={0} phase={i}><G scale={k}>{el}</G></Fl></G>)}
    <G position={[-0.3, 0, 1.55]} scale={0.55}><Envelope /></G></>
}
export function enterprise() {
  const items = [<Contact key="c" />, <Blocks key="b" />, <Invoice key="i" />, <Badge key="h" />, <Rack key="r" w={1.5} />, <Bars key="s" />]
  return <><Plate w={3} d={2.7} /><Database k={1.15} n={4} />{ring(6, 3.2, 2.35, 0.52).map(([x, z], i) => <G key={i}><Plate w={1.75} d={1.5} p={[x, 0, z]} c="paper" rim={['cyan', 'amber', 'coral', 'green', 'sky', 'violet'][i]} /><G position={[x, 0, z]} scale={i === 4 ? 0.62 : 0.72}>{items[i]}</G><Link3 a={[x * 0.72, 0.02, z * 0.72]} b={[x * 0.2, 0.6, z * 0.24]} lift={0.2} phase={i / 6} /></G>)}</>
}
export function crm() {
  const steps = [['pale', 0.12], ['sky', 0.5], ['cyan', 0.88], ['green', 1.26]]
  const path = [[-2.6, 0.2, 0.5], [-1.95, 0.25, 0.5], [-0.65, 0.62, 0.5], [0.65, 1.0, 0.5], [1.95, 1.38, 0.5], [2.5, 1.5, 0.5]]
  return <><Plate w={7} d={4} />{steps.map(([c, h], i) => <G key={c} position={[i * 1.3 - 1.95, 0, 0]}><B s={[1.24, h, 2.4]} r={0.05} c={c} />{[1].map((j) => <G key={j} position={[0, h, -0.55]} scale={0.6}><Contact c={['blue', 'violet', 'coral'][(i + j) % 3]} /></G>)}</G>)}
    {[0.08, 0.41, 0.74].map((u) => <Along key={u} pts={path} speed={0.06} phase={u}><G scale={0.68}><Contact /></G></Along>)}<G position={[1.95, 1.26, -0.6]}><Fl y={0.05} position={[0, 0.75, 0]} sway={0.05}><Star k={0.85} /></Fl></G><G position={[-2.95, 0, -0.9]} scale={0.95}><Funnel /></G><G position={[3, 0, 1]}><Coins /></G></>
}
export function erp() {
  const loop = ring(28, 2.75, 1.55).map(([x, z]) => [x, 0.03, z + 0.55])
  return <><Plate w={7.4} d={5} /><G position={[0, 0, -1.35]}><Monitor3 k={1.7} /></G><Tube pts={loop.filter((_, i) => i % 2 === 0)} closed r={0.035} c="cyan" k="glow" flat />
    <G position={[-2.75, 0, 0.35]} scale={0.95}><Factory /></G><G position={[-0.9, 0, 1.85]} scale={0.85}><Pallet /></G><G position={[1.2, 0, 1.8]} rotation={[0, 0.2, 0]} scale={0.85}><Truck /></G><G position={[2.9, 0, 0.3]}><Coins /></G>
    {[0, 0.25, 0.5, 0.75].map((u, i) => <Along key={u} pts={loop.filter((_, j) => j % 2 === 0)} closed speed={0.05} phase={u}><Crate s={0.26} c={['amber', 'coral', 'sky', 'green'][i]} /></Along>)}</>
}
const Tree = ({ p, k = 1 }) => <G position={p} scale={k}><C r={0.05} h={0.35} c="wood" /><S r={0.28} p={[0, 0.58, 0]} c="leaf" /><S r={0.18} p={[0.14, 0.78, 0.05]} c="green" /></G>
const Ambulance = () => <G><Truck /><Cross k={0.26} p={[-0.34, 0.92, 0.44]} d={0.05} /><B s={[0.2, 0.12, 0.5]} r={0.04} p={[0.6, 0.95, 0]} c="coral" k="glow" /></G>
export function healthcare() {
  return <><Plate w={7} d={4.8} rim="coral" /><G position={[0, 0, -0.75]}><Hospital k={1.55} /></G><B s={[6, 0.02, 0.85]} r={0.008} p={[0, 0, 1.45]} c="steel" />{[-2.2, -1.1, 0, 1.1, 2.2].map((x) => <B key={x} s={[0.45, 0.01, 0.06]} r={0.004} p={[x, 0.02, 1.45]} c="paper" />)}
    <Along pts={[[-2.7, 0.02, 1.45], [2.7, 0.02, 1.45]]} speed={0.05} phase={0.72}><G scale={0.62}><Ambulance /></G></Along><Tree p={[-3, 0, 0.35]} /><Tree p={[3, 0, 0.4]} k={1.15} /><Tree p={[-2.5, 0, 0.6]} k={0.7} />
    <G position={[-1.15, 0, 0.75]}><Doctor /></G><Fl position={[2.15, 2.75, 0]} y={0.07}><Heart k={0.75} /></Fl><Link3 a={[0.7, 2.6, -0.3]} b={[1.85, 2.5, 0]} lift={0.45} c="coral" /></>
}
export function medicalCrm() {
  return <><Plate w={6.4} d={4.2} rim="coral" /><G position={[0.1, 0, -0.35]}><Phone kind="patient" k={1.75} rot={[0, 0.12, 0]} c="blue" /></G><G position={[2.05, 0, 0.15]}><Calendar3 k={1.05} /></G><Fl position={[-1.5, 1.95, 0.1]} y={0.06}><Bubble c="cyan" k={0.95} flip /></Fl><Fl position={[1.75, 2.35, -0.5]} y={0.06} phase={2}><Heart k={0.72} /></Fl>
    <G position={[-2, 0, 0.35]} scale={0.95}><People /></G><G position={[0.75, 0, 1.35]} scale={0.45}><Bell /></G></>
}
const Room = ({ p, c, children, rim }) => <G position={p}><B s={[2.3, 0.1, 1.7]} r={0.03} p={[0, -0.1, 0]} c={c} /><B s={[2.3, 1.55, 0.09]} r={0.03} p={[0, 0, -0.85]} c="white" /><B s={[0.09, 1.55, 1.7]} r={0.03} p={[-1.15, 0, 0]} c="mist" /><B s={[2.3, 0.07, 0.11]} r={0.02} p={[0, 1.55, -0.85]} c={rim} />{children}</G>
export function medicalErp() {
  return <><Plate w={5.6} d={4.4} p={[0, -0.1, 0.1]} rim="coral" /><Room p={[-1.2, 0, 0]} c="pale" rim="coral"><G position={[-0.55, 0, -0.25]} scale={0.75}><Pills /></G><G position={[0.5, 0, -0.45]} scale={0.6}><Rack w={1.6} /></G></Room>
    <Room p={[1.2, 0, 0]} c="pale" rim="cyan"><G position={[-0.5, 0, -0.3]} scale={0.75}><Microscope /></G><G position={[0.45, 0, -0.1]} scale={0.75}><Flask /></G></Room>
    <Room p={[-1.2, 1.7, 0]} c="blue" rim="blue"><G position={[0, 0, -0.15]} scale={0.8}><Bed /></G></Room><Room p={[1.2, 1.7, 0]} c="blue" rim="amber"><G position={[-0.45, 0, -0.35]}><Monitor3 k={0.62} /></G><G position={[0.55, 0, 0.1]} scale={0.7}><Coins /></G></Room>
    <Fl position={[0, 3.75, -0.7]} y={0.04} sway={0}><Cross k={0.6} /></Fl><Link3 a={[-1.2, 1.4, 1.05]} b={[1.2, 1.4, 1.05]} lift={0.25} /><G position={[0, 0, 1.55]} scale={0.7}><Doctor /></G></>
}
export function hospital() {
  return <><Plate w={7} d={5} rim="cyan" />{[-2.1, 0.15].map((x) => <G key={x} position={[x, 0, -1.2]} rotation={[0, -Math.PI / 2, 0]}><Bed /></G>)}{[-1, 1.25].map((x) => <B key={x} s={[0.06, 1.6, 2]} r={0.02} p={[x, 0, -1.2]} c="cyan" k="glass" />)}<G position={[2.3, 0, -1.4]}><B s={[0.06, 1.3, 0.06]} r={0.02} c="steel" /><Panel w={1.25} h={1.5} kind="patient" c="navy" position={[0, 1.95, 0]} /></G>
    <G position={[-1.55, 0, 1.35]}><Desk /></G><G position={[0.75, 0, 1.15]} scale={1.1}><Doctor /></G><G position={[2.35, 0, 0.9]} scale={0.95}><People /></G></>
}
export function billing() {
  return <><Plate w={6} d={4} rim="amber" /><G scale={1.65} position={[-0.75, 0, -0.45]}><Pos /></G><G position={[2.05, 0, -0.9]} scale={1.3}><Invoice /></G><G position={[1.75, 0, 0.95]} rotation={[0, -0.3, 0]} scale={0.95}><Card /></G><G position={[-0.55, 0, 1.4]} scale={0.8}><Coins /></G><G position={[-2.2, 0, 1.05]} scale={0.85}><Scanner /></G></>
}
