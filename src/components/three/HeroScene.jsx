import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

function FloatingSphere({ position, scale, color, speed, distort }) {
  const meshRef = useRef()
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * speed * 0.3
    }
  })
  return (
    <Float speed={speed} rotationIntensity={0.4} floatIntensity={1.5}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <sphereGeometry args={[1, 64, 64]} />
        <MeshDistortMaterial
          color={color}
          distort={distort}
          speed={2}
          roughness={0.1}
          metalness={0.3}
          transparent
          opacity={0.7}
        />
      </mesh>
    </Float>
  )
}

function ParticleField() {
  const count = 200
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 20
      arr[i * 3 + 1] = (Math.random() - 0.5) * 20
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10
    }
    return arr
  }, [])

  const pointsRef = useRef()
  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.06} color="#c4a55a" transparent opacity={0.6} sizeAttenuation />
    </points>
  )
}

function RingDecoration() {
  const ref = useRef()
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.3
      ref.current.rotation.z = state.clock.elapsedTime * 0.1
    }
  })
  return (
    <mesh ref={ref} position={[3, -1, -2]}>
      <torusGeometry args={[1.8, 0.05, 16, 80]} />
      <meshStandardMaterial color="#c4a55a" metalness={0.8} roughness={0.2} transparent opacity={0.5} />
    </mesh>
  )
}

export function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 60 }} dpr={[1, 1.5]}>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1} color="#fff8e7" />
      <pointLight position={[-5, -3, 0]} intensity={0.8} color="#1e3a5f" />

      <FloatingSphere position={[-3, 1, -2]} scale={1.6} color="#1e3a5f" speed={1.2} distort={0.35} />
      <FloatingSphere position={[3.5, -0.5, -3]} scale={1.2} color="#c4a55a" speed={0.8} distort={0.25} />
      <FloatingSphere position={[0, 2.5, -4]} scale={0.8} color="#2a5298" speed={1.5} distort={0.4} />
      <FloatingSphere position={[-2, -2, -1]} scale={0.6} color="#c4a55a" speed={1.8} distort={0.5} />

      <RingDecoration />
      <ParticleField />
    </Canvas>
  )
}
