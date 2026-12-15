import React, { useRef, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { Sparkles, Eye, Layers } from 'lucide-react';
import { ASSETS } from '../data/assetsMap';

interface PortfolioExhibit {
  id: string;
  projectId: string;
  label: string;
  category: string;
  description: string;
  frontSrc: string;
  backSrc?: string;
}

const EXHIBITS: PortfolioExhibit[] = [
  {
    id: 'pricechecker',
    projectId: 'pricechecker-ai-zakapps',
    label: 'Pricechecker.ai UI',
    category: 'Figma · UI/UX & SaaS',
    description: 'AI-powered retail price comparison interface (Dark front / Light back).',
    frontSrc: ASSETS.zakapps.poster1,
    backSrc: ASSETS.zakapps.poster2,
  },
  {
    id: 'vizmaya',
    projectId: 'vizmaya-collections-branding',
    label: 'Vīzmaya Brand DNA',
    category: 'Brand Identity',
    description: 'Storefront & packaging moodboard (Front) · Clean slate (Back).',
    frontSrc: ASSETS.vizmaya.moodboard,
  },
  {
    id: 'sfl-booth',
    projectId: 'sfl-iam-banner-booth',
    label: 'SFL IAM Exhibition',
    category: 'Banners & Carousels',
    description: 'Trade show exhibition banner (Front) & social carousel (Back).',
    frontSrc: ASSETS.banner.sflBannerMockup,
    backSrc: ASSETS.social.carousel[0],
  },
  {
    id: 'cre-folder',
    projectId: 'cre-luxury-brochure',
    label: 'CRE Print Folder',
    category: 'Print & Folder',
    description: 'Die-cut folder layout (Front) & physical printed fold view (Back).',
    frontSrc: ASSETS.cre.folderDesign,
    backSrc: ASSETS.cre.photo1,
  },
];

function DualExhibitFrame3D({ frontSrc, backSrc }: { frontSrc: string; backSrc?: string }) {
  const frameRef = useRef<THREE.Group>(null);
  const [frontTex, setFrontTex] = useState<THREE.Texture | null>(null);
  const [backTex, setBackTex] = useState<THREE.Texture | null>(null);
  const [dims, setDims] = useState<[number, number]>([2.8, 1.85]);

  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();
    loader.load(frontSrc, (tex) => {
      if (!active) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
      const img = tex.image as HTMLImageElement | undefined;
      if (img && img.width && img.height) {
        const aspect = img.width / img.height;
        const maxH = 2.15;
        const maxW = 3.2;
        let w = maxH * aspect;
        let h = maxH;
        if (w > maxW) {
          w = maxW;
          h = maxW / aspect;
        }
        setDims([w, h]);
      }
      setFrontTex(tex);
    });
    if (backSrc) {
      loader.load(backSrc, (tex) => {
        if (!active) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 8;
        setBackTex(tex);
      });
    } else {
      setBackTex(null);
    }
    return () => {
      active = false;
    };
  }, [frontSrc, backSrc]);

  useFrame((state) => {
    if (!frameRef.current) return;
    const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) {
      frameRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 1.0) * 0.04;
    }
  });

  const [w, h] = dims;

  return (
    <group ref={frameRef}>
      <RoundedBox args={[w + 0.2, h + 0.2, 0.09]} radius={0.07} smoothness={4}>
        <meshStandardMaterial color="#1E293B" metalness={0.72} roughness={0.25} />
      </RoundedBox>
      {frontTex && (
        <mesh position={[0, 0, 0.05]}>
          <planeGeometry args={[w, h]} />
          <meshBasicMaterial map={frontTex} toneMapped={false} />
        </mesh>
      )}
      {backTex ? (
        <mesh position={[0, 0, -0.05]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[w, h]} />
          <meshBasicMaterial map={backTex} toneMapped={false} />
        </mesh>
      ) : (
        <mesh position={[0, 0, -0.05]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[w, h]} />
          <meshStandardMaterial color="#0B0F17" roughness={0.6} metalness={0.15} />
        </mesh>
      )}
    </group>
  );
}

interface Design3DStudioProps {
  onSelectProjectById?: (id: string) => void;
}

export function Design3DStudio({ onSelectProjectById }: Design3DStudioProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [webglReady, setWebglReady] = useState(true);

  const active = EXHIBITS[selectedIdx];

  useEffect(() => {
    try {
      const c = document.createElement('canvas');
      setWebglReady(!!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl'))));
    } catch {
      setWebglReady(false);
    }
  }, []);

  return (
    <section id="3d-studio" className="py-16 md:py-24 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto border-t border-slate-800/80">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-[#38BDF8] text-xs font-semibold w-fit mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>3D PORTFOLIO EXHIBITION</span>
          </div>
          <h1 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-[#F8FAFC] tracking-tight">
            Interactive 3D Work Showcase
          </h1>
        </div>

        <p className="text-slate-400 text-sm md:text-base max-w-md">
          Drag to orbit 360° around dual-sided 3D exhibition frames — both front and back display real client visuals over the live spatial background.
        </p>
      </div>

      <div className="glass-panel rounded-3xl p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Transparent WebGL background so the page particle field stays visible behind the 3D frame */}
        <div
          data-cursor="drag"
          className="lg:col-span-7 h-[380px] sm:h-[450px] rounded-2xl relative overflow-hidden bg-[#0B0F17]/30 border border-slate-800/80"
        >
          {webglReady ? (
            <Canvas camera={{ position: [0, 0, 4.4], fov: 40 }} dpr={[1, 2]} gl={{ alpha: true, antialias: true }}>
              <ambientLight intensity={1.05} />
              <directionalLight position={[4, 5, 5]} intensity={1.2} />
              <directionalLight position={[-4, -3, -5]} intensity={0.8} color="#38BDF8" />
              <Suspense fallback={null}>
                <DualExhibitFrame3D frontSrc={active.frontSrc} backSrc={active.backSrc} />
              </Suspense>
              <OrbitControls enableZoom={false} enablePan={false} />
            </Canvas>
          ) : (
            <img src={active.frontSrc} alt={active.label} className="w-full h-full object-contain p-4" />
          )}

          <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none">
            <span className="px-3 py-1 rounded-full bg-[#0B0F17]/80 backdrop-blur-md border border-slate-700/70 text-[11px] font-semibold text-[#38BDF8]">
              {active.category}
            </span>
            <span className="px-3 py-1 rounded-full bg-[#0B0F17]/80 backdrop-blur-md border border-slate-700/70 text-[11px] text-slate-300">
              Drag 360° (Front & Back)
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-5">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#38BDF8] block mb-2.5">
              Select Project Frame
            </span>
            <div className="grid grid-cols-1 gap-2.5">
              {EXHIBITS.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedIdx(idx)}
                  className={`p-3.5 rounded-2xl text-left border transition-all cursor-pointer flex items-center gap-3 ${
                    selectedIdx === idx
                      ? 'bg-[#2563EB]/15 border-[#38BDF8] text-white shadow-sm'
                      : 'bg-[#0B0F17]/60 border-slate-800 text-slate-300 hover:bg-slate-800/50 hover:text-white'
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      selectedIdx === idx ? 'bg-[#2563EB] text-white' : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    <Layers className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-heading font-semibold text-xs sm:text-sm text-white">{item.label}</div>
                    <div className="text-[11px] text-slate-400 truncate">{item.description}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {onSelectProjectById && (
            <button
              onClick={() => onSelectProjectById(active.projectId)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#2563EB] hover:bg-[#3B82F6] text-white text-xs font-semibold transition-all cursor-pointer shadow-sm"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Open Full Case Study</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
