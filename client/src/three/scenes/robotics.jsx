import { Along, B, C, FloatingObject as Fl, Link3, Move, Pill, Plate, Rod, S, Spin, T, Tube, Panel, Screen } from '../kit'
import { Agv, Amr, Arm, Bed, Board, Browser, Camera3, CartBot, Cnc, Cobot, Conveyor, Crate, Crop, Doc, Factory, Gateway, Gear, Gears, Gripper, KitBot, Lidar, Monitor3, Pallet, Person, Plc, Press, Printer3, Rack, Rover, Sensor, ServiceBot, Brain, Eye, Chip } from '../props'

const G = (o) => <group {...o} />
const P2 = Math.PI / 2
const Part = <B s={[0.24, 0.22, 0.24]} r={0.03} c="amber" p={[0, -0.24, 0]} />
const Cone = ({ p }) => <G position={p}><B s={[0.4, 0.05, 0.4]} r={0.02} c="orange" /><C r={[0.04, 0.15]} h={0.5} p={[0, 0.05, 0]} c="orange" /><C r={[0.085, 0.115]} h={0.12} p={[0, 0.24, 0]} c="paper" /></G>
const Fence = ({ p, rot, n = 3 }) => <G position={p} rotation={rot}>{Array.from({ length: n }, (_, i) => <G key={i} position={[i * 0.9, 0, 0]}><B s={[0.84, 0.95, 0.04]} r={0.015} c="cyan" k="glass" /><B s={[0.06, 1.05, 0.08]} r={0.02} p={[-0.45, 0, 0]} c="amber" /></G>)}<B s={[0.06, 1.05, 0.08]} r={0.02} p={[n * 0.9 - 0.45, 0, 0]} c="amber" /></G>
const Route = ({ pts, c = 'cyan', closed }) => <Tube pts={pts} r={0.03} c={c} k="glow" closed={closed} flat />

export function hub() {
  const loop = Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2; return [Math.cos(a) * 3, 0, 1.45 + Math.sin(a) * 0.72] })
  return <><Plate w={7.6} d={5.4} /><G position={[0.3, 0, -1.55]}><Conveyor w={5.6} gap={6} /></G>
    <G position={[-0.5, 0, -0.35]}><Arm k={1.45} turn={0.75} swing={0.3} hold={Part} /></G>
    <G position={[2.75, 0, -0.1]}><ServiceBot /></G><G position={[-2.8, 0, -0.2]}><Cobot k={0.9} turn={-0.3} swing={0.2} phase={2} /></G>
    <Route pts={loop.map(([x, , z]) => [x, 0.02, z])} closed /><Along pts={loop} closed face speed={0.035} phase={0.18}><G scale={0.72}><Amr /></G></Along><Along pts={loop} closed face speed={0.035} phase={0.68}><G scale={0.72}><Amr c="mist" /></G></Along></>
}
export function industrial() {
  return <><Plate w={7} d={5} rim="amber" /><G position={[0, 0, 0.35]}><Conveyor w={6} gap={5} item={(i) => <G position={[0, 0.02, 0]}><Gear r={0.27} d={0.16} flat c={i % 2 ? 'steel' : 'sky'} /></G>} /></G>
    <G position={[-1.55, 0, -0.95]}><Arm k={1.25} c="amber" joint="navy" turn={-0.75} swing={0.25} tool="weld" /></G><G position={[1.1, 0, -0.95]}><Arm k={1.25} c="amber" joint="navy" turn={-1.05} swing={0.3} phase={2} hold={<G position={[0, -0.16, 0]}><Gear r={0.2} d={0.12} flat /></G>} /></G>
    <G position={[2.75, 0, -1.3]}><Cnc /></G><G position={[-3, 0, 1.85]}><Fence n={3} /></G><G position={[2.4, 0, 1.65]}><Pallet n={1} /></G></>
}
export function cobot() {
  return <><Plate w={5.2} d={3.4} /><B s={[3.8, 0.12, 1.7]} r={0.05} p={[0, 0.88, 0]} c="wood" />{[-1.7, 1.7].flatMap((x) => [-0.65, 0.65].map((z) => <B key={`${x}${z}`} s={[0.12, 0.88, 0.12]} r={0.03} p={[x, 0, z]} c="navy" />))}
    <G position={[-1, 1, -0.2]}><Cobot k={1.1} turn={-0.35} swing={0.3} a={1.2} b={-1.95} hold={<Pill r={0.06} h={0.22} p={[0, -0.15, 0]} c="amber" />} /></G>
    <G position={[1.35, 0, -1.25]}><Person k={1.6} c="blue" skin="skin" /></G><B s={[0.9, 0.1, 0.62]} r={0.03} p={[0.6, 1, 0.3]} c="navy" /><G position={[0.42, 1.1, 0.3]}><Gear r={0.2} d={0.1} flat c="steel" /></G><G position={[0.8, 1.1, 0.3]}><Gear r={0.15} d={0.1} flat c="cyan" k="" /></G>
    <T R={1.5} r={0.018} arc={2.6} rot={[P2, 0, 0.5]} p={[-1, 1.03, -0.2]} c="green" k="glow" />{[0, 1, 2].map((i) => <C key={i} r={0.09} h={0.12} p={[1.5, 1 + i * 0.0, 0.05 + i * 0.25]} c={['amber', 'sky', 'coral'][i]} />)}</>
}
export function mobile() {
  const a = [[-3.1, 0, 0.4], [-1.1, 0, 0.4], [-0.3, 0, 1.55], [0.9, 0, 1.55], [1.7, 0, 0.4], [3.1, 0, 0.4]]
  return <><Plate w={8} d={5.4} /><G position={[-2.1, 0, -1.7]}><Rack w={2} /></G><G position={[0.35, 0, -1.7]}><Rack w={2} /></G><Route pts={a.map(([x, , z]) => [x, 0.02, z])} />
    <Along pts={a} face speed={0.05} phase={0.24}><G scale={0.95}><Amr /></G></Along><Cone p={[0.35, 0, 0.45]} /><G position={[2.7, 0, -1.35]} rotation={[0, -2.2, 0]}><Agv /></G><B s={[1, 0.03, 0.08]} r={0.01} p={[2.3, 0, 2.1]} c="amber" k="glow" />
    <G position={[-3, 0, 1.9]}><Sensor /></G></>
}
export function rpa() {
  const p = [[-3, 0.9, 0.6], [-1.6, 1.3, 0.5], [0, 1.15, 0.6], [1.6, 1.3, 0.5], [2.9, 1.0, 0.4]]
  return <><Plate w={6.8} d={4} /><G position={[0, 0, -0.55]} scale={1.25}><ServiceBot /></G><G position={[-1.65, 0.45, -0.75]} scale={0.9}><Gears /></G>
    <G position={[2.15, 0, -0.75]}><Monitor3 kind="dashboard" k={1.05} rot={[0, -0.25, 0]} /></G><G position={[-2.75, 0, -0.5]}><B s={[1.1, 0.2, 0.9]} r={0.05} c="navy" />{[0, 1, 2].map((i) => <G key={i} position={[0, 0.24 + i * 0.09, 0]} rotation={[-P2, 0, i * 0.1]}><Doc k={0.6} p={[0, -0.42, 0]} /></G>)}</G>
    <Route pts={p} />{[0.05, 0.3, 0.55, 0.8].map((u, i) => <Along key={u} pts={p} speed={0.07} phase={u}><Doc k={0.5} p={[0, -0.35, 0]} accent={i % 2 ? 'coral' : 'blue'} /></Along>)}</>
}
const Frame = ({ c, p }) => <G position={p}>{[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => <G key={`${x}${y}`} position={[x * 0.32, y * 0.28, 0]}><B s={[0.16, 0.03, 0.03]} r={0.01} p={[-x * 0.065, 0, 0]} mid c={c} k="glow" /><B s={[0.03, 0.16, 0.03]} r={0.01} p={[0, -y * 0.065, 0]} mid c={c} k="glow" /></G>)}</G>
export function vision() {
  return <><Plate w={6.6} d={4.4} /><G position={[0, 0, 0.35]}><Conveyor w={5.6} gap={5} item={(i) => <><G position={[0, 0.02, 0]}><Gear r={0.27} d={0.2} flat c={i === 2 ? 'coral' : 'steel'} k={i === 2 ? '' : 'metal'} /></G><Frame c={i === 2 ? 'coral' : 'green'} p={[0, 0.24, 0.32]} /></>} /></G>
    {[-0.95, 0.95].map((x) => <B key={x} s={[0.14, 2.6, 0.14]} r={0.04} p={[x, 0, -0.55]} c="blue" />)}<B s={[2.1, 0.16, 0.16]} r={0.05} p={[0, 2.5, -0.55]} c="blue" /><B s={[0.14, 0.14, 1]} r={0.04} p={[0, 2.5, -0.1]} c="blue" />
    <G position={[0, 2.5, -0.25]} rotation={[P2, 0, 0]} scale={0.8}><Camera3 /></G><C r={[0.12, 0.72]} h={1.05} p={[0, 0.8, 0.3]} c="cyan" k="glass" open /><G position={[2.25, 0, -1.2]}><Monitor3 kind="vision" k={1.05} rot={[0, -0.3, 0]} /></G><G position={[-2.35, 0, -1.05]}><G scale={0.95}><Chip /></G><Fl position={[0, 0.55, 0]} y={0.05}><G scale={0.62}><Eye /></G></Fl></G><Link3 a={[-2.2, 1.9, -1]} b={[-0.4, 2.6, -0.3]} lift={0.1} /></>
}
export function custom() {
  const at = [0.28, 0.72, 1.12, 1.62, 2.2]
  return <><Plate w={6.2} d={4.6} c="blue" />{[-2, -1, 0, 1, 2].map((x) => <B key={x} s={[0.015, 0.012, 4.1]} r={0.004} p={[x * 1.05, 0, 0]} c="sky" />)}{[-1.5, -0.5, 0.5, 1.5].map((z) => <B key={z} s={[5.7, 0.012, 0.015]} r={0.004} p={[0, 0, z]} c="sky" />)}
    <C r={0.012} h={3.6} c="cyan" k="glow" />{[<C key="a" r={0.8} h={0.2} c="navy" />, <G key="b"><Gear r={0.7} d={0.16} flat c="amber" k="" /></G>, <G key="c"><C r={0.5} h={0.28} c="white" /><T R={0.5} r={0.03} rot={[P2, 0, 0]} p={[0, 0.14, 0]} c="cyan" k="glow" /></G>, <G key="d"><Gear r={0.42} n={9} d={0.18} flat c="steel" /></G>, <G key="e" scale={0.8}><G rotation={[Math.PI, 0, 0]} position={[0, 1.7, 0]}><Gripper /></G></G>].map((el, i) => <Fl key={i} y={0.05} sway={0} phase={i * 0.7} position={[0, at[i], 0]}><Spin speed={i % 2 ? 0.35 : -0.2}>{el}</Spin></Fl>)}
    <G position={[-2.05, 0, -0.9]}><Printer3 /></G><G position={[2.05, 0, 1]} rotation={[0, -0.6, 0]}><KitBot /></G><G position={[2.1, 0, -1.2]} scale={0.9}><Press /></G><G position={[-1.9, 0.02, 1.35]} rotation={[0, 0.5, 0]}><B s={[1.3, 0.04, 0.9]} r={0.015} c="paper" /><T R={0.24} r={0.015} rot={[P2, 0, 0]} p={[-0.2, 0.05, 0]} c="blue" /><B s={[0.4, 0.02, 0.03]} r={0.005} p={[0.35, 0.04, 0.1]} c="blue" /></G></>
}

// ---- twenty areas, shown in the robotics explorer -----------------------------------------------------------------
export const areaIndustrial = () => <><Plate w={4.6} d={3.2} rim="amber" /><G position={[-0.7, 0, -0.2]}><Arm k={1.2} c="amber" joint="navy" turn={-0.35} hold={Part} /></G><G position={[1.5, 0, -0.55]}><Cnc /></G><G position={[-1.7, 0, 0.9]}><Crate s={0.5} c="sky" /></G></>
export const areaArms = () => <><Plate w={3.4} d={2.8} /><G position={[-0.6, 0, 0]}><Arm k={1.3} a={1.25} b={-1.5} turn={-0.45} hold={<G position={[0, -0.24, 0]}><Gear r={0.26} d={0.14} c="amber" k="" /></G>} /></G></>
export const areaLine = () => <><Plate w={6.4} d={3.4} /><G position={[0, 0, 0.4]}><Conveyor w={5.6} gap={6} /></G>{[-1.6, 0.2, 2].map((x, i) => <G key={x} position={[x, 0, -0.8]}><Arm turn={-0.9} c={i === 1 ? 'amber' : 'white'} phase={i} hold={i === 1 ? undefined : Part} /></G>)}</>
export const areaSmart = () => <><Plate w={4.6} d={3.2} /><G position={[-0.6, 0, -0.3]} scale={1.2}><Factory /></G><Fl position={[1.3, 0.75, 0.6]} y={0.05}><Panel w={1.3} h={0.85} kind="dashboard" c="navy" rotation={[0, -0.25, 0]} /></Fl><Link3 a={[0.3, 1.2, 0.3]} b={[1.1, 0.8, 0.55]} /></>
export const areaIot = () => <><Plate w={4.4} d={3.4} /><Fl position={[0, 1.6, -0.3]} y={0.05} sway={0}><Gateway /></Fl>{[[-1.4, -0.4, 'cyan'], [1.4, -0.4, 'amber'], [0, 1, 'green']].map(([x, z, c], i) => <G key={c}><G position={[x, 0, z]} scale={0.85}><Sensor c={c} /></G><Link3 a={[x, 0.9, z]} b={[0, 1.6, -0.3]} phase={i / 3} lift={0.1} /></G>)}</>
export const areaInspection = () => <><Plate w={4.2} d={3} /><G position={[0, 0, 0.3]}><Conveyor w={3.6} gap={3} item={(i) => <G position={[0, 0.02, 0]}><Gear r={0.26} d={0.18} flat c={i === 1 ? 'coral' : 'steel'} k={i === 1 ? '' : 'metal'} /></G>} /></G><G position={[-0.95, 0, -0.75]}><Cobot k={1.1} turn={-0.85} a={1.35} b={-1.75} tool="" /></G><G position={[0.1, 1.35, 0.3]} rotation={[P2, 0, 0]} scale={0.5}><Camera3 /></G><C r={[0.06, 0.42]} h={0.52} p={[0.1, 0.72, 0.4]} c="cyan" k="glass" open /></>
export const areaCobot = () => <><Plate w={3.8} d={2.8} /><G position={[-0.75, 0, 0.15]}><Cobot k={1.2} turn={-0.2} a={1.2} b={-1.7} /></G><G position={[1.1, 0, -0.45]}><Person k={1.45} skin="skin" /></G></>
export const areaService = () => <><Plate w={3.4} d={2.6} /><G position={[-0.3, 0, 0]} scale={1.1}><ServiceBot /></G><G position={[0.85, 0, 0.5]}><C r={0.4} h={0.05} p={[0, 0.85, 0]} c="white" /><C r={0.04} h={0.85} c="steel" /><C r={0.24} h={0.05} c="navy" /><C r={[0.1, 0.07]} h={0.18} p={[0, 0.9, 0]} c="cyan" /></G></>
export const areaMedical = () => <><Plate w={4.4} d={3} rim="coral" /><G position={[0.4, 0, -0.55]}><Bed /></G><G position={[-1.1, 0, 0.75]} scale={0.95}><CartBot /></G></>
export const areaAmr = () => { const p = [[-1.9, 0.02, 0.2], [-0.7, 0.02, 0.2], [0, 0.02, 1.05], [0.9, 0.02, 1.05], [1.9, 0.02, 0.2]]; return <><Plate w={4.6} d={3.2} /><Route pts={p} /><G position={[-1.15, 0, 0.2]}><Amr /></G><Cone p={[0.35, 0, 0.1]} /><G position={[0.9, 0, -0.9]}><Pallet n={1} /></G></> }
export const areaAgv = () => <><Plate w={4.6} d={2.8} rim="amber" /><B s={[4, 0.02, 0.09]} r={0.005} p={[0, 0, 0]} c="amber" k="glow" /><G position={[-0.3, 0, 0]} scale={1.2}><Agv /></G></>
export const areaWarehouse = () => <><Plate w={5} d={3.8} />{[-1.05, 1.05].map((x) => <G key={x} position={[x, 0, -1]}><Rack /></G>)}<G position={[-0.7, 0, 0.75]}><Amr /></G><G position={[1.45, 0, 0.85]}><Pallet n={1} /></G></>
export const areaAiRobot = () => <><Plate w={4} d={3} rim="violet" /><G position={[-0.7, 0, 0.1]}><Arm k={1.15} turn={-0.4} hold={Part} /></G><G position={[1, 0.95, -0.5]} scale={0.75}><Fl y={0.05}><Brain /></Fl></G><Link3 a={[1, 1.35, -0.4]} b={[-0.4, 2, 0]} lift={0.4} c="violet" /></>
export const areaVision = () => <><Plate w={4.4} d={2.8} /><G position={[-1.3, 0, -0.1]} rotation={[0, P2, 0]}><C r={0.06} h={0.4} c="navy" /><G position={[0, 0.2, 0]}><Camera3 beam /></G></G>{[[0.9, 0.55, 'sky'], [1.35, -0.35, 'amber'], [0.65, -0.3, 'coral']].map(([x, z, c]) => <G key={c} position={[x, 0, z]}><Crate s={0.42} c={c} /></G>)}</>
export const areaRpa = () => <><Plate w={4} d={2.6} /><G position={[0.95, 0, -0.3]}><Browser kind="dashboard" k={1.05} rot={[0, -0.2, 0]} /></G><G position={[-0.55, 0.12, 0]} scale={0.8}><Gears /></G><Doc p={[-1.45, 0, 0.35]} k={0.75} rot={[0, 0.25, 0]} /></>
export const areaAgri = () => <><Plate w={4.6} d={3.4} c="soil" rim="leaf" />{[-1.25, 1.25].flatMap((z) => [-1.8, -1.2, -0.6, 0, 0.6, 1.2, 1.8].map((x) => <Crop key={`${x}${z}`} p={[x, 0, z]} h={0.45 + ((x * 10 + 20) % 3) * 0.07} />))}<Rover /></>
export const areaEdu = () => <><Plate w={3.4} d={2.6} rim="amber" /><G position={[-0.1, 0, 0.1]} scale={1.3}><KitBot /></G><G position={[1.05, 0, -0.65]}><Gear r={0.35} d={0.12} flat c="cyan" k="" /></G><B s={[0.4, 0.4, 0.4]} r={0.05} p={[-1.15, 0, -0.65]} c="blue" /></>
export const areaTraining = () => <><Plate w={4.6} d={3} rim="amber" /><Board kind="code" p={[0.3, 0, -0.8]} k={1.1} /><G position={[-1.35, 0, -0.2]}><Person k={1.25} c="cyan" skin="skin" /></G><G position={[0.75, 0, 0.6]}><KitBot /></G></>
export const areaResearch = () => <><Plate w={4} d={2.8} /><G position={[-0.7, 0, -0.1]} scale={1.15}><Printer3 /></G><G position={[0.95, 0, 0.15]} scale={0.95}><Lidar /></G></>
export const areaCustom = () => <><Plate w={4} d={2.8} c="blue" /><G position={[-0.55, 0, -0.1]} scale={1.15}><Press /></G><G position={[1.15, 0, 0]} scale={0.95}><Plc /></G></>
