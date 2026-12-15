import React, { useRef, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { VIGNESH_SKILLS } from '../../data/projectsData';
import { Cpu, CheckCircle2 } from 'lucide-react';

function OrbitingOrb({
  angle,
  radius,
  color,
  speed,
  reducedMotion,
}: {
  angle: number;
  radius: number;
  color: string;
  speed: number;
  reducedMotion: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = reducedMotion ? angle : state.clock.getElapsedTime() * speed + angle;
    meshRef.current.position.x = Math.cos(t) * radius;
    meshRef.current.position.z = Math.sin(t) * radius;
    meshRef.current.position.y = reducedMotion ? 0 : Math.sin(t * 1.6) * 0.55;
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[0.2, 20, 20]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.85} roughness={0.2} />
    </mesh>
  );
}

function CenterCore({ reducedMotion }: { reducedMotion: boolean }) {
  const globeRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (reducedMotion) return;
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
        <meshStandardMaterial color="#6366F1" wireframe emissive="#6366F1" emissiveIntensity={0.65} />
      </mesh>

      <mesh ref={ringRef} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[2.15, 0.03, 16, 72]} />
        <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={0.75} />
      </mesh>

      <OrbitingOrb angle={0} radius={2.15} color="#2563EB" speed={0.8} reducedMotion={reducedMotion} />
      <OrbitingOrb angle={Math.PI * 0.66} radius={2.45} color="#6366F1" speed={0.65} reducedMotion={reducedMotion} />
      <OrbitingOrb angle={Math.PI * 1.33} radius={1.95} color="#38BDF8" speed={0.95} reducedMotion={reducedMotion} />
    </group>
  );
}

export function FloatingSkills3D() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [webglReady, setWebglReady] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  const categories = ['all', 'UI/UX', 'Graphic', 'Motion', 'Web'];

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);

    try {
      const c = document.createElement('canvas');
      setWebglReady(!!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl'))));
    } catch {
      setWebglReady(false);
    }
    return () => mq.removeEventListener('change', onChange);
  }, []);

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
            <span>INTERACTIVE SKILL MATRIX</span>
          </div>
          <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#F8FAFC]">
            Multidisciplinary Focus Areas
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 bg-[#0B0F17] p-1.5 rounded-full border border-slate-700/70">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              aria-pressed={selectedCategory === cat}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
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
          className="lg:col-span-5 h-[250px] sm:h-[310px] rounded-2xl relative overflow-hidden bg-[#090D16] border border-slate-800 flex items-center justify-center"
        >
          {webglReady ? (
            <Canvas camera={{ position: [0, 0, 5.4], fov: 44 }} dpr={[1, 2]}>
              <ambientLight intensity={0.85} />
              <pointLight position={[8, 8, 8]} intensity={1.4} color="#38BDF8" />
              <pointLight position={[-8, -8, -8]} intensity={1.2} color="#6366F1" />
              <Suspense fallback={null}>
                {reducedMotion ? (
                  <CenterCore reducedMotion />
                ) : (
                  <Float speed={1.5} rotationIntensity={0.15} floatIntensity={0.2}>
                    <CenterCore reducedMotion={false} />
                  </Float>
                )}
              </Suspense>
              <OrbitControls enableZoom={false} enablePan={false} autoRotate={!reducedMotion} autoRotateSpeed={1.2} />
            </Canvas>
          ) : (
            <div className="p-6 text-center space-y-2">
              <Cpu className="w-8 h-8 text-[#38BDF8] mx-auto" />
              <p className="text-xs text-slate-400">UI/UX · Graphic · Motion · Web</p>
            </div>
          )}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[11px] text-slate-300 px-3 py-1 rounded-full bg-[#0B0F17]/80 border border-slate-700 pointer-events-none whitespace-nowrap">
            Drag to rotate 3D core
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {filteredSkills.map((skill, idx) => (
            <div
              key={idx}
              className="bg-[#0B0F17]/75 hover:bg-[#0F1623] p-4 rounded-2xl border border-slate-800 hover:border-[#38BDF8]/50 transition-colors flex flex-col justify-between gap-2.5"
            >
              <div>
                <span className="inline-block px-2 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-[10px] font-semibold text-[#38BDF8] mb-2">
                  {skill.category}
                </span>
                <h4 className="font-semibold text-[#F8FAFC] text-sm leading-snug">{skill.name}</h4>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800/80">
                <span>{skill.detail}</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
