import React, { useState, useRef } from 'react';
import { ASSETS } from '../data/assetsMap';
import { Play, Pause, Volume2, VolumeX, ArrowUpRight, Film } from 'lucide-react';

interface FeaturedVideoReelProps {
  onSelectProjectById?: (id: string) => void;
}

export function FeaturedVideoReel({ onSelectProjectById }: FeaturedVideoReelProps) {
  const prefersReducedMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [activeVideoIdx, setActiveVideoIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(!prefersReducedMotion);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const featuredReels = [
    {
      id: 'coffee-animation-3d',
      title: '3D Cinematic Coffee Animation',
      category: '3D Simulation & Motion',
      src: ASSETS.videos.coffeeAnimation,
      poster: ASSETS.posters.coffee,
      tag: 'Blender 3D & After Effects',
      desc: 'Photorealistic fluid particle simulation and commercial camera choreography.',
    },
    {
      id: 'miniature-3d-diorama',
      title: '3D Miniature World Commercial',
      category: '3D Design & Diorama',
      src: ASSETS.videos.miniatureTelugu49,
      poster: ASSETS.posters.miniature,
      tag: '3D Diorama & Lighting',
      desc: 'Stylized 3D miniature world commercial with tilt-shift depth and orbital motion.',
    },
    {
      id: 'upgraded-saas-promotions',
      title: 'Enterprise SaaS Product Explainer',
      category: 'Motion Graphics & UI',
      src: ASSETS.videos.saasPromo,
      poster: ASSETS.posters.saas,
      tag: 'SaaS Motion Video',
      desc: 'Enterprise digital workflow explainer with kinetic typography.',
    },
    {
      id: 'sfl-how-to-ship-reel',
      title: 'SFL Worldwide — Global Shipping Reel',
      category: 'Commercial Social Reel',
      src: ASSETS.videos.sflReel,
      poster: ASSETS.videos.sflReelThumb,
      tag: 'Reels & Post-Production',
      desc: 'Vertical social reel explaining international moving & shipping.',
    },
    {
      id: 'ai-3d-commercials',
      title: 'AI 3D Character Consistency Commercial',
      category: 'Generative AI Motion',
      src: ASSETS.videos.ai3DFestival,
      poster: ASSETS.posters.ai3d,
      tag: 'LoRA & ControlNet 3D',
      desc: 'Seed-locked identity preservation across multi-shot commercial ads.',
    },
    {
      id: 'connecto-dating-app-ads',
      title: 'Connecto Mobile App Motion Ad',
      category: 'Performance Video Ad',
      src: ASSETS.videos.datingAppConnecto,
      poster: ASSETS.posters.connecto,
      tag: 'UI Animation · 9:16 Cut',
      desc: 'Dynamic mobile UI simulation and ad storytelling hooks.',
    },
    {
      id: 'cre-luxury-brochure',
      title: 'CRE Real Estate Print & Video Walkthrough',
      category: 'Editorial Motion',
      src: ASSETS.videos.creVideo,
      poster: ASSETS.posters.creVideo,
      tag: 'Luxury Collateral Film',
      desc: 'Tactile luxury folder architecture and brochure showcase film.',
    },
  ];

  const current = featuredReels[activeVideoIdx];

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleSelectVideo = (idx: number) => {
    setActiveVideoIdx(idx);
    setIsPlaying(true);
    if (videoRef.current) {
      videoRef.current.src = featuredReels[idx].src;
      videoRef.current.play().catch(() => {});
    }
  };

  return (
    <section id="motion-reel" className="py-16 md:py-24 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto border-t border-slate-800/80">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-[#38BDF8] text-xs font-semibold w-fit mb-3">
            <Film className="w-3.5 h-3.5" />
            <span>3D MOTION & VIDEO CINEMA</span>
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-[#F8FAFC] tracking-tight">
            Motion Reels & 3D Commercials
          </h2>
        </div>
        <p className="text-slate-400 text-sm md:text-base max-w-md">
          Commercial video editing, 3D fluid simulations, kinetic UI explainers, and high-retention social campaigns.
        </p>
      </div>

      <div className="glass-panel rounded-3xl p-5 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          <div className="lg:col-span-8 rounded-2xl overflow-hidden bg-[#060911] border border-slate-800 relative shadow-2xl flex flex-col">
            <div className="relative w-full h-[280px] sm:h-[380px] lg:h-[430px] bg-[#060911] flex items-center justify-center p-2">
              <video
                ref={videoRef}
                src={current.src}
                poster={current.poster}
                preload="metadata"
                autoPlay={!prefersReducedMotion}
                loop
                muted={isMuted}
                playsInline
                className="max-w-full max-h-full w-auto h-auto object-contain rounded-lg"
              />
            </div>

            {/* Always-Accessible Clean Cinema Control Bar */}
            <div className="px-4 py-3 bg-[#131822] border-t border-slate-800 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-[10px] font-semibold text-[#38BDF8] shrink-0">
                    {current.tag}
                  </span>
                  <h4 className="font-heading font-bold text-xs sm:text-sm text-white truncate">
                    {current.title}
                  </h4>
                </div>
                <p className="text-[11px] text-slate-400 truncate mt-0.5">{current.desc}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={toggleMute}
                  className="p-2 rounded-full bg-[#0B0F17] hover:bg-slate-800 text-slate-200 border border-slate-700 transition-colors cursor-pointer"
                  aria-label={isMuted ? 'Unmute' : 'Mute'}
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <button
                  onClick={togglePlay}
                  className="w-9 h-9 rounded-full bg-[#2563EB] hover:bg-[#3B82F6] text-white flex items-center justify-center shadow-md transition-transform hover:scale-105 cursor-pointer"
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-2.5 max-h-[420px] overflow-y-auto pr-1">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
              Motion Tracks ({featuredReels.length})
            </span>

            {featuredReels.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => handleSelectVideo(idx)}
                className={`w-full p-3.5 rounded-2xl text-left transition-all duration-200 border flex items-start gap-3 cursor-pointer ${
                  activeVideoIdx === idx
                    ? 'bg-[#2563EB] text-white border-[#3B82F6] shadow-[0_6px_20px_rgba(37,99,235,0.3)]'
                    : 'bg-[#0B0F17]/60 hover:bg-slate-800/70 border-slate-800 text-slate-300'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                    activeVideoIdx === idx ? 'bg-white text-[#2563EB]' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </div>

                <div className="flex-1 min-w-0">
                  <span
                    className={`text-[10px] uppercase tracking-wider font-semibold block truncate ${
                      activeVideoIdx === idx ? 'text-blue-100' : 'text-slate-400'
                    }`}
                  >
                    {item.category}
                  </span>
                  <h5 className="text-xs sm:text-sm font-heading font-bold truncate text-white">{item.title}</h5>
                </div>
              </button>
            ))}

            {onSelectProjectById && (
              <button
                onClick={() => onSelectProjectById(current.id)}
                className="mt-2 w-full py-2.5 rounded-full border border-slate-700 hover:border-[#38BDF8] hover:text-[#38BDF8] text-xs font-semibold text-slate-200 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Inspect Full Case Study</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
