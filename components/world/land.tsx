"use client"

import { useFrame } from "@react-three/fiber"
import { useMemo, useRef } from "react"
import * as THREE from "three"

import { dice, Many, Part, Ribbon, type Item } from "./kit"

const river: [number, number][] = [[-13, -22], [-14.5, -14], [-12.8, -6], [-14.6, 2], [-13.4, 9], [-15.6, 15], [-14, 22]]
const roads: Item[] = [
  { at: [9.5, 0.02, 6.6], size: [45, 0.06, 2], color: "#f7f3ea" },
  { at: [9.5, 0.02, -6.6], size: [45, 0.06, 2], color: "#f7f3ea" },
  { at: [12.4, 0.021, 0], size: [2, 0.06, 42], color: "#f7f3ea" },
  { at: [-10.2, 0.021, 0], size: [2, 0.06, 42], color: "#f7f3ea" },
]

/** The ground, river, roads, and the ordinary houses and trees between the places. */
export function Land({ night }: { night: boolean }) {
  const { trees, trunks, houses, roofs, windows } = useMemo(() => {
    const r = dice(7)
    const trees: Item[] = []
    const trunks: Item[] = []
    const houses: Item[] = []
    const roofs: Item[] = []
    const windows: Item[] = []
    const tree = (x: number, z: number, s: number, dark: boolean) => {
      trunks.push({ at: [x, 0, z], size: [0.16, 0.5 * s, 0.16], color: "#7a5236" })
      trees.push({ at: [x, 0.3 * s, z], size: [1.1 * s, 2 * s, 1.1 * s], color: dark ? ["#2f8f5b", "#2a7f55", "#39a066"][Math.floor(r() * 3)] : ["#5fbf6b", "#78cc74", "#4fae66"][Math.floor(r() * 3)], turn: r() * 3 })
    }
    // The forest: dense, with a clearing where the brigade stands.
    for (let i = 0; i < 260; i++) {
      const x = -31 + r() * 14.6
      const z = -20.5 + r() * 22
      if (Math.hypot(x + 21, z + 8) < 3.6) continue
      tree(x, z, 0.8 + r() * 0.7, true)
    }
    for (let i = 0; i < 70; i++) {
      const x = -31 + r() * 13.5
      const z = 2 + r() * 18.5
      if (Math.hypot(x + 24, z - 8) < 2.4 || Math.hypot(x + 20.5, z - 14) < 2.4 || Math.hypot(x + 27, z - 15) < 2.2) continue
      tree(x, z, 0.7 + r() * 0.6, true)
    }
    // Street trees and ordinary houses, out of the way of the places.
    for (let x = -8.4; x < 31; x += 2.1) {
      for (const z of [-5, 5, 8.2, -8.2]) if (Math.abs(x - 12.4) > 1.8 && r() > 0.35) tree(x, z, 0.5 + r() * 0.25, false)
    }
    const spots: [number, number][] = [[-8, 10.4], [-8, 13], [-8, 15.8], [-8, 18.6], [8.6, 10.6], [9.8, 13.6], [8.4, 16.4], [9.9, 19], [-4.4, 19], [4.6, 19.2], [29.6, -4], [29.8, 0], [29.6, 3.6], [15.4, 3.6], [15.2, -3.6], [30, -10.6], [30, -14.6], [30, -18.8], [-8, -10], [0.6, -10.2], [0.8, -19], [-8.2, -19], [14.8, -19.2], [14.9, -10.2]]
    for (const [x, z] of spots) {
      const w = 1.5 + r() * 0.6
      const d = 1.7 + r() * 0.6
      const h = 1.1 + r() * 0.9
      const turn = r() > 0.5 ? 0 : Math.PI / 2
      houses.push({ at: [x, 0, z], size: [w, h, d], color: "#ffffff", turn })
      const [sx, sz] = turn ? [d, w] : [w, d]
      for (const [dx, dz, wx, wz] of [[-0.22, 0.5, 0.26, 0.05], [0.22, 0.5, 0.26, 0.05], [0.5, 0, 0.05, 0.26]]) {
        windows.push({ at: [x + dx * sx, h * 0.45, z + dz * sz], size: [wx * (wx > 0.1 ? 1.2 : 1), 0.38, wz * (wz > 0.1 ? 1.2 : 1)], color: "#7f93b5" })
      }
      roofs.push({ at: [x, h, z], size: [w * 1.12, 0.75, d * 1.08], color: ["#f4e9d8", "#ece4f2", "#e4edf2"][Math.floor(r() * 3)], turn })
    }
    return { trees, trunks, houses, roofs, windows }
  }, [])
  return (
    <group>
      <Part at={[0, -1.6, 0]} size={[64, 1.6, 43]} color="#a9dc8c" castShadow={false} />
      <Part at={[0, -3, 0]} size={[64, 1.4, 43]} color="#c89b6c" castShadow={false} />
      <Ribbon points={river} width={3} y={0.03} color="#56b7e8" />
      <Many items={roads} />
      <Many shape="cone" items={trees} />
      <Many items={trunks} />
      <Many items={houses} />
      <Many items={windows} glow={night ? 1.6 : 0} />
      <Many shape="gable" items={roofs} />
      <Cars />
      <Clouds />
    </group>
  )
}

const laps = [
  { color: "#ff6b4a", speed: 2.6, from: 0, side: 0.5 },
  { color: "#ffd23f", speed: 2.1, from: 30, side: 0.5 },
  { color: "#ffffff", speed: 2.4, from: 62, side: 0.5 },
  { color: "#5b7cff", speed: 2.3, from: 15, side: -0.5 },
  { color: "#1c1540", speed: 2.7, from: 50, side: -0.5 },
]

/** Traffic around the middle block. It says the world is running, nothing more. */
function Cars() {
  const cars = useRef<(THREE.Group | null)[]>([])
  useFrame(({ clock }) => {
    laps.forEach((c, i) => {
      const g = cars.current[i]
      if (!g) return
      const w = 22.6 + c.side * 2
      const h = 13.2 + c.side * 2
      let d = (clock.elapsedTime * c.speed + c.from) % (2 * (w + h))
      if (c.side < 0) d = 2 * (w + h) - d
      const x0 = -10.2 - c.side
      const z0 = -6.6 - c.side
      const way = c.side < 0 ? Math.PI : 0
      if (d < w) { g.position.set(x0 + d, 0.08, z0); g.rotation.y = way }
      else if (d < w + h) { g.position.set(x0 + w, 0.08, z0 + d - w); g.rotation.y = -Math.PI / 2 + way }
      else if (d < 2 * w + h) { g.position.set(x0 + w - (d - w - h), 0.08, z0 + h); g.rotation.y = Math.PI + way }
      else { g.position.set(x0, 0.08, z0 + h - (d - 2 * w - h)); g.rotation.y = Math.PI / 2 + way }
    })
  })
  return laps.map((c, i) => (
    <group key={c.color} ref={(g) => { cars.current[i] = g }}>
      <Part size={[1, 0.34, 0.5]} color={c.color} />
      <Part at={[-0.05, 0.32, 0]} size={[0.52, 0.24, 0.42]} color="#dff1fb" />
    </group>
  ))
}

function Clouds() {
  const ref = useRef<THREE.Group>(null)
  useFrame((_, dt) => {
    for (const c of ref.current?.children ?? []) {
      c.position.x += Math.min(dt, 0.05) * 0.5
      if (c.position.x > 40) c.position.x = -40
    }
  })
  return (
    <group ref={ref}>
      {([[-24, 13, -16, 1], [4, 14.5, -20, 0.8], [27, 13.5, -15, 1.1]] as const).map(([x, y, z, s]) => (
        <group key={x} position={[x, y, z]} scale={s}>
          <Part shape="ball" size={[3, 1.6, 2]} color="#ffffff" glow={0.25} castShadow={false} />
          <Part shape="ball" at={[1.7, 0.1, 0.2]} size={[2.4, 1.2, 1.7]} color="#ffffff" glow={0.25} castShadow={false} />
          <Part shape="ball" at={[-1.8, 0.05, 0]} size={[2.2, 1.1, 1.6]} color="#ffffff" glow={0.25} castShadow={false} />
        </group>
      ))}
    </group>
  )
}
