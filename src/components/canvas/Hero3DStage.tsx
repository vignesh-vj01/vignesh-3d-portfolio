import React, { useRef, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { Project } from '../../data/projectsData';
import { ProjectVisualPreview } from '../ProjectVisualPreview';
import { Sparkles, Eye, ArrowRight, Play, Film, Layers } from 'lucide-react';

interface Hero3DStageProps {
  projects: Project[];
  activeProject: Project | null;
  onSelectProject: (project: Project) => void;
}

// 3D Floating Particle Ring
function StarfieldRing() {
  const pointsRef = useRef<THREE.Points>(null);
  
  // Create particle positions
  const count = 120;
  const positions = React.useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = (i / count) * Math.PI * 2;
      const radius = 3.6 + (Math.random() - 0.5) * 0.8;
      pos[i * 3] = Math.cos(theta) * radius;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 1.5;
      pos[i * 3 + 2] = Math.sin(theta) * radius;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.15;
      pointsRef.current.rotation.z = Math.sin(state.clock.getElapsedTime() * 0.2) * 0.1;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          itemSize={3}
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#38bdf8"
        transparent
        opacity={0.8}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Sleek 3D Kinetic Holographic Core
function KineticCore() {
  const groupRef = useRef<THREE.Group>(null);
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  const ring3 = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (ring1.current) {
      ring1.current.rotation.x = t * 0.45;
      ring1.current.rotation.y = t * 0.35;
    }
    if (ring2.current) {
      ring2.current.rotation.y = -t * 0.4;
      ring2.current.rotation.z = t * 0.3;
    }
    if (ring3.current) {
      ring3.current.rotation.x = -t * 0.3;
      ring3.current.rotation.z = -t * 0.2;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.8;
      coreRef.current.rotation.x = t * 0.5;
    }
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(t * 1.2) * 0.15;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Outer Cyan Cyber Ring */}
      <mesh ref={ring1}>
        <torusGeometry args={[3.2, 0.045, 16, 100]} />
        <meshStandardMaterial color="#06b6d4" emissive="#0284c7" emissiveIntensity={1} />
      </mesh>

      {/* Mid Purple Neon Ring */}
      <mesh ref={ring2}>
        <torusGeometry args={[2.6, 0.04, 16, 100]} />
        <meshStandardMaterial color="#a855f7" emissive="#7e22ce" emissiveIntensity={1} />
      </mesh>

      {/* Inner Electric Pink Ring */}
      <mesh ref={ring3}>
        <torusGeometry args={[2.0, 0.035, 16, 100]} />
        <meshStandardMaterial color="#ec4899" emissive="#be185d" emissiveIntensity={0.9} />
      </mesh>

      {/* Glowing Polyhedral Core */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.1, 0]} />
        <meshStandardMaterial
          color="#6366f1"
          wireframe
          emissive="#4f46e5"
          emissiveIntensity={0.8}
        />
      </mesh>

      {/* Orbiting Particle Cloud */}
      <StarfieldRing />
    </group>
  );
}

export function Hero3DStage({ projects, activeProject, onSelectProject }: Hero3DStageProps) {
  const current = activeProject || projects[0];
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Handle 3D perspective tilt
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -18;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  return (
    <div 
      className="w-full relative rounded-3xl p-4 sm:p-6 glass-panel border border-indigo-500/30 shadow-2xl overflow-hidden group select-none"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Ambient background 3D Canvas */}
      <div className="absolute inset-0 pointer-events-none opacity-50">
        <Canvas camera={{ position: [0, 0, 7.5], fov: 45 }}>
          <ambientLight intensity={0.8} />
          <pointLight position={[10, 10, 10]} intensity={2.0} color="#06b6d4" />
          <pointLight position={[-10, -10, -5]} intensity={1.8} color="#a855f7" />
          <pointLight position={[0, 5, -5]} intensity={1.2} color="#ec4899" />
          <Suspense fallback={null}>
            <Float speed={2.5} rotationIntensity={0.3} floatIntensity={0.5}>
              <KineticCore />
            </Float>
          </Suspense>
        </Canvas>
      </div>

      {/* Interactive 3D Card Shell with smooth CSS 3D Tilt */}
      <div 
        className="relative z-10 transition-transform duration-200 ease-out"
        style={{
          transform: `perspective(1000px) rotateX(${mousePos.y}deg) rotateY(${mousePos.x}deg)`
        }}
      >
        {/* Device Top Bar */}
        <div className="flex items-center justify-between mb-3 px-2">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
            <span className="text-[11px] font-mono-tech text-cyan-300 ml-2 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>LIVE INTERACTIVE ASSET STAGE</span>
            </span>
          </div>

          <span className="px-2.5 py-0.5 rounded-full bg-indigo-950/80 border border-indigo-500/30 text-[10px] text-indigo-300 font-mono-tech">
            {current.categoryLabel}
          </span>
        </div>

        {/* Live Visual Media Container */}
        <div 
          onClick={() => onSelectProject(current)}
          className="w-full h-[280px] sm:h-[320px] rounded-2xl overflow-hidden cursor-pointer relative shadow-2xl transition-all duration-300 group-hover:border-indigo-400/50"
        >
          <ProjectVisualPreview
            project={current}
            type={current.previewType || 'video-player'}
            title={current.title}
          />

          {/* Hover overlay hint */}
          <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-[2px] flex flex-col items-center justify-center gap-3 p-4 pointer-events-none">
            <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-xl shadow-indigo-600/40 transform scale-90 group-hover:scale-100 transition-transform">
              <Eye className="w-6 h-6" />
            </div>
            <p className="font-heading font-bold text-white text-base text-center">
              Click to Open Full Interactive Case Study
            </p>
            <span className="px-3 py-1 rounded-full bg-cyan-950 border border-cyan-500/30 text-cyan-300 text-xs font-mono-tech">
              {current.highlightStat}
            </span>
          </div>
        </div>

        {/* Project Selector Mini-Pills */}
        <div className="mt-4 pt-3 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-1 sm:pb-0">
            {projects.slice(0, 5).map((p) => (
              <button
                key={p.id}
                onClick={() => onSelectProject(p)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono-tech transition-all shrink-0 ${
                  current.id === p.id
                    ? 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white shadow-md shadow-indigo-500/20 border border-cyan-400/40 font-bold'
                    : 'bg-slate-900/90 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {p.title.split(' ')[0]}
              </button>
            ))}
          </div>

          <button
            onClick={() => onSelectProject(current)}
            className="flex items-center gap-1.5 text-xs text-cyan-300 hover:text-white font-semibold group/btn"
          >
            <span>Explore Case Study</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}
