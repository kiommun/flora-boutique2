import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

// Процедурная роза: кольца лепестков, каждое следующее раскрыто сильнее
function Rose({ pos, color, scale = 1 }: { pos: [number, number, number]; color: string; scale?: number }) {
  const petals = useMemo(() => {
    const out: { r: number; a: number; tilt: number; s: number }[] = []
    for (let ring = 0; ring < 4; ring++) for (let k = 0; k < 4 + ring * 2; k++)
      out.push({ r: 0.06 + ring * 0.07, a: (k / (4 + ring * 2)) * Math.PI * 2 + ring, tilt: 0.15 + ring * 0.3, s: 0.2 + ring * 0.07 })
    return out
  }, [])
  return (
    <group position={pos} scale={scale}>
      {petals.map((p, i) => (
        <mesh key={i} position={[Math.cos(p.a) * p.r, 0.12 - p.tilt * 0.05, Math.sin(p.a) * p.r]} rotation={[p.tilt * Math.sin(p.a), -p.a, p.tilt * Math.cos(p.a) * -1]} scale={[p.s, p.s * 1.1, 0.35 * p.s]}>
          <sphereGeometry args={[1, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
          <meshStandardMaterial color={color} roughness={0.6} side={THREE.DoubleSide} />
        </mesh>
      ))}
      <mesh position={[0, -0.9, 0]}><cylinderGeometry args={[0.02, 0.025, 1.8, 6]} /><meshStandardMaterial color="#6b8a5e" /></mesh>
    </group>
  )
}
function Bouquet() {
  const g = useRef<THREE.Group>(null)
  useFrame(({ pointer }) => { if (!g.current) return; g.current.rotation.y += (pointer.x * 0.6 - g.current.rotation.y) * 0.05; g.current.rotation.x += (-pointer.y * 0.25 - g.current.rotation.x) * 0.05 })
  const roses: [number, number, number, string, number][] = [[0, 0.35, 0, '#D97A96', 1.3], [-0.45, 0.1, 0.1, '#FCEEF2', 1.1], [0.45, 0.1, 0, '#e9a3b8', 1.1], [-0.2, -0.1, 0.4, '#C8A27C', 0.9], [0.25, -0.05, 0.4, '#FCEEF2', 0.95]]
  return (
    <group ref={g} position={[0, -0.2, 0]}>
      {roses.map((r, i) => <Rose key={i} pos={[r[0], r[1], r[2]]} color={r[3]} scale={r[4]} />)}
      <mesh position={[0, -1.1, 0]}><coneGeometry args={[0.9, 1.4, 20, 1, true]} /><meshStandardMaterial color="#FCEEF2" side={THREE.DoubleSide} roughness={0.9} /></mesh>
    </group>
  )
}
function FallingPetals({ n }: { n: number }) {
  const ref = useRef<THREE.InstancedMesh>(null)
  const d = useMemo(() => Array.from({ length: n }, () => ({ x: (Math.random() - 0.5) * 8, y: Math.random() * 6 - 3, z: (Math.random() - 0.5) * 4 - 1, s: 0.8 + Math.random(), ph: Math.random() * 6 })), [n])
  const o = useMemo(() => new THREE.Object3D(), [])
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    d.forEach((p, i) => { const y = ((p.y - t * 0.25 * p.s + 3) % 6 + 6) % 6 - 3; o.position.set(p.x + Math.sin(t * 0.6 + p.ph) * 0.4, y, p.z); o.rotation.set(t * p.s, t * 0.5 + p.ph, t * 0.3); o.scale.setScalar(0.09 * p.s); o.updateMatrix(); ref.current!.setMatrixAt(i, o.matrix) })
    ref.current!.instanceMatrix.needsUpdate = true
  })
  return <instancedMesh ref={ref} args={[undefined, undefined, n]}><sphereGeometry args={[1, 8, 6]} /><meshStandardMaterial color="#D97A96" transparent opacity={0.8} /></instancedMesh>
}
const webgl = () => { try { return !!document.createElement('canvas').getContext('webgl') } catch { return false } }
export default function Hero3D() {
  const weak = typeof navigator !== 'undefined' && ((navigator.hardwareConcurrency || 4) <= 4 || window.innerWidth < 768)
  if (!webgl()) return <div className="absolute inset-0 bg-gradient-to-br from-blush via-milk to-blush" /> // fallback
  return (
    <Canvas dpr={weak ? 1 : [1, 1.75]} camera={{ position: [0, 0, 5], fov: 40 }} gl={{ antialias: !weak, powerPreference: 'high-performance' }} className="!absolute inset-0">
      <ambientLight intensity={0.9} /><directionalLight position={[3, 4, 4]} intensity={1.4} />
      <Float speed={1.5} floatIntensity={0.4}><Bouquet /></Float>
      <FallingPetals n={weak ? 14 : 36} />
    </Canvas>
  )
}
