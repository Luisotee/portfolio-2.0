"use client"

import { useFrame } from "@react-three/fiber"
import { useRef } from "react"
import * as THREE from "three"

import { Bars, box, dice, Many, Part, Person, type Bar, type Item, type Vec } from "./kit"
import { useWorld } from "./store"

/** The field of dry grass, and the part of it that has burnt, as ellipses: centre and half sizes. */
const field = { x: -1.6, z: -0.4, w: 6.8, d: 5 }
const burnt = { x: -3.6, z: -2.2, w: 3.9, d: 2.2 }
const inside = (e: typeof field, x: number, z: number) => ((x - e.x) / e.w) ** 2 + ((z - e.z) / e.d) ** 2 < 1
const grass: Item[] = (() => {
  const r = dice(23)
  return Array.from({ length: 330 }, () => [field.x + (r() * 2 - 1) * field.w, field.z + (r() * 2 - 1) * field.d, r()])
    .filter(([x, z]) => inside(field, x, z) && !inside(burnt, x, z))
    .map(([x, z, k]): Item => ({ at: [x, 0.05, z], size: [0.34, 0.35 + k * 0.4, 0.34], color: ["#e3b94c", "#d2a23c", "#edcb6a"][Math.floor(k * 3)] }))
})()
const field3d: Item[] = [
  { at: [field.x, 0.01, field.z], size: [field.w * 2, 0.05, field.d * 2], color: "#dcbc62" },
  { at: [burnt.x, 0.03, burnt.z], size: [burnt.w * 2, 0.06, burnt.d * 2], color: "#3b3036" },
]
/** The fire is a line along the front of what has burnt. */
const line = Array.from({ length: 13 }, (_, i) => {
  const a = -0.25 + (i / 12) * (Math.PI + 0.1)
  return { x: burnt.x + Math.cos(a) * burnt.w, z: burnt.z + Math.sin(a) * burnt.d, out: i / 12 }
})
/** Volunteers fight it on foot, side by side: beaters and backpack pumps, and one blower. */
const crew = (["beater", "pump", "beater", "blower", "pump", "beater"] as const).map((tool, i) => {
  const a = 0.15 + (i / 5) * (Math.PI - 0.5)
  return { tool, from: [-0.4 + (i % 3) * 1.3, 1.5 + Math.floor(i / 3) * 1.2], to: [burnt.x + Math.cos(a) * (burnt.w + 1), burnt.z + Math.sin(a) * (burnt.d + 1)] }
})
const pickup: Item[] = [
  { at: [0, 0.25, 0], size: [2.3, 0.4, 1], color: "#ffffff" },
  { at: [-0.25, 0.65, 0], size: [0.9, 0.45, 0.92], color: "#d7e6f2" },
  { at: [0.7, 0.65, 0], size: [0.8, 0.22, 0.8], color: "#2f7fd0" },
  ...[-0.7, 0.7].flatMap((x) => [-0.45, 0.45].map((z): Item => ({ at: [x, 0, z], size: [0.45, 0.42, 0.16], color: "#2a2438" }))),
]
const sacks: Item[] = [[0, 0, 0], [0.75, 0, 0.1], [0.35, 0, 0.7], [0.36, 0.55, 0.25]].map(([x, y, z]): Item => ({ at: [x, y, z], size: [0.7, 0.6, 0.62], color: "#c98f55" }))

/** Terra Krya: a grass fire at the edge of the forest, the brigade that puts it out, and the nut harvest by the river. */
export function Forest() {
  const flames = useRef<(THREE.Mesh | null)[]>([])
  const light = useRef<THREE.PointLight>(null)
  const smoke = useRef<(THREE.Mesh | null)[]>([])
  const people = useRef<(THREE.Group | null)[]>([])
  const tools = useRef<(THREE.Group | null)[]>([])
  const pin = useRef<THREE.Group>(null)
  const harvest = useRef<THREE.Group>(null)
  const way = useRef(0)
  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.3)
    const t = clock.elapsedTime
    const { fire, nuts, set } = useWorld.getState()
    // The first half of the way is the walk, and in the second the line goes out from one end to the other.
    way.current = THREE.MathUtils.clamp(way.current + (fire === 3 ? dt / 7 : fire === 4 ? 0 : -dt / 2), 0, 1)
    if (fire === 3 && way.current === 1) set({ fire: 4 })
    const walk = THREE.MathUtils.clamp(way.current / 0.45, 0, 1)
    const done = THREE.MathUtils.clamp((way.current - 0.45) / 0.5, 0, 1)
    flames.current.forEach((f, i) => {
      if (!f) return
      const left = THREE.MathUtils.clamp(1 - (done * 1.3 - line[i].out) / 0.3, 0.001, 1)
      f.scale.set(0.95 * left, (1.25 + Math.sin(t * 9 + i * 2) * 0.35) * left, 0.95 * left)
    })
    if (light.current) light.current.intensity = 34 * (1 - done)
    smoke.current.forEach((s, i) => {
      if (!s) return
      const u = (t * 0.22 + i / 5) % 1
      s.position.set(burnt.x + (i - 2) * 1.1 + u * 1.8, 1 + u * 6, burnt.z)
      s.scale.setScalar((0.5 + u * 1.5) * Math.max(0.001, 1 - done) * (1 - u * 0.5))
    })
    crew.forEach((c, i) => {
      const p = people.current[i]
      if (!p) return
      const e = THREE.MathUtils.smoothstep(walk, i * 0.05, 0.75 + i * 0.05)
      const moving = e > 0 && e < 1
      p.position.set(THREE.MathUtils.lerp(c.from[0], c.to[0], e), moving ? Math.abs(Math.sin(t * 9 + i)) * 0.12 : 0, THREE.MathUtils.lerp(c.from[1], c.to[1], e))
      p.rotation.y = Math.atan2(burnt.x - p.position.x, burnt.z - p.position.z)
      const tool = tools.current[i]
      const busy = e === 1 && done < 1
      if (tool) tool.rotation.x = c.tool === "beater" ? (busy ? 0.5 + Math.sin(t * 7 + i) * 0.7 : -0.2) : busy ? Math.sin(t * 3 + i) * 0.12 : 0
    })
    if (pin.current) {
      pin.current.scale.setScalar(THREE.MathUtils.lerp(pin.current.scale.x, fire > 1 && fire < 4 ? 1 : 0, 0.14))
      pin.current.position.y = 3.2 + Math.sin(t * 3) * 0.15
    }
    harvest.current?.scale.setScalar(THREE.MathUtils.lerp(harvest.current.scale.x, nuts ? 1.25 : 0, 0.14))
  })
  return (
    <>
      <Many shape="tube" items={field3d} />
      <Many shape="cone" items={grass} />
      {line.map((f, i) => (
        <Part key={i} ref={(m: THREE.Mesh | null) => { flames.current[i] = m }} shape="cone" at={[f.x, 0.05, f.z]} color={["#ff4d2e", "#ff8a2b", "#ffc629"][i % 3]} glow={0.9} castShadow={false} />
      ))}
      <pointLight ref={light} position={[burnt.x, 2, burnt.z + 2]} color="#ff7a2b" distance={14} />
      {[0, 1, 2, 3, 4].map((i) => (
        <Part key={i} ref={(m: THREE.Mesh | null) => { smoke.current[i] = m }} shape="ball" color="#6f6a78" castShadow={false} />
      ))}
      <group position={[4.6, 0, 1.6]} rotation={[0, 0.5, 0]}>
        <Many items={pickup} />
      </group>
      {crew.map((c, i) => (
        <group key={i} ref={(g) => { people.current[i] = g }} scale={1.35}>
          <Person color="#ffd21f" />
          <Part shape="tube" at={[0, 0.76, 0]} size={[0.42, 0.12, 0.42]} color="#e8332b" castShadow={false} />
          {c.tool !== "beater" && <Part at={[0, 0.2, -0.26]} size={[0.34, 0.42, 0.2]} color={c.tool === "pump" ? "#2f7fd0" : "#ff7a2b"} castShadow={false} />}
          <group ref={(g) => { tools.current[i] = g }} position={[0.2, 0.35, 0.1]}>
            <Part at={[0, 0, 0.45]} size={[0.06, 0.06, 0.9]} color="#6b4a34" castShadow={false} />
            {c.tool === "beater" && <Part at={[0, -0.01, 1]} size={[0.36, 0.05, 0.36]} color="#1f1a2b" castShadow={false} />}
          </group>
        </group>
      ))}
      <group ref={harvest} position={[3.2, 0, -1.6]} scale={0}>
        <Many shape="ball" items={sacks} />
      </group>
      <group ref={pin} position={[burnt.x + 0.6, 3.2, burnt.z + burnt.d]} scale={0}>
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

const brick = "#a94f3f"
const steel = "#c8372d"
/** The mine at Zollverein in Essen, whose winding tower stands for the whole region's industry. */
const plant: Item[] = [
  { at: [0, 0, 0], size: [15, 0.2, 10], color: "#cfe6bd" },
  { at: [-4.4, 0.2, -2.2], size: [4.4, 2.6, 4.2], color: brick },
  { at: [-0.4, 0.2, -2.6], size: [3.6, 3.8, 3.2], color: brick },
  { at: [4.6, 0.2, -2.6], size: [4, 2, 3.4], color: brick },
  { at: [-4.4, 1.5, -0.08], size: [3.8, 0.5, 0.08], color: "#ffe9c9" },
  { at: [-0.4, 2.7, -0.98], size: [3, 0.5, 0.08], color: "#ffe9c9" },
  { at: [4.6, 1.2, -0.88], size: [3.4, 0.4, 0.08], color: "#ffe9c9" },
  // The wheels' platform on top of the hall
  { at: [-0.4, 8, -2.6], size: [2.8, 0.26, 1.4], color: steel },
  { at: [0, 0.2, 2.8], size: [11, 0.5, 0.9], color: "#0b2414" },
]
/** Legs of the winding tower: straight ones on the hall, leaning ones to the ground. */
const legs: Bar[] = [-0.5, 0.5].flatMap((z): [Vec, Vec][] => [
  [[-1.6, 4, -2.6 + z], [-1.6, 8, -2.6 + z]],
  [[0.8, 4, -2.6 + z], [0.8, 8, -2.6 + z]],
  [[3.4, 2.2, -2.6 + z], [0.9, 8, -2.6 + z]],
  [[-4.2, 2.8, -2.6 + z], [-1.7, 8, -2.6 + z]],
]).map(([from, to]) => ({ from, to, color: steel }))
const stacks: Item[] = [{ at: [6, 2.2, -3.4], size: [0.8, 4, 0.8], color: brick }]
/** Akdo.ai: the safety rules leave the office as lessons and reach the people on the line. */
export function Factory() {
  const sheets = useRef<(THREE.Mesh | null)[]>([])
  const puffs = useRef<(THREE.Mesh | null)[]>([])
  const wheels = useRef<(THREE.Group | null)[]>([])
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
      p.position.set(6 + u * 1.4, 6.1 + u * 3, -3.4)
      p.scale.setScalar(0.4 + u * 1.3)
    })
    wheels.current.forEach((w, i) => w && (w.rotation.z = t * (i ? -1.4 : 1.4)))
  })
  return (
    <>
      <Many items={plant} />
      <Bars items={legs} />
      {[-1, 0.2].map((x, i) => (
        <group key={x} ref={(g) => { wheels.current[i] = g }} position={[x, 8.9, -2.6]}>
          <mesh castShadow>
            <torusGeometry args={[0.72, 0.09, 6, 24]} />
            <meshStandardMaterial color={steel} flatShading />
          </mesh>
          <Part at={[0, -0.7, 0]} size={[0.08, 1.4, 0.08]} color={steel} />
          <Part at={[-0.7, 0, 0]} size={[1.4, 0.08, 0.08]} color={steel} />
        </group>
      ))}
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

const bronze = "#5c4650"
const storeys = 9
/** Three wings of different heights around one core, like the city hall in Essen. */
const wings: { at: [number, number]; size: [number, number]; from: number; to: number }[] = [
  { at: [0, 0.9], size: [2.6, 2.6], from: 0, to: 9 },
  { at: [-2.1, -0.9], size: [2.4, 2.4], from: 0, to: 7 },
  { at: [1.9, -1.1], size: [2, 2.2], from: 0, to: 6 },
]
const cityHall: Item[] = [
  { at: [0, 0, 0], size: [10, 0.2, 7], color: "#ffd3e2" },
  { at: [0, 0.2, 0], size: [8, 0.9, 5.4], color: "#ff8fb8" },
  ...wings.map((w): Item => ({ at: [w.at[0], 1.1, w.at[1]], size: [w.size[0], w.to * 0.95 + 0.5, w.size[1]], color: bronze })),
]
const bands = wings.flatMap((w) => Array.from({ length: w.to }, (_, floor) => ({ floor, at: [w.at[0], 1.35 + floor * 0.95, w.at[1]] as Vec, size: [w.size[0] + 0.08, 0.5, w.size[1] + 0.08] as Vec })))
/** Underdogs: one new client, and the routine runs up the floors by itself. */
export function Office() {
  const lights = useRef<THREE.InstancedMesh>(null)
  const lift = useRef<THREE.Mesh>(null)
  const shown = useRef(-1)
  useFrame(({ clock }) => {
    const u = (clock.elapsedTime * 1.3) % (storeys + 4)
    lift.current?.position.set(1.7, 1.1 + Math.min(u, storeys - 1) * 0.95, 1.5)
    const mesh = lights.current
    const now = Math.floor(u)
    if (!mesh || shown.current === now) return
    if (shown.current < 0) {
      const o = new THREE.Object3D()
      bands.forEach((b, i) => {
        o.position.set(...b.at)
        o.scale.set(...b.size)
        o.updateMatrix()
        mesh.setMatrixAt(i, o.matrix)
      })
      mesh.instanceMatrix.needsUpdate = true
      mesh.computeBoundingSphere()
    }
    shown.current = now
    const c = new THREE.Color()
    bands.forEach((b, i) => mesh.setColorAt(i, c.set(b.floor <= now ? "#ffd98a" : "#a9b4c8")))
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  })
  return (
    <>
      <Many items={cityHall} />
      <instancedMesh ref={lights} args={[box, undefined, bands.length]}>
        <meshBasicMaterial />
      </instancedMesh>
      <Part ref={lift} size={[0.7, 0.7, 0.7]} color="#ff5c94" glow={0.4} />
    </>
  )
}

const levels = 7
/** Half the tower's width at a level; it narrows towards the top. */
const half = (level: number) => 1.25 - level * 0.14
const corners: [number, number][] = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
const tower: Bar[] = Array.from({ length: levels }, (_, l) => l).flatMap((l) =>
  corners.flatMap(([x, z], i): Bar[] => {
    const [nx, nz] = corners[(i + 1) % 4]
    const color = l % 2 ? "#ffffff" : "#e8332b"
    const at = (cx: number, cz: number, level: number): Vec => [cx * half(level), 0.2 + level * 1.2, cz * half(level)]
    return [
      { from: at(x, z, l), to: at(x, z, l + 1), color },
      { from: at(x, z, l), to: at(nx, nz, l + 1), color },
      { from: at(x, z, l + 1), to: at(nx, nz, l + 1), color },
    ]
  })
)
/** A slab on the ground, and the radio cabinet. */
const base: Item[] = [
  { at: [0, 0, 0], size: [6, 0.2, 5.4], color: "#ff8f80" },
  { at: [2, 0.2, 1.2], size: [1, 1.1, 1.4], color: "#ffffff" },
]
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
      <Many items={base} />
      <Bars items={tower} thick={0.15} />
      {[0, 1, 2].map((i) => (
        <Part key={i} at={[Math.cos(i * 2.1) * 0.5, 8.3, Math.sin(i * 2.1) * 0.5]} size={[0.34, 1.3, 0.22]} turn={-i * 2.1} color="#ffffff" />
      ))}
      {[0, 1, 2].map((i) => (
        <mesh key={i} ref={(m) => { waves.current[i] = m }} position={[0, 9, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.93, 1, 48]} />
          <meshBasicMaterial color="#ffffff" transparent side={THREE.DoubleSide} />
        </mesh>
      ))}
    </>
  )
}
