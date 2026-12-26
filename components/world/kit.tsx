"use client"

import { useLayoutEffect, useMemo, useRef } from "react"
import * as THREE from "three"

export type Vec = [number, number, number]
/** Bottom-centre position, size, colour, turn around the vertical axis. */
export type Item = { at: Vec; size: Vec; color: string; turn?: number }

export const box = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0)
const cone = new THREE.ConeGeometry(0.5, 1, 7).translate(0, 0.5, 0)
const ball = new THREE.IcosahedronGeometry(0.5, 1).translate(0, 0.5, 0)
const tube = new THREE.CylinderGeometry(0.5, 0.5, 1, 20).translate(0, 0.5, 0)
/** A gable roof: ridge along z. */
const gable = (() => {
  const s = new THREE.Shape([new THREE.Vector2(-0.5, 0), new THREE.Vector2(0.5, 0), new THREE.Vector2(0, 1)])
  return new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false }).translate(0, 0, -0.5)
})()
const shapes = { box, cone, ball, tube, gable }

/** Many still things of one shape in a single draw call. */
export function Many({ shape = "box", items, glow = 0 }: { shape?: keyof typeof shapes; items: Item[]; glow?: number }) {
  const ref = useRef<THREE.InstancedMesh>(null)
  useLayoutEffect(() => {
    const mesh = ref.current
    if (!mesh) return
    const o = new THREE.Object3D()
    const c = new THREE.Color()
    items.forEach((it, i) => {
      o.position.set(...it.at)
      o.scale.set(...it.size)
      o.rotation.set(0, it.turn ?? 0, 0)
      o.updateMatrix()
      mesh.setMatrixAt(i, o.matrix)
      mesh.setColorAt(i, c.set(it.color))
    })
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
    mesh.computeBoundingSphere()
  }, [items])
  return (
    <instancedMesh ref={ref} args={[shapes[shape], undefined, items.length]} castShadow receiveShadow>
      <meshStandardMaterial roughness={0.9} flatShading emissive="#ffc861" emissiveIntensity={glow} />
    </instancedMesh>
  )
}

/** One thing that moves. */
export function Part({ shape = "box", at = [0, 0, 0], size = [1, 1, 1], color, glow, turn = 0, ...props }: { shape?: keyof typeof shapes; at?: Vec; size?: Vec; color: string; glow?: number; turn?: number } & Omit<React.ComponentProps<"mesh">, "args">) {
  return (
    <mesh geometry={shapes[shape]} position={at} scale={size} rotation={[0, turn, 0]} castShadow receiveShadow {...props}>
      <meshStandardMaterial color={color} roughness={0.85} flatShading emissive={color} emissiveIntensity={glow ?? 0} />
    </mesh>
  )
}

export type Bar = { from: Vec; to: Vec; color: string }
/** Straight bars between points, in a single draw call. */
export function Bars({ items, thick = 0.2 }: { items: Bar[]; thick?: number }) {
  const ref = useRef<THREE.InstancedMesh>(null)
  useLayoutEffect(() => {
    const mesh = ref.current
    if (!mesh) return
    const o = new THREE.Object3D()
    const c = new THREE.Color()
    const up = new THREE.Vector3(0, 1, 0)
    items.forEach((b, i) => {
      o.position.set(...b.from)
      const way = new THREE.Vector3(...b.to).sub(o.position)
      o.scale.set(thick, way.length(), thick)
      o.quaternion.setFromUnitVectors(up, way.normalize())
      o.updateMatrix()
      mesh.setMatrixAt(i, o.matrix)
      mesh.setColorAt(i, c.set(b.color))
    })
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
    mesh.computeBoundingSphere()
  }, [items, thick])
  return (
    <instancedMesh ref={ref} args={[box, undefined, items.length]} castShadow receiveShadow>
      <meshStandardMaterial roughness={0.9} flatShading />
    </instancedMesh>
  )
}

/** A small person: body and head. Move the group. */
export function Person({ color, ref, at }: { color: string; ref?: React.Ref<THREE.Group>; at?: Vec }) {
  return (
    <group ref={ref} position={at}>
      <Part shape="tube" size={[0.36, 0.62, 0.36]} color={color} />
      <Part shape="ball" at={[0, 0.6, 0]} size={[0.34, 0.34, 0.34]} color="#f2c49b" />
    </group>
  )
}

/** Always the same "random" numbers, so the world never changes between visits. */
export function dice(seed: number) {
  let n = seed
  return () => {
    n = (n * 16807) % 2147483647
    return n / 2147483647
  }
}

export function Ribbon({ points, width, y, color }: { points: [number, number][]; width: number; y: number; color: string }) {
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(points.map(([x, z]) => new THREE.Vector3(x, 0, z)))
    const pos: number[] = []
    const idx: number[] = []
    const steps = points.length * 12
    for (let i = 0; i <= steps; i++) {
      const p = curve.getPoint(i / steps)
      const t = curve.getTangent(i / steps)
      const n = Math.hypot(t.x, t.z)
      const nx = (-t.z / n) * (width / 2)
      const nz = (t.x / n) * (width / 2)
      pos.push(p.x + nx, 0, p.z + nz, p.x - nx, 0, p.z - nz)
      if (i < steps) idx.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3)
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3))
    g.setIndex(idx)
    g.computeVertexNormals()
    return g
  }, [points, width])
  return (
    <mesh geometry={geometry} position={[0, y, 0]} receiveShadow>
      <meshStandardMaterial color={color} roughness={0.7} side={THREE.DoubleSide} />
    </mesh>
  )
}
