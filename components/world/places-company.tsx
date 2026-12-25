"use client"

import { useFrame } from "@react-three/fiber"
import { useRef } from "react"
import * as THREE from "three"

import { Many, Part, Person, type Item } from "./kit"
import { useWorld } from "./store"

/** Terra Krya: a fire in the forest, and the brigade that hears about it. */
export function Forest() {
  const flames = useRef<THREE.Group>(null)
  const smoke = useRef<(THREE.Mesh | null)[]>([])
  const truck = useRef<THREE.Group>(null)
  const pin = useRef<THREE.Group>(null)
  const size = useRef(1)
  const way = useRef(0)
  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05)
    const t = clock.elapsedTime
    const { fire, set } = useWorld.getState()
    const want = fire === 4 ? 0 : 1
    size.current += (want - size.current) * dt * 1.6
    if (flames.current) {
      flames.current.scale.setScalar(Math.max(0.001, size.current))
      flames.current.children.forEach((f, i) => f.scale.setY(1.1 + Math.sin(t * 9 + i * 2) * 0.35 + (i === 1 ? 0.8 : 0)))
    }
    smoke.current.forEach((s, i) => {
      if (!s) return
      const u = (t * 0.22 + i / 5) % 1
      s.position.set(-4.4 + u * 1.8, 1.5 + u * 6, -3.4)
      s.scale.setScalar((0.5 + u * 1.8) * Math.max(0.001, size.current) * (1 - u * 0.5))
    })
    way.current = THREE.MathUtils.clamp(way.current + (fire === 3 ? dt / 3.2 : fire === 4 ? 0 : -dt / 2), 0, 1)
    if (fire === 3 && way.current === 1) set({ fire: 4 })
    const e = THREE.MathUtils.smoothstep(way.current, 0, 1)
    truck.current?.position.set(2.4 - e * 4.6, 0, 1.8 - e * 3.4)
    if (pin.current) {
      const on = fire > 2 ? 1 : 0
      pin.current.scale.setScalar(THREE.MathUtils.lerp(pin.current.scale.x, on, 0.14))
      pin.current.position.y = 3.4 + Math.sin(t * 3) * 0.15
    }
  })
  return (
    <>
      <Part shape="tube" at={[1, 0.02, 2]} size={[7, 0.06, 7]} color="#d9c98a" castShadow={false} />
      <group ref={flames} position={[-4.4, 0, -3.4]}>
        <Part shape="cone" at={[-0.8, 0, 0.3]} size={[1, 1.4, 1]} color="#ff8a2b" glow={0.9} />
        <Part shape="cone" size={[1.5, 1.8, 1.5]} color="#ff4d2e" glow={0.9} />
        <Part shape="cone" at={[0.8, 0, 0.2]} size={[1.1, 1.3, 1.1]} color="#ffc629" glow={0.9} />
        <pointLight position={[0, 2, 0]} color="#ff7a2b" intensity={30} distance={14} />
      </group>
      {[0, 1, 2, 3, 4].map((i) => (
        <Part key={i} ref={(m: THREE.Mesh | null) => { smoke.current[i] = m }} shape="ball" color="#6f6a78" castShadow={false} />
      ))}
      <group ref={truck}>
        <Part size={[2, 0.9, 1]} color="#e8332b" />
        <Part at={[-1.2, 0, 0]} size={[0.8, 1.15, 1]} color="#ffffff" />
        <Part at={[0.2, 0.95, 0]} size={[1.7, 0.12, 0.3]} color="#ffffff" />
      </group>
      <Person color="#ffc629" at={[0.2, 0, 3.6]} />
      <Person color="#ffc629" at={[1.4, 0, 4]} />
      <Person color="#ffc629" at={[2.6, 0, 3.7]} />
      <group ref={pin} position={[-4.4, 3.4, -3.4]} scale={0}>
        <Part shape="cone" at={[0, 0.9, 0]} size={[0.7, 1.2, 0.7]} rotation={[Math.PI, 0, 0]} color="#1c1540" />
        <Part shape="ball" at={[0, 0.6, 0]} size={[1.1, 1.1, 1.1]} color="#1c1540" />
      </group>
    </>
  )
}

const villages: [number, number][] = [[-1.5, -3], [2, 3], [-4.5, 4]]
const huts: Item[] = villages.flatMap(([x, z]) => [[0, 0], [1.3, 0.6], [-0.7, 1.2]].map(([a, b]): Item => ({ at: [x + a, 0, z + b], size: [0.9, 0.7, 0.9], color: "#fff3dc" })))
const thatch = huts.map((h): Item => ({ at: [h.at[0], 0.7, h.at[2]], size: [1.4, 0.8, 1.4], color: "#8fd0ff" }))
/** Awana Digital: river communities asking about their own land. The question travels between them. */
export function Villages() {
  const rings = useRef<(THREE.Mesh | null)[]>([])
  const boat = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    rings.current.forEach((r, i) => {
      if (!r) return
      const u = (clock.elapsedTime * 0.35 + i / 3) % 1
      r.scale.setScalar(0.5 + u * 3)
      ;(r.material as THREE.MeshBasicMaterial).opacity = 0.7 * (1 - u)
    })
    boat.current?.position.set(8.4 + Math.sin(clock.elapsedTime * 0.4) * 0.3, 0.1, Math.sin(clock.elapsedTime * 0.16) * 7)
  })
  return (
    <>
      <Many shape="tube" items={huts} />
      <Many shape="cone" items={thatch} />
      {villages.map(([x, z], i) => (
        <mesh key={x} ref={(m) => { rings.current[i] = m }} position={[x, 0.12, z]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.86, 1, 40]} />
          <meshBasicMaterial color="#ffffff" transparent />
        </mesh>
      ))}
      <group ref={boat}>
        <Part size={[0.7, 0.3, 1.8]} color="#ff6b4a" />
        <Person color="#ffffff" at={[0, 0.2, 0]} />
      </group>
    </>
  )
}

const hall: Item[] = [
  { at: [0, 0, 0], size: [8.6, 0.2, 8], color: "#b79cff" },
  { at: [0, 0.2, -3.6], size: [7.6, 3, 0.4], color: "#1a0b3d" },
  { at: [0, 0.2, -3.36], size: [4.6, 0.1, 0.2], color: "#ffffff" },
  ...[0, 1, 2].map((i): Item => ({ at: [0, 0.2, 0.6 + i * 1.2], size: [7, 0.35 + i * 0.45, 1.1], color: "#ffffff" })),
]
const students = [0, 1, 2].flatMap((row) => [-2.6, -1.3, 0, 1.3, 2.6].map((x, i) => ({ x, row, color: ["#ff8fb8", "#ffd23f", "#56dfc4", "#8fd0ff", "#ff6b4a"][(i + row * 2) % 5] })))
/** Tapnote: what the lecturer says becomes written notes on the board. */
export function Lecture() {
  const lines = useRef<(THREE.Mesh | null)[]>([])
  const teacher = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    lines.current.forEach((l, i) => l && l.scale.setX(Math.max(0.001, THREE.MathUtils.clamp((t % 9) * 0.9 - i * 1.1, 0, 1) * [4.4, 3.4, 4, 2.4][i])))
    teacher.current?.position.set(Math.sin(t * 0.7) * 1.6, 0.2, -2)
  })
  return (
    <>
      <Many items={hall} />
      {[0, 1, 2, 3].map((i) => (
        <Part key={i} ref={(m: THREE.Mesh | null) => { lines.current[i] = m }} at={[0, 2.5 - i * 0.5, -3.36]} size={[4, 0.18, 0.08]} color={i ? "#ffffff" : "#b79cff"} glow={0.8} />
      ))}
      <group ref={teacher} scale={1.3}>
        <Person color="#7a4dff" />
      </group>
      {students.map((s) => (
        <Person key={`${s.x}${s.row}`} color={s.color} at={[s.x, 0.55 + s.row * 0.45, 0.6 + s.row * 1.2]} />
      ))}
    </>
  )
}

const plant: Item[] = [
  { at: [0, 0, 0], size: [15, 0.2, 10], color: "#cfe6bd" },
  { at: [-1.4, 0.2, -2], size: [9.4, 2.4, 4.6], color: "#86e35f" },
  { at: [-1.4, 0.2, 0.32], size: [2.2, 1.6, 0.1], color: "#0b2414" },
  { at: [5.4, 0.2, -2], size: [2.6, 1.6, 3.4], color: "#ffffff" },
  { at: [0, 0.2, 2.8], size: [11, 0.5, 0.9], color: "#0b2414" },
]
const saw: Item[] = [0, 1, 2].map((i) => ({ at: [-4.5 + i * 3.13, 2.6, -2], size: [3.13, 1.2, 4.6], color: "#4fae3f" }))
const stacks: Item[] = [{ at: [4.9, 1.8, -2.8], size: [0.8, 4.4, 0.8], color: "#ffffff" }, { at: [6, 1.8, -2.8], size: [0.8, 3.4, 0.8], color: "#ffffff" }]
/** Akdo.ai: the safety rules leave the office as lessons and reach the people on the line. */
export function Factory() {
  const sheets = useRef<(THREE.Mesh | null)[]>([])
  const puffs = useRef<(THREE.Mesh | null)[]>([])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    sheets.current.forEach((s, i) => {
      if (!s) return
      const u = (t * 0.11 + i / 4) % 1
      s.position.set(-5.2 + u * 10.4, 0.72, 2.8)
      ;(s.material as THREE.MeshStandardMaterial).color.set(u < 0.5 ? "#ffffff" : "#ffd23f")
    })
    puffs.current.forEach((p, i) => {
      if (!p) return
      const u = (t * 0.2 + i / 4) % 1
      p.position.set(4.9 + u * 1.4, 6.1 + u * 3, -2.8)
      p.scale.setScalar(0.4 + u * 1.3)
    })
  })
  return (
    <>
      <Many items={plant} />
      <Many shape="gable" items={saw} />
      <Many shape="tube" items={stacks} />
      {[0, 1, 2, 3].map((i) => (
        <Part key={i} ref={(m: THREE.Mesh | null) => { sheets.current[i] = m }} size={[0.7, 0.9, 0.12]} color="#ffffff" />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <Part key={i} ref={(m: THREE.Mesh | null) => { puffs.current[i] = m }} shape="ball" color="#ffffff" castShadow={false} />
      ))}
      {/* The arch where an expert signs each lesson off */}
      <Part at={[0, 0.2, 3.5]} size={[0.24, 2, 0.24]} color="#ffd23f" />
      <Part at={[0, 0.2, 2.1]} size={[0.24, 2, 0.24]} color="#ffd23f" />
      <Part at={[0, 2.2, 2.8]} size={[0.28, 0.28, 1.7]} color="#ffd23f" />
      {[-3.4, -1.4, 1.6, 3.4].map((x) => (
        <Person key={x} color="#ffd23f" at={[x, 0.2, 4.1]} />
      ))}
    </>
  )
}

const floors = [0, 1, 2, 3]
const office: Item[] = [
  { at: [0, 0, 0], size: [10, 0.2, 7], color: "#ffd3e2" },
  ...floors.flatMap((f): Item[] => [
    { at: [0, 0.2 + f * 1.35, -0.6], size: [5.6, 0.2, 4], color: "#ff8fb8" },
    { at: [0, 0.4 + f * 1.35, -2.4], size: [5.6, 1.15, 0.3], color: "#ffffff" },
  ]),
  { at: [0, 5.6, -0.6], size: [5.8, 0.24, 4.2], color: "#ff5c94" },
  { at: [-2.7, 0.2, 1.2], size: [0.2, 5.4, 0.2], color: "#ff5c94" },
  { at: [2.7, 0.2, 1.2], size: [0.2, 5.4, 0.2], color: "#ff5c94" },
]
/** Underdogs: one new client, and the routine runs up the floors by itself. */
export function Office() {
  const screens = useRef<(THREE.Mesh | null)[]>([])
  const lift = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => {
    const u = (clock.elapsedTime * 0.55) % 5.4
    screens.current.forEach((s, i) => {
      if (!s) return
      const on = u > Math.floor(i / 3) + (i % 3) * 0.25
      const m = s.material as THREE.MeshStandardMaterial
      m.color.set(on ? "#56dfc4" : "#5b2038")
      m.emissive.set(on ? "#56dfc4" : "#000000")
    })
    lift.current?.position.set(3.4, 0.2 + Math.min(u, 4) * 1.35, 0)
  })
  return (
    <>
      <Many items={office} />
      {floors.flatMap((f) => [-1.7, 0, 1.7].map((x, i) => (
        <group key={`${f}${x}`} position={[x, 0.4 + f * 1.35, -0.9]}>
          <Part ref={(m: THREE.Mesh | null) => { screens.current[f * 3 + i] = m }} at={[0, 0.3, 0]} size={[0.9, 0.55, 0.1]} color="#5b2038" glow={0.7} />
          <Part size={[1.1, 0.28, 0.6]} color="#ffffff" />
        </group>
      )))}
      <Part ref={lift} size={[0.8, 0.8, 0.8]} color="#ffd23f" />
    </>
  )
}

const hill: Item[] = [
  { at: [0, 0, 0], size: [8, 1, 8], color: "#8fcf74" },
  { at: [0, 0.9, 0], size: [5.4, 0.9, 5.4], color: "#a2da86" },
]
const mast: Item[] = Array.from({ length: 6 }, (_, i) => ({ at: [0, 1.8 + i * 1.1, 0], size: [0.9 - i * 0.12, 1.1, 0.9 - i * 0.12], color: i % 2 ? "#ffffff" : "#e8332b" }))
/** Huawei: the 5G mast, sending. */
export function Mast() {
  const waves = useRef<(THREE.Mesh | null)[]>([])
  useFrame(({ clock }) => {
    waves.current.forEach((w, i) => {
      if (!w) return
      const u = (clock.elapsedTime * 0.4 + i / 3) % 1
      w.scale.setScalar(0.4 + u * 4)
      ;(w.material as THREE.MeshBasicMaterial).opacity = 0.75 * (1 - u)
    })
  })
  return (
    <>
      <Many shape="tube" items={hill} />
      <Many items={mast} />
      {[0, 1, 2].map((i) => (
        <Part key={i} at={[Math.cos(i * 2.1) * 0.5, 7.2, Math.sin(i * 2.1) * 0.5]} size={[0.3, 1.1, 0.2]} turn={-i * 2.1} color="#ffffff" />
      ))}
      {[0, 1, 2].map((i) => (
        <mesh key={i} ref={(m) => { waves.current[i] = m }} position={[0, 7.8, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.93, 1, 48]} />
          <meshBasicMaterial color="#ffffff" transparent side={THREE.DoubleSide} />
        </mesh>
      ))}
    </>
  )
}
