import React, { useRef, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { ArrowUpRight, ChevronLeft, ChevronRight, Layers } from 'lucide-react';
import { ASSETS } from '../../data/assetsMap';

interface ExhibitionSlide {
  id: string;
  projectId: string;
  title: string;
  category: string;
  frontSrc: string;
  backSrc?: string;
}

const EXHIBITION_SLIDES: ExhibitionSlide[] = [
  {
    id: 'pricechecker',
    projectId: 'pricechecker-ai-zakapps',
    title: 'Pricechecker.ai — Retail Pricing Intelligence',
    category: 'Figma · UI/UX',
    frontSrc: ASSETS.zakapps.poster1,
    backSrc: ASSETS.zakapps.poster2,
  },
  {
    id: 'vizmaya',
    projectId: 'vizmaya-collections-branding',
    title: 'Vīzmaya Collections — Luxury Brand DNA',
    category: 'Brand Identity',
    frontSrc: ASSETS.vizmaya.moodboard,
  },
  {
    id: 'sfl-booth',
    projectId: 'sfl-iam-banner-booth',
    title: 'SFL Worldwide — Exhibition & Carousels',
    category: 'Banners & Social',
    frontSrc: ASSETS.banner.sflBannerMockup,
    backSrc: ASSETS.social.carousel[0],
  },
  {
    id: 'cre',
    projectId: 'cre-luxury-brochure',
    title: 'CRE — Print & Folder Architecture',
    category: 'Print & Folder',
    frontSrc: ASSETS.cre.folderDesign,
    backSrc: ASSETS.cre.photo1,
  },
];

function DualSidedFrame3D({
  frontSrc,
  backSrc,
  mouseX,
  mouseY,
}: {
  frontSrc: string;
  backSrc?: string;
  mouseX: number;
  mouseY: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [frontTex, setFrontTex] = useState<THREE.Texture | null>(null);
  const [backTex, setBackTex] = useState<THREE.Texture | null>(null);
  const [dims, setDims] = useState<[number, number]>([2.8, 1.8]);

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
        const maxH = 2.05;
        const maxW = 3.05;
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

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      groupRef.current.rotation.x = 0;
      groupRef.current.rotation.y = 0;
      groupRef.current.position.y = 0;
      return;
    }
    const t = state.clock.getElapsedTime();
    const targetX = mouseY * 0.14;
    const targetY = mouseX * 0.22 + Math.sin(t * 0.4) * 0.08;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, delta * 3);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, delta * 3);
    groupRef.current.position.y = Math.sin(t * 1.0) * 0.04;
  });

  const [w, h] = dims;

  return (
    <group ref={groupRef}>
      {/* Sleek Metallic Slate Bezel */}
      <RoundedBox args={[w + 0.18, h + 0.18, 0.08]} radius={0.07} smoothness={4}>
        <meshStandardMaterial color="#1E293B" metalness={0.75} roughness={0.25} />
      </RoundedBox>

      {/* Front Artwork Plane */}
      {frontTex && (
        <mesh position={[0, 0, 0.046]}>
          <planeGeometry args={[w, h]} />
          <meshBasicMaterial map={frontTex} toneMapped={false} />
        </mesh>
      )}

      {/* Back Artwork Plane (or Clean Blank Slate Back) */}
      {backTex ? (
        <mesh position={[0, 0, -0.046]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[w, h]} />
          <meshBasicMaterial map={backTex} toneMapped={false} />
        </mesh>
      ) : (
        <mesh position={[0, 0, -0.046]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[w, h]} />
          <meshStandardMaterial color="#0B0F17" roughness={0.6} metalness={0.15} />
        </mesh>
      )}
    </group>
  );
}

interface FloatingCreativeSculptureProps {
  onSelectProjectById?: (id: string) => void;
}

export function FloatingCreativeSculpture({ onSelectProjectById }: FloatingCreativeSculptureProps) {
  const [idx, setIdx] = useState(0);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [webglReady, setWebglReady] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  const active = EXHIBITION_SLIDES[idx];

  useEffect(() => {
    try {
      const c = document.createElement('canvas');
      setWebglReady(!!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl'))));
    } catch {
      setWebglReady(false);
    }
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMouse({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * -2,
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMouse({ x: 0, y: 0 })}
      data-cursor="drag"
      className="w-full relative rounded-3xl overflow-hidden glass-panel p-4 sm:p-5 select-none"
    >
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <span className="w-2 h-2 rounded-full bg-[#38BDF8] shrink-0" />
          <span className="text-xs font-medium text-slate-300 truncate">{active.title}</span>
        </div>
        <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-[11px] font-medium text-[#38BDF8] shrink-0">
          {active.category}
        </span>
      </div>

      {/* Transparent 3D Viewport letting page particle field shine through */}
      <div className="relative w-full h-[310px] sm:h-[360px] lg:h-[390px] my-2 rounded-2xl overflow-hidden bg-[#0B0F17]/30 border border-slate-800/70">
        {webglReady ? (
          <Canvas camera={{ position: [0, 0, 4.3], fov: 40 }} dpr={[1, 2]} gl={{ alpha: true, antialias: true }}>
            <ambientLight intensity={1.05} />
            <directionalLight position={[4, 5, 5]} intensity={1.2} />
            <directionalLight position={[-4, -3, -5]} intensity={0.8} color="#38BDF8" />
            <Suspense fallback={null}>
              <DualSidedFrame3D
                frontSrc={active.frontSrc}
                backSrc={active.backSrc}
                mouseX={mouse.x}
                mouseY={mouse.y}
              />
            </Suspense>
            <OrbitControls enableZoom={false} enablePan={false} />
          </Canvas>
        ) : (
          <img src={active.frontSrc} alt={active.title} className="w-full h-full object-contain p-4" />
        )}

        <button
          onClick={() => setIdx((p) => (p > 0 ? p - 1 : EXHIBITION_SLIDES.length - 1))}
          className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-[#131822]/85 border border-slate-700 text-white hover:bg-[#2563EB] transition-colors cursor-pointer"
          aria-label="Previous project frame"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          onClick={() => setIdx((p) => (p < EXHIBITION_SLIDES.length - 1 ? p + 1 : 0))}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-[#131822]/85 border border-slate-700 text-white hover:bg-[#2563EB] transition-colors cursor-pointer"
          aria-label="Next project frame"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-none text-[11px] text-slate-300">
          <span className="px-2.5 py-1 rounded-full bg-[#0B0F17]/80 backdrop-blur-md border border-slate-700/70">
            Drag 360° (Front & Back Views)
          </span>
          <span className="px-2.5 py-1 rounded-full bg-[#0B0F17]/80 backdrop-blur-md border border-slate-700/70 flex items-center gap-1.5">
            <Layers className="w-3 h-3 text-[#38BDF8]" />
            <span>{idx + 1} / {EXHIBITION_SLIDES.length}</span>
          </span>
        </div>
      </div>

      <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-1.5">
          {EXHIBITION_SLIDES.map((s, i) => (
            <button
              key={s.id}
              onClick={() => setIdx(i)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                idx === i
                  ? 'bg-[#2563EB] text-white'
                  : 'bg-slate-800/70 text-slate-300 hover:bg-slate-800'
              }`}
            >
              0{i + 1}
            </button>
          ))}
        </div>

        {onSelectProjectById && (
          <button
            onClick={() => onSelectProjectById(active.projectId)}
            className="inline-flex items-center gap-1 font-semibold text-[#38BDF8] hover:text-white transition-colors cursor-pointer"
          >
            <span>Open Case Study</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
