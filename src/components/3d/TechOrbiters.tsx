import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

const ORBITING_ITEMS = [
  { name: 'React', color: '#00f0ff', radius: 2.8, speed: 0.6, yOffset: 0.4 },
  { name: 'C++', color: '#a855f7', radius: 3.4, speed: -0.5, yOffset: -0.3 },
  { name: 'Python', color: '#38bdf8', radius: 2.5, speed: 0.8, yOffset: 0.8 },
  { name: 'FastAPI', color: '#00f0ff', radius: 3.8, speed: -0.4, yOffset: -0.7 },
  { name: 'Node.js', color: '#22c55e', radius: 3.1, speed: 0.7, yOffset: 0.2 },
  { name: 'Linux', color: '#eab308', radius: 2.6, speed: -0.9, yOffset: -0.4 }
];

function OrbiterItem({ item }: { item: typeof ORBITING_ITEMS[0] }) {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime() * item.speed;
    meshRef.current.position.x = Math.cos(t) * item.radius;
    meshRef.current.position.z = Math.sin(t) * item.radius;
    meshRef.current.position.y = item.yOffset + Math.sin(t * 2) * 0.25;
    meshRef.current.rotation.y = t * 2;
  });

  return (
    <mesh ref={meshRef}>
      <octahedronGeometry args={[0.22]} />
      <meshStandardMaterial
        color={item.color}
        emissive={item.color}
        emissiveIntensity={0.6}
        roughness={0.1}
      />
      <Html distanceFactor={8} position={[0, 0.4, 0]} center className="pointer-events-none">
        <div className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold text-white bg-slate-950/80 border border-[#00f0ff]/40 backdrop-blur-md shadow-lg shadow-cyan-500/20 whitespace-nowrap">
          {item.name}
        </div>
      </Html>
    </mesh>
  );
}

export default function TechOrbiters() {
  return (
    <group position={[0, 0, 0]}>
      {ORBITING_ITEMS.map((item, idx) => (
        <OrbiterItem key={idx} item={item} />
      ))}
    </group>
  );
}
