"use client"

import { CameraControls, PerformanceMonitor, PerspectiveCamera } from "@react-three/drei"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { useEffect, useMemo, useRef, useState } from "react"
import * as THREE from "three"

import { Land, type Season } from "./land"
import { places } from "./map"
import { Factory, Forest, Lecture, Mast, Office, Villages } from "./places-company"
import { OldTown, OpenShelf, Workshop } from "./places-own"
import { useWorld } from "./store"

export type Sky = "day" | "dusk" | "night"

const scenes: Record<string, React.ComponentType> = {
  "agent-mesh": Workshop,
  tourlore: OldTown,
  "open-source": OpenShelf,
  "terra-krya": Forest,
  tapnote: Lecture,
  akdo: Factory,
  underdogs: Office,
  "awana-digital": Villages,
  huawei: Mast,
}

const light = {
  day: { sun: "#fff4dc", power: 3.1, at: [-26, 44, 26], sky: "#e4f5ff", ground: "#c7e8a8", fill: 1.5 },
  dusk: { sun: "#ffb27a", power: 3, at: [-46, 17, 16], sky: "#ffd3bd", ground: "#c79bd0", fill: 1.25 },
  night: { sun: "#d5dcff", power: 2, at: [22, 40, 24], sky: "#a3adf5", ground: "#5a4f9c", fill: 1.5 },
} as const

/** Flies between the whole world and one place, leaving room for the text beside it (under it on phones). */
function Eye({ current, still }: { current?: string; still: boolean }) {
  // Read from the store, not a ref: a new control is made when the camera below becomes the default.
  const controls = useThree((s) => s.controls)
  const get = useThree((s) => s.get)
  const size = useThree((s) => s.size)
  const first = useRef(true)
  const invalidate = useThree((s) => s.invalidate)
  useEffect(() => {
    const c = get().controls as CameraControls | null
    if (!c) return
    const aspect = size.width / size.height
    const wide = size.width >= 1024
    // Small laptops: the text takes more of the height, so the world makes room.
    const short = size.height < 800
    const place = current ? places[current] : undefined
    const view = 2 * Math.tan((28 / 2) * (Math.PI / 180))
    // How many world units must fit across the free part of the screen.
    const across = place ? place.near : size.width < 360 ? 76 : 68
    const free = wide ? (place ? 0.56 : short ? 0.61 : 0.7) : 1
    const tall = wide ? 0.86 : place ? 0.4 : 0.5
    const distance = Math.max(across / free / (view * aspect), (across * 0.62) / tall / view)
    const target = place ? new THREE.Vector3(place.at[0], 1.5, place.at[2]) : new THREE.Vector3(0, 0, 0)
    const turn = place ? 0.42 : 0.36
    const tilt = place ? 0.98 : 0.88
    const from = new THREE.Vector3().setFromSphericalCoords(distance, tilt, turn).add(target)
    const move = !first.current && !still
    c.smoothTime = 0.55
    void c.setLookAt(from.x, from.y, from.z, target.x, target.y, target.z, move)
    const w = distance * view * aspect
    const h = distance * view
    void c.setFocalOffset(wide ? -w * (place ? 0.2 : short ? 0.19 : 0.14) : 0, wide ? 0 : place ? h * 0.25 : -h * (size.height < 700 ? 0.2 : 0.15), 0, move)
    c.minAzimuthAngle = turn - 0.7
    c.maxAzimuthAngle = turn + 0.7
    c.minPolarAngle = 0.5
    c.maxPolarAngle = 1.25
    if (still) c.update(0)
    first.current = false
    invalidate()
  }, [controls, get, current, size, still, invalidate])
  // A pinch pulls the camera back before it lets go of the place.
  useEffect(
    () =>
      useWorld.subscribe((s, was) => {
        if (s.pull !== was.pull) void (get().controls as CameraControls | null)?.zoomTo(1 - s.pull * 0.25, !still)
      }),
    [get, still]
  )
  return <CameraControls makeDefault mouseButtons={{ left: 1, middle: 0, right: 0, wheel: 0 }} touches={{ one: 0, two: 0, three: 0 }} />
}

/** Keeps each name standing on its place. The names are real links in the page, not drawn in the scene. */
function Pins({ find }: { find: (slug: string) => HTMLElement | null }) {
  const v = useMemo(() => new THREE.Vector3(), [])
  useFrame(({ camera, size }) => {
    for (const [slug, p] of Object.entries(places)) {
      const el = find(slug)
      if (!el) continue
      v.set(p.at[0], p.label, p.at[2]).project(camera)
      el.style.transform = `translate(${((v.x + 1) / 2) * size.width}px, ${((1 - v.y) / 2) * size.height}px) translate(-50%, -100%)`
      el.style.visibility = v.z < 1 ? "visible" : "hidden"
    }
  })
  return null
}

/** A place: it rises when the world opens, lifts under the pointer, and opens on a click. */
function Spot({ slug, still, onPick, children }: { slug: string; still: boolean; onPick: (slug: string) => void; children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null)
  const { at } = places[slug]
  const order = Object.keys(places).indexOf(slug)
  const born = useRef(0)
  useFrame((_, delta) => {
    const g = ref.current
    if (!g) return
    const dt = Math.min(delta, 0.05)
    // In real time, so a slow computer does not wait for its buildings.
    born.current += Math.min(delta, 0.4)
    const u = still ? 1 : THREE.MathUtils.clamp((born.current - 0.15 - order * 0.07) / 0.6, 0, 1)
    // Rises, goes a little past, settles.
    const rise = u === 0 ? 0.001 : 1 + 2.2 * (u - 1) ** 3 + 1.2 * (u - 1) ** 2
    g.scale.set(1, Math.max(0.001, rise), 1)
    const lift = useWorld.getState().over === slug ? 0.7 : 0
    g.position.y += (lift - g.position.y) * (still ? 1 : 1 - Math.exp(-14 * dt))
  })
  return (
    <group
      ref={ref}
      position={at}
      onClick={(e) => {
        e.stopPropagation()
        // A drag that turns the world is not a click.
        if (e.delta < 5) onPick(slug)
      }}
      onPointerOver={(e) => {
        e.stopPropagation()
        useWorld.setState({ over: slug })
      }}
      onPointerOut={() => useWorld.setState({ over: null })}
    >
      {children}
    </group>
  )
}

function Lights({ sky, shadows }: { sky: Sky; shadows: boolean }) {
  const l = light[sky]
  return (
    <>
      <hemisphereLight args={[l.sky, l.ground, l.fill]} />
      <directionalLight position={l.at as unknown as [number, number, number]} color={l.sun} intensity={l.power} castShadow={shadows} shadow-mapSize={[2048, 2048]} shadow-normalBias={0.06} shadow-bias={-0.0004}>
        <orthographicCamera attach="shadow-camera" args={[-42, 42, 36, -36, 1, 130]} />
      </directionalLight>
    </>
  )
}

export default function World({ current, still, sky, season, find, onPick, onLeave, onReady }: { current?: string; still: boolean; sky: Sky; season: Season; find: (slug: string) => HTMLElement | null; onPick: (slug: string) => void; onLeave: () => void; onReady: () => void }) {
  // Computers without a graphics chip get fewer pixels and no shadows.
  const [slow, setSlow] = useState(false)
  return (
    <Canvas shadows="percentage" dpr={slow ? 0.75 : [1, 1.75]} frameloop={still ? "demand" : "always"} gl={{ antialias: true, alpha: true }} flat onCreated={onReady} onPointerMissed={onLeave}>
      <PerspectiveCamera makeDefault fov={28} near={2} far={400} position={[40, 70, 90]} />
      <Eye current={current} still={still} />
      {!still && !slow && <PerformanceMonitor bounds={() => [30, 60]} onDecline={() => setSlow(true)} />}
      <Lights sky={sky} shadows={!slow} />
      <Land night={sky === "night"} season={season} still={still} onLeave={onLeave} />
      {Object.entries(scenes).map(([slug, Place]) => (
        <Spot key={slug} slug={slug} still={still} onPick={onPick}>
          <Place />
        </Spot>
      ))}
      <Pins find={find} />
    </Canvas>
  )
}
