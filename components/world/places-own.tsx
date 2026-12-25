"use client"

import { useFrame } from "@react-three/fiber"
import { useMemo, useRef } from "react"
import * as THREE from "three"

import { planWalk, stops } from "@/lib/walk"

import { Many, Part, Person, type Item, type Vec } from "./kit"
import { useWorld } from "./store"

const shop: Item[] = [
  { at: [0, 0, 0], size: [15, 0.3, 8.4], color: "#56dfc4" },
  { at: [0, 0.3, -4], size: [15, 2.5, 0.3], color: "#0d3b33" },
  { at: [-7.4, 0.3, -1.6], size: [0.3, 2.5, 5], color: "#0d3b33" },
  // Benches
  ...[-5, -1.8, 1.4].flatMap((x): Item[] => [
    { at: [x, 0.3, -2.1], size: [2, 0.75, 1], color: "#ffffff" },
    { at: [x, 1.05, -2.35], size: [1, 0.7, 0.1], color: "#1c1540" },
  ]),
  // Belt, and the reviewer's gate over it
  { at: [-0.4, 0.3, 1.5], size: [13, 0.4, 1.1], color: "#1f4d45" },
  { at: [3.4, 0.3, 0.7], size: [0.3, 2.2, 0.3], color: "#ffd23f" },
  { at: [3.4, 0.3, 2.3], size: [0.3, 2.2, 0.3], color: "#ffd23f" },
  { at: [3.4, 2.5, 1.5], size: [0.34, 0.36, 1.9], color: "#ffd23f" },
]
const agentColors = ["#b79cff", "#ff8fb8", "#8fd0ff"]
type Pack = { x: number; bug: boolean; back: boolean; wait: number }

/** agent-mesh: agents build, a reviewer from another company checks. Without the review, bugs ship. */
export function Workshop() {
  const agents = useRef<(THREE.Group | null)[]>([])
  const reviewer = useRef<THREE.Group>(null)
  const lamp = useRef<THREE.MeshStandardMaterial>(null)
  const boxes = useRef<(THREE.Mesh | null)[]>([])
  const packs = useRef<Pack[]>([0, 1, 2, 3, 4].map((i) => ({ x: -6.4 + i * 2.5, bug: i % 3 === 1, back: false, wait: 0 })))
  const made = useRef(5)
  const good = useMemo(() => new THREE.Color("#ffffff"), [])
  const bad = useMemo(() => new THREE.Color("#ff4d3d"), [])
  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05)
    const t = clock.elapsedTime
    const { review, caught, escaped, set } = useWorld.getState()
    agents.current.forEach((a, i) => a && (a.position.y = 0.3 + Math.abs(Math.sin(t * 5 + i * 2)) * 0.12))
    let light = review ? "#56dfc4" : "#7d8a86"
    packs.current.forEach((p, i) => {
      if (p.wait > 0) p.wait -= dt
      else p.x += (p.back ? -2.6 : 1.15) * dt
      if (review && p.bug && !p.back && p.x > 3.2 && p.x < 3.6) {
        p.back = true
        p.wait = 0.7
        set({ caught: caught + 1 })
      }
      // Back at the bench it gets fixed, and goes round again.
      if (p.back && p.x < -1.8) {
        p.back = false
        p.bug = false
        p.wait = 0.8
      }
      if (p.x > 6.3) {
        if (p.bug) set({ escaped: escaped + 1 })
        p.x = -6.6
        p.bug = made.current++ % 3 === 1
      }
      if (review && p.bug && Math.abs(p.x - 3.4) < 0.9) light = "#ff4d3d"
      const m = boxes.current[i]
      if (!m) return
      m.position.set(p.x, 0.7 + (p.back ? 0.7 : 0), p.back ? 0.9 : 1.5)
      ;(m.material as THREE.MeshStandardMaterial).color.lerp(p.bug ? bad : good, 0.15)
    })
    if (lamp.current) {
      lamp.current.color.set(light)
      lamp.current.emissive.set(light)
    }
    if (reviewer.current) reviewer.current.visible = review
  })
  return (
    <>
      <Many items={shop} />
      {agentColors.map((c, i) => (
        <group key={c} ref={(g) => { agents.current[i] = g }} position={[-5 + i * 3.2, 0.3, -3]}>
          <Part size={[0.7, 0.8, 0.5]} color={c} />
          <Part at={[0, 0.86, 0]} size={[0.56, 0.44, 0.46]} color="#1c1540" />
          <Part at={[-0.13, 1, 0.22]} size={[0.1, 0.12, 0.06]} color="#ffffff" glow={1} />
          <Part at={[0.13, 1, 0.22]} size={[0.1, 0.12, 0.06]} color="#ffffff" glow={1} />
        </group>
      ))}
      <group ref={reviewer} position={[3.4, 0.3, -0.4]}>
        <Part size={[0.8, 1, 0.6]} color="#ffd23f" />
        <Part at={[0, 1.06, 0]} size={[0.62, 0.5, 0.5]} color="#1c1540" />
        <Part at={[0, 1.2, 0.24]} size={[0.4, 0.14, 0.06]} color="#ffffff" glow={1} />
      </group>
      <mesh position={[3.4, 3.05, 1.5]}>
        <sphereGeometry args={[0.3, 16, 12]} />
        <meshStandardMaterial ref={lamp} emissiveIntensity={0.9} />
      </mesh>
      {[0, 1, 2, 3, 4].map((i) => (
        <Part key={i} ref={(m: THREE.Mesh | null) => { boxes.current[i] = m }} size={[0.72, 0.6, 0.72]} color="#ffffff" />
      ))}
      <Part at={[7.6, 0.3, 1.5]} size={[1.5, 1.5, 1.8]} color="#ffffff" />
      <Part at={[8.75, 0.3, 1.5]} size={[0.8, 1.1, 1.7]} color="#ff6b4a" />
    </>
  )
}

const cream = "#fff3dc"
const roof = "#e8744f"
const town: Item[] = [
  { at: [0, 0, 0], size: [15.4, 0.14, 11.6], color: "#f7dcae" },
  // Cathedral and its tower
  { at: [-3.8, 0.1, -2.6], size: [3.6, 2.4, 5], color: "#ffcf4a" },
  { at: [-6.2, 0.1, -4], size: [1.3, 5.4, 1.3], color: "#ffcf4a" },
  { at: [-6.2, 5.5, -4], size: [0.9, 0.7, 0.9], color: "#fff3dc" },
  // Palace: four wings around a court
  { at: [3.4, 0.1, -4.2], size: [5.4, 1.7, 1.1], color: "#ff9d6e" },
  { at: [3.4, 0.1, -0.2], size: [5.4, 1.7, 1.1], color: "#ff9d6e" },
  { at: [1.2, 0.1, -2.2], size: [1, 1.7, 3], color: "#ff9d6e" },
  { at: [5.6, 0.1, -2.2], size: [1, 1.7, 3], color: "#ff9d6e" },
  { at: [3.4, 0.12, -2.2], size: [3.4, 0.08, 3], color: "#6cc070" },
  // The tapas bar and its neighbours
  { at: [-2.6, 0.1, 3.4], size: [2.2, 1.6, 1.8], color: "#8fd0ff" },
  { at: [-5.4, 0.1, 3.2], size: [2, 2, 1.8], color: cream },
  { at: [0.2, 0.1, 3.7], size: [1.8, 2.2, 1.8], color: cream },
  { at: [2.8, 0.1, 3.4], size: [2, 1.5, 2], color: cream },
  { at: [5.6, 0.1, 3.8], size: [2.2, 1.9, 1.9], color: cream },
  { at: [-6.3, 0.1, 0.3], size: [1.2, 1.5, 1.6], color: cream },
]
const roofs: Item[] = [
  { at: [-3.8, 2.5, -2.6], size: [3.8, 1.3, 5.2], color: roof },
  ...town.filter((b) => b.color === cream || b.color === "#8fd0ff").map((b): Item => ({ at: [b.at[0], b.at[1] + b.size[1], b.at[2]], size: [b.size[0] * 1.1, 0.6, b.size[2] * 1.08], color: roof })),
]
const spires: Item[] = [{ at: [-6.2, 6.2, -4], size: [1.1, 1.1, 1.1], color: roof }]

/** TourLore: the walk fits the hours the visitor says they have, and a walker takes it. */
export function OldTown() {
  const hours = useWorld((s) => s.hours)
  const walker = useRef<THREE.Group>(null)
  const plan = useMemo(() => planWalk(hours), [hours])
  const { curve, dots } = useMemo(() => {
    const pts = [[7, 1.6], ...plan.stops.flatMap((s) => s.path)].map(([x, z]) => new THREE.Vector3(x, 0.3, z))
    const curve = new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.1)
    const n = Math.round(curve.getLength() * 2.2)
    const dots = curve.getSpacedPoints(n).map((p): Item => ({ at: [p.x, 0.16, p.z], size: [0.2, 0.06, 0.2], color: "#1c1540" }))
    return { curve, dots }
  }, [plan])
  useFrame(({ clock }) => {
    const length = curve.getLength()
    const u = Math.min(1, ((clock.elapsedTime * 1.5) % (length + 3)) / length)
    const p = curve.getPointAt(u)
    walker.current?.position.set(p.x, 0.16 + Math.abs(Math.sin(clock.elapsedTime * 9)) * 0.08 * (u < 1 ? 1 : 0), p.z)
  })
  return (
    <>
      <Many items={town} />
      <Many shape="gable" items={roofs} />
      <Many shape="cone" items={spires} />
      <Many key={hours} shape="tube" items={dots} />
      <group ref={walker} scale={1.5}>
        <Person color="#ff3d6e" />
      </group>
      {stops.map((s) => {
        const on = plan.stops.includes(s)
        return (
          <group key={s.name} position={s.pin as unknown as Vec} scale={on ? 1 : 0.45}>
            <Part shape="cone" at={[0, 0.7, 0]} size={[0.5, 0.9, 0.5]} rotation={[Math.PI, 0, 0]} color={on ? "#ff3d6e" : "#ffffff"} />
            <Part shape="ball" at={[0, 0.45, 0]} size={[0.8, 0.8, 0.8]} color={on ? "#ff3d6e" : "#ffffff"} glow={on ? 0.25 : 0} />
          </group>
        )
      })}
    </>
  )
}

const library: Item[] = [
  { at: [0, 0, 0], size: [9.4, 0.2, 5.6], color: "#efe6ff" },
  { at: [0, 0.2, -1.6], size: [8.4, 0.5, 1.8], color: "#6b4a2f" },
]
/** Open source: three crates anyone can take from. The lids keep opening. */
export function OpenShelf() {
  const lids = useRef<(THREE.Group | null)[]>([])
  useFrame(({ clock }) => {
    lids.current.forEach((l, i) => l && (l.rotation.x = -Math.max(0, Math.sin(clock.elapsedTime * 0.9 - i * 1.3)) * 1.1))
  })
  return (
    <>
      <Many items={library} />
      {["#b79cff", "#56dfc4", "#86e35f"].map((c, i) => (
        <group key={c} position={[-2.8 + i * 2.8, 0.7, -1.6]}>
          <Part size={[1.9, 1.3, 1.4]} color={c} />
          <group ref={(g) => { lids.current[i] = g }} position={[0, 1.3, -0.7]}>
            <Part at={[0, 0, 0.7]} size={[2, 0.2, 1.5]} color="#1c1540" />
          </group>
        </group>
      ))}
      <Person color="#ff6b4a" at={[-3, 0.2, 1]} />
      <Person color="#5b7cff" at={[0.4, 0.2, 1.3]} />
      <Person color="#ffd23f" at={[3, 0.2, 0.8]} />
    </>
  )
}
