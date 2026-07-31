import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

export default function LaptopModel({ mouse }: { mouse: { x: number; y: number } }) {
  const groupRef = useRef<THREE.Group>(null!);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    
    // Smooth rotation based on mouse movement + continuous subtle floating
    const targetX = mouse.y * 0.35 + Math.sin(t * 0.8) * 0.05;
    const targetY = mouse.x * 0.45 + Math.cos(t * 0.6) * 0.08;

    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.08);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.08);
    groupRef.current.position.y = Math.sin(t * 1.5) * 0.15;
  });

  return (
    <group ref={groupRef} position={[0, -0.2, 0]} scale={[1.15, 1.15, 1.15]}>
      {/* LAPTOP BASE / KEYBOARD SECTION */}
      <mesh position={[0, -0.05, 0.2]}>
        <boxGeometry args={[3.4, 0.12, 2.2]} />
        <meshStandardMaterial color="#0f1016" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Keyboard Recess */}
      <mesh position={[0, 0.015, 0.1]}>
        <boxGeometry args={[3.0, 0.01, 1.3]} />
        <meshStandardMaterial color="#050508" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Keycaps Array Grid representation */}
      <mesh position={[0, 0.025, 0.1]}>
        <boxGeometry args={[2.9, 0.01, 1.2]} />
        <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={0.25} wireframe />
      </mesh>

      {/* Trackpad */}
      <mesh position={[0, 0.015, 0.95]}>
        <boxGeometry args={[0.9, 0.01, 0.55]} />
        <meshStandardMaterial color="#1a1c29" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* LAPTOP SCREEN LID */}
      <group position={[0, 0.01, -0.85]} rotation={[-0.2, 0, 0]}>
        {/* Outer Lid Frame */}
        <mesh position={[0, 1.1, 0]}>
          <boxGeometry args={[3.4, 2.1, 0.08]} />
          <meshStandardMaterial color="#0d0e15" metalness={0.85} roughness={0.15} />
        </mesh>

        {/* Screen Bezel Glass */}
        <mesh position={[0, 1.1, 0.045]}>
          <boxGeometry args={[3.2, 1.9, 0.01]} />
          <meshStandardMaterial color="#020305" roughness={0.05} />
        </mesh>

        {/* Glowing Screen Content */}
        <mesh position={[0, 1.1, 0.055]}>
          <planeGeometry args={[3.05, 1.75]} />
          <meshBasicMaterial color="#050814" />
        </mesh>

        {/* Embedded HTML Code Editor Interface inside 3D Screen */}
        <Html
          transform
          wrapperClass="laptop-screen"
          position={[0, 1.1, 0.06]}
          distanceFactor={1.5}
          scale={[0.18, 0.18, 0.18]}
        >
          <div className="w-[830px] h-[480px] bg-[#070913]/95 border border-[#00f0ff]/30 rounded-lg p-5 font-mono text-xs text-slate-200 shadow-2xl flex flex-col justify-between overflow-hidden select-none">
            {/* Window Bar */}
            <div className="flex items-center justify-between pb-3 border-b border-[#00f0ff]/20">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                <span className="text-[#00f0ff] font-semibold text-xs ml-3">aadhi_portfolio.ts — CyberEngine 2035</span>
              </div>
              <div className="flex items-center gap-2 text-[10px] text-purple-400 font-semibold bg-purple-950/60 px-2 py-0.5 rounded border border-purple-500/30">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-ping"></span>
                ONLINE 60FPS
              </div>
            </div>

            {/* Simulated Code Lines */}
            <div className="py-4 space-y-1.5 text-slate-300 leading-relaxed overflow-hidden">
              <p className="text-slate-500">// Initialize Developer Matrix</p>
              <p><span className="text-purple-400">const</span> developer = <span className="text-cyan-300">&#123;</span></p>
              <p className="pl-4">name: <span className="text-emerald-300">'Aadhi Raj J'</span>,</p>
              <p className="pl-4">degree: <span className="text-emerald-300">'B.E Computer Science Engineering'</span>,</p>
              <p className="pl-4">coreTech: [<span className="text-cyan-300">'React'</span>, <span className="text-cyan-300">'C++'</span>, <span className="text-cyan-300">'Python'</span>, <span className="text-cyan-300">'FastAPI'</span>, <span className="text-cyan-300">'Tailwind'</span>],</p>
              <p className="pl-4">status: <span className="text-yellow-300">'Building Next-Gen Systems'</span>,</p>
              <p className="pl-4">passion: <span className="text-emerald-300">'Solving Real-World Problems'</span></p>
              <p className="text-cyan-300">&#125;</p>
              <br />
              <p className="text-[#00f0ff] animate-pulse">
                &gt; AADHI.executeCompilation() <span className="text-emerald-400">✓ SUCCESS (0.02ms)</span>
              </p>
            </div>

            {/* Bottom Status bar */}
            <div className="pt-2 border-t border-slate-800 flex justify-between text-[11px] text-slate-400">
              <span className="text-[#00f0ff]">UTF-8 | TypeScript</span>
              <span className="text-purple-400">Ready for Engineering Roles</span>
            </div>
          </div>
        </Html>

        {/* Outer Glow Outline */}
        <pointLight position={[0, 1.1, 0.5]} intensity={1.5} distance={3} color="#00f0ff" />
      </group>
    </group>
  );
}
