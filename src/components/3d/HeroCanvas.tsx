import { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import LaptopModel from './LaptopModel';
import TechOrbiters from './TechOrbiters';

export default function HeroCanvas() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse coordinates to [-1, 1]
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      setMouse({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="w-full h-[480px] lg:h-[620px] relative cursor-grab active:cursor-grabbing">
      <Canvas
        camera={{ position: [0, 0.5, 6.5], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[5, 8, 5]} intensity={1.5} color="#00f0ff" />
        <pointLight position={[-5, -4, -2]} intensity={2} color="#a855f7" />

        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
          <LaptopModel mouse={mouse} />
          <TechOrbiters />
        </Float>
      </Canvas>
    </div>
  );
}
