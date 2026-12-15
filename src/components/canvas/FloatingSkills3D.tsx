import React, { useRef, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { VIGNESH_SKILLS } from '../../data/projectsData';
import { Cpu, CheckCircle2 } from 'lucide-react';

function OrbitingOrb({ angle, radius, color, speed }: { angle: number; radius: number; color: string; speed: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime() * speed + angle;
    meshRef.current.position.x = Math.cos(t) * radius;
    meshRef.current.position.z = Math.sin(t) * radius;
    meshRef.current.position.y = Math.sin(t * 1.6) * 0.55;
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[0.2, 20, 20]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.95} roughness={0.15} />
    </mesh>
  );
}

function CenterCore() {
  const globeRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (globeRef.current) {
      globeRef.current.rotation.y = t * 0.2;
      globeRef.current.rotation.x = Math.sin(t * 0.15) * 0.12;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = -t * 0.25;
    }
  });

  return (
    <group>
      <mesh ref={globeRef}>
        <icosahedronGeometry args={[1.3, 1]} />
        <meshStandardMaterial color="#6366F1" wireframe emissive="#6366F1" emissiveIntensity={0.7} />
      </mesh>

      <mesh ref={ringRef} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[2.15, 0.03, 16, 72]} />
        <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={0.85} />
      </mesh>

      <OrbitingOrb angle={0} radius={2.15} color="#2563EB" speed={0.85} />
      <OrbitingOrb angle={Math.PI * 0.66} radius={2.45} color="#6366F1" speed={0.65} />
      <OrbitingOrb angle={Math.PI * 1.33} radius={1.95} color="#38BDF8" speed={1.0} />
    </group>
  );
}

export function FloatingSkills3D() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const categories = ['all', 'UI/UX', 'Web', 'Graphic', 'Motion'];

  const filteredSkills =
    selectedCategory === 'all'
      ? VIGNESH_SKILLS
      : VIGNESH_SKILLS.filter((s) => s.category === selectedCategory);

  return (
    <div className="w-full relative rounded-3xl glass-panel p-6 md:p-8 overflow-hidden">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-[#38BDF8] text-xs font-semibold mb-1.5">
            <Cpu className="w-3.5 h-3.5" />
            <span>3D INTERACTIVE SKILL MATRIX</span>
          </div>
          <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#F8FAFC]">
            Core Multidisciplinary Proficiencies
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 bg-[#0B0F17] p-1.5 rounded-full border border-slate-700/70">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#2563EB] text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {cat === 'all' ? 'All' : cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div
          data-cursor="drag"
          className="lg:col-span-5 h-[250px] sm:h-[310px] rounded-2xl relative overflow-hidden bg-[#090D16] border border-slate-800"
        >
          <Canvas camera={{ position: [0, 0, 5.4], fov: 44 }} dpr={[1, 2]}>
            <ambientLight intensity={0.8} />
            <pointLight position={[8, 8, 8]} intensity={1.5} color="#38BDF8" />
            <pointLight position={[-8, -8, -8]} intensity={1.3} color="#6366F1" />
            <Suspense fallback={null}>
              <Float speed={2} rotationIntensity={0.2} floatIntensity={0.3}>
                <CenterCore />
              </Float>
            </Suspense>
            <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1.4} />
          </Canvas>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[11px] text-slate-300 px-3 py-1 rounded-full bg-[#0B0F17]/80 border border-slate-700 pointer-events-none">
            Drag to rotate 3D core
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {filteredSkills.map((skill, idx) => (
            <div
              key={idx}
              className="bg-[#0B0F17]/70 hover:bg-[#0F1623] p-4 rounded-2xl border border-slate-800 hover:border-[#38BDF8]/50 transition-all flex flex-col justify-between gap-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-[#F8FAFC] text-xs sm:text-sm truncate">{skill.name}</span>
                <span className="text-xs font-mono font-bold text-[#38BDF8]">{skill.level}%</span>
              </div>

              <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800">
                <div
                  className="bg-gradient-to-r from-[#2563EB] via-[#6366F1] to-[#38BDF8] h-full rounded-full transition-all duration-700"
                  style={{ width: `${skill.level}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-400">
                <span className="px-2 py-0.5 rounded-full bg-slate-900 border border-slate-800">{skill.category}</span>
                <span className="flex items-center gap-1 text-[#38BDF8]">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Production Proven</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
