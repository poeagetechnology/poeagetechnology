import { B, C, FloatingObject as Fl, Link3, Panel, Plate, S, T, Tube } from '../kit'
import { Bars, Board, Book, Books, Bridge, Briefcase, Bulb, Calculator3, Cap, Certificate, Chip, Circuit, Coins, Dna, Flask, Gear, Gears, HeadsetProp, Heart, Key, KitBot, Laptop, Lock, Microscope, Monitor3, Person, Pie, Play3, Server, Shield, Steth, Tablet3, Trend, Cloud } from '../props'

const G = (o) => <group {...o} />

export function hub() {
  return <><Plate w={6.4} d={4.4} rim="amber" /><G position={[-0.2, 0, -0.35]} scale={1.75}><Books /></G><G position={[-0.2, 1.12, -0.35]}><Fl y={0.05} sway={0.02}><Cap k={1.6} /></Fl></G><G position={[2.1, 0, 0.35]}><Tablet3 kind="course" k={1.1} rot={[-0.12, -0.25, 0]} /></G><G position={[-2.35, 0, 0.35]} rotation={[0, 0.3, 0]}><Certificate /></G>
    {[[-0.9, 'blue'], [0, 'cyan'], [0.9, 'amber']].map(([x, c]) => <Person key={c} k={0.62} c={c} p={[x, 0, 1.45]} skin="skin" />)}<Fl position={[2.15, 1.95, -0.7]} y={0.06}><G scale={0.75}><Play3 /></G></Fl></>
}
export function engineering() {
  return <><Plate w={6.8} d={4.6} rim="coral" /><G position={[0, 0, -1.1]} scale={1.75}><Bridge /></G><G position={[-2, 0.25, 0.7]} scale={1.05}><Gears /></G><G position={[0.35, 0, 0.95]} scale={0.95}><Circuit /></G><G position={[2.25, 0, 0.75]} rotation={[0, -0.4, 0]}><KitBot /></G></>
}
export function computing() {
  return <><Plate w={6.6} d={4.4} /><G position={[-0.15, 0, -0.55]}><Monitor3 kind="code" k={1.7} /></G><B s={[2.3, 0.09, 0.75]} r={0.04} p={[-0.15, 0, 0.95]} c="white" />{[0, 1, 2].flatMap((r) => Array.from({ length: 10 }, (_, i) => <B key={`${r}${i}`} s={[0.17, 0.05, 0.17]} r={0.02} p={[-0.15 + (i - 4.5) * 0.215, 0.08, 0.74 + r * 0.21]} c={r === 0 && i === 0 ? 'amber' : r === 2 && i === 9 ? 'cyan' : 'pale'} />))}
    <G position={[2.45, 0, -0.85]}><Server n={5} /></G><G position={[-2.5, 0, 0.85]} scale={0.85}><Chip /></G><Fl position={[-2.45, 0.95, -0.5]} y={0.06}><G scale={0.85}><Shield /></G></Fl><Fl position={[2.35, 2.35, -0.6]} y={0.06} phase={2}><Cloud k={0.75} c="sky" /></Fl><G position={[2.25, 0, 0.95]} scale={0.8}><Lock c="amber" /></G></>
}
export function commerce() {
  return <><Plate w={6.4} d={4.2} rim="green" /><G position={[-0.95, 0, 0.3]}><Briefcase c="wood" /></G><G position={[-0.95, 1.28, 0.05]}><Fl y={0.06}><G scale={1.15}><Bulb /></G></Fl></G><G position={[1.35, 0, -1]}><Bars v={[0.9, 1.35, 1.1, 1.9, 2.5]} w={0.38} c={['sky', 'blue', 'sky', 'blue', 'green']} /></G><G position={[1.3, 0, 0.95]}><Coins /></G><G position={[2.55, 0, 0.55]} rotation={[0, -0.25, 0]} scale={0.85}><Calculator3 /></G><G position={[-2.55, 0.35, -0.75]} scale={1.15}><Pie /></G></>
}
export function medical() {
  return <><Plate w={6.2} d={4.2} rim="coral" /><G position={[-0.4, 0, 0.1]} scale={1.65}><Microscope /></G><G position={[1.75, 0, -0.8]} scale={1.35}><Dna /></G><Fl position={[-2.15, 1.15, -0.5]} y={0.04}><Heart k={0.95} /></Fl><C r={0.05} h={0.6} p={[-2.15, 0.1, -0.5]} c="steel" k="metal" /><C r={0.42} h={0.12} p={[-2.15, 0, -0.5]} c="navy" /><G position={[-1.95, 0, 1.1]}><Book c="coral" /><Book c="blue" p={[0, 0.22, 0]} rot={[0, 0.2, 0]} w={1.15} /></G><G position={[1.75, 0, 1]} scale={0.8}><Flask /></G></>
}
