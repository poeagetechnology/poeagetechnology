import { Along, B, C, FloatingObject as Fl, Link3, Panel, Plate, Rod, S, Screen, T, Tube } from '../kit'
import { Bag, Bars, Browser, Bubble, Cap, Cloud, Cursor3, Database, Funnel, Gear, Heart, Laptop, Layers, Magnifier, Megaphone, Network, Person, Phone, Pin, Play3, Server, Shield, Shop, Star, Target, Hospital, Factory } from '../props'

const G = (o) => <group {...o} />

export function saas() {
  const tenants = [[-2.4, 1.25, <Shop key="s" />, 'amber'], [-0.8, 1.6, <Hospital key="h" k={0.62} />, 'coral'], [0.95, 1.6, <Factory key="f" />, 'sky'], [2.55, 1.25, <Cap key="c" />, 'green']]
  return <><Plate w={7.4} d={5} /><G position={[0, 2.7, -0.8]}><Fl y={0.05} sway={0}><Cloud k={1.9} /><Cloud k={0.85} p={[-1.9, -0.15, 0.4]} c="pale" /></Fl></G>{[-1.15, 0, 1.15].map((x, i) => <G key={x} position={[x, 0, -1.3]}><Server n={5 - (i % 2)} /></G>)}
    {tenants.map(([x, z, el, c], i) => <G key={c}><Plate w={1.55} d={1.4} h={0.14} p={[x, 0.14, z]} c="blue" rim={c} /><G position={[x, 0.15, z]} scale={0.6}>{el}</G><Link3 a={[x, 1.2, z]} b={[x * 0.35, 2.75, -0.5]} lift={0.1} phase={i / 4} c={c} /></G>)}</>
}
export function website() {
  return <><Plate w={5.8} d={4} /><G position={[-0.2, 0, 0.15]}><Laptop k={1.55} /></G><Fl position={[-2.2, 1.6, 0.35]} y={0.06}><G rotation={[0, 0.3, 0]}><B s={[1.25, 0.95, 0.08]} r={0.04} c="paper" /><B s={[1.05, 0.48, 0.03]} r={0.012} p={[0, 0.37, 0.05]} c="cyan" /><C r={[0, 0.2]} h={0.26} p={[-0.2, 0.4, 0.08]} seg={3} c="blue" /><S r={0.07} p={[0.3, 0.7, 0.08]} c="amber" /><B s={[0.7, 0.07, 0.03]} r={0.012} p={[-0.17, 0.2, 0.05]} c="steel" /><B s={[0.45, 0.07, 0.03]} r={0.012} p={[-0.3, 0.09, 0.05]} c="pale" /></G></Fl>
    <Fl position={[1.95, 2.25, 0.2]} y={0.06} phase={2}><B s={[1.15, 0.42, 0.14]} r={0.066} c="amber" /><B s={[0.55, 0.09, 0.03]} r={0.012} p={[-0.05, 0.165, 0.07]} c="paper" /></Fl><Fl position={[2.05, 2.3, 0.45]} y={0.06} phase={2}><Cursor3 k={0.6} c="blue" /></Fl><G position={[2, 0, 0.75]}><Phone kind="shop" k={1.05} rot={[0, -0.2, 0]} /></G>
    <Fl position={[-2.35, 0.55, 1.15]} y={0.04} phase={1}>{['blue', 'cyan', 'amber', 'coral'].map((c, i) => <B key={c} s={[0.26, 0.26, 0.08]} r={0.036} p={[i * 0.32 - 0.48, 0, 0]} c={c} />)}</Fl></>
}
export function webapp() {
  return <><Plate w={7} d={4.6} /><G position={[-1.5, 0.35, -1.35]}><Browser kind="pipeline" k={1.45} /></G><G position={[0.25, 0.18, -0.35]}><Browser kind="dashboard" k={1.45} /></G><G position={[2, 0, 0.65]}><Browser kind="calendar" k={1.25} /></G>
    {[[-2.75, 0.4, 'blue'], [-1.75, 1.05, 'cyan'], [-0.6, 1.55, 'amber']].map(([x, z, c], i) => <G key={c}><Person k={0.95} c={c} p={[x, 0, z]} skin="skin" /><Link3 a={[x, 1.35, z]} b={[x + 1, 1.3, z - 1.1]} lift={0.35} phase={i / 3} c={c === 'blue' ? 'cyan' : c} /></G>)}<G position={[2.6, 0, -1.2]}><Database k={0.85} /></G></>
}
const Tile = ({ c, children }) => <><B s={[0.72, 0.72, 0.16]} r={0.075} mid c={c} />{children}</>
export function mobile() {
  return <><Plate w={5.6} d={3.8} /><G position={[-0.7, 0, 0.1]}><Phone kind="app" k={2} rot={[0, 0.28, 0]} /></G><G position={[1.15, 0, -0.55]}><Phone kind="map" k={1.75} rot={[0, -0.22, 0]} c="white" /></G><G position={[1.2, 1.55, -0.3]}><Pin k={0.62} /></G>
    {[[-2.35, 2.5, 0.2, 'green', <Bubble key="b" c="paper" k={0.42} dots={false} p={[0, -0.27, 0.12]} />], [-2.5, 1.45, 0.65, 'coral', <G key="h" position={[0, 0, 0.14]}><Heart k={0.34} c="paper" /></G>], [2.55, 2.55, 0.1, 'amber', <G key="s" position={[0, 0, 0.12]}><Star k={0.36} c="paper" /></G>], [2.6, 1.35, 0.5, 'violet', <G key="c" position={[0, -0.12, 0.2]} scale={0.32}><Cap /></G>]].map(([x, y, z, c, el], i) => <Fl key={c} position={[x, y, z]} y={0.08} phase={i * 1.4}><Tile c={c}>{el}</Tile></Fl>)}<G position={[-2.1, 0, 1]} scale={0.6}><Bag /></G></>
}
export function marketing() {
  return <><Plate w={6.6} d={4.4} rim="orange" /><G position={[-1.35, 0.55, 0]}><Megaphone k={1.75} /></G><G position={[1.75, 0, -0.95]}><Bars v={[0.7, 1.1, 1.5, 2.1, 2.75]} w={0.36} /></G><Fl position={[1.55, 1.9, 0.75]} y={0.07}><Bubble c="blue" k={0.85} dots={false} /><Heart k={0.3} p={[0, 0.52, 0.18]} /></Fl><G position={[2.3, 0, 1.05]} scale={0.8}><Target /></G><G position={[-0.45, 0, 1.4]} scale={0.7}><Funnel /></G><G position={[-2.6, 0, -1.1]} scale={1.1}><Network /></G></>
}
export function seo() {
  const podium = [[-0.62, 0.55, 'pale'], [0, 0.95, 'amber'], [0.62, 0.32, 'pale']]
  return <><Plate w={6.2} d={4.2} rim="green" /><G position={[-0.6, 0.12, -0.6]} rotation={[0, 0.12, 0]}><B s={[3, 2.75, 0.14]} r={0.06} c="blue" /><Screen w={2.8} h={2.55} kind="search" p={[0, 1.375, 0.073]} /></G><Fl position={[0.65, 1.75, 0.55]} y={0.08} sway={0.05}><Magnifier k={1.3} /></Fl>
    <G position={[2.05, 0, 0.5]}>{podium.map(([x, h, c]) => <B key={x} s={[0.6, h, 0.6]} r={0.04} p={[x, 0, 0]} c={c} />)}<G position={[0, 0.98, 0]}><Pin k={0.62} c="coral" /></G></G><G position={[-2.4, 0, 1.05]} scale={0.8}><Gear r={0.5} c="cyan" k="" spin={0.4} /></G><G position={[-2.05, 0, 1.25]}><Bars v={[0.3, 0.5, 0.75, 1]} w={0.2} c={['pale', 'sky', 'sky', 'green']} /></G></>
}
