import React from 'react';
import { Palette, Film, Smartphone, Code2, Sparkles, Sliders } from 'lucide-react';
import { InteractiveCard3D } from './common/InteractiveCard3D';

export function AboutSection() {
  const capabilities = [
    {
      title: 'UI/UX & Product Design',
      description: 'User research, wireframing, usability testing, mobile apps, and scalable Figma & Framer prototypes.',
      icon: Smartphone,
      badge: 'Figma · Framer · Adobe XD',
    },
    {
      title: 'Web & Frontend Engineering',
      description: 'Translating design systems into fast, cross-browser responsive web experiences.',
      icon: Code2,
      badge: 'React · Angular · HTML5/CSS3',
    },
    {
      title: '3D Motion & Video Production',
      description: '3D fluid simulations, SaaS explainer videos, kinetic typography, and commercial reels.',
      icon: Film,
      badge: 'Blender 3D · After Effects',
    },
    {
      title: 'Graphic & Brand Systems',
      description: 'Print brochures, exhibition booths, vector logos, and high-CTR social campaign creatives.',
      icon: Palette,
      badge: 'Photoshop · Illustrator',
    },
    {
      title: 'Brand Identity & GenAI Pipelines',
      description: 'Luxury brand DNA moodboards, heritage emblems, and character-consistent AI video ads.',
      icon: Sparkles,
      badge: 'Brand Systems · GenAI 3D',
    },
  ];

  return (
    <section id="about" className="py-16 md:py-24 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto border-t border-slate-800/80">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-[#38BDF8] text-xs font-semibold w-fit">
            <span>ABOUT VIGNESHRAJ S</span>
          </div>

          <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[2.6rem] text-[#F8FAFC] leading-tight tracking-tight">
            UI/UX Designer, Creative Designer, Graphic Designer &amp; 3D Motion Artist
          </h1>

          <div className="space-y-4 text-slate-300 text-base leading-relaxed font-normal">
            <p>
              Multidisciplinary designer with professional experience in <strong className="text-white font-semibold">UI/UX design, graphic design, digital branding, visual communication, web development and motion content creation</strong>.
            </p>
            <p>
              Backed by a <strong className="text-white font-semibold">B.Sc in Computer Science</strong> and hands-on roles across <strong className="text-white font-semibold">CPF Aqua</strong>, <strong className="text-white font-semibold">Moren EdTech</strong>, and <strong className="text-white font-semibold">RURUTEK Pvt Ltd</strong>, I connect thoughtful visual systems with functional code and motion storytelling.
            </p>
          </div>

          <InteractiveCard3D maxTilt={6} className="w-full pt-2">
            <div className="p-6 rounded-2xl glass-panel space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-400 pb-2.5 border-b border-slate-800">
                <span className="font-semibold text-white flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-[#38BDF8]" />
                  <span>Studio Color & Type System</span>
                </span>
                <span className="text-[#38BDF8] font-mono text-[11px]">Design Tokens</span>
              </div>

              <div className="grid grid-cols-4 gap-2">
                <div className="p-2 rounded-xl bg-[#0B0F17] border border-slate-700 text-slate-200 text-[10px] text-center font-mono">
                  #0B0F17
                </div>
                <div className="p-2 rounded-xl bg-[#2563EB] text-white font-semibold text-[10px] text-center font-mono">
                  #2563EB
                </div>
                <div className="p-2 rounded-xl bg-[#6366F1] text-white font-semibold text-[10px] text-center font-mono">
                  #6366F1
                </div>
                <div className="p-2 rounded-xl bg-[#38BDF8] text-[#0B0F17] font-semibold text-[10px] text-center font-mono">
                  #38BDF8
                </div>
              </div>

              <div className="bg-[#0B0F17]/70 p-3.5 rounded-xl border border-slate-800 space-y-1">
                <div className="flex justify-between items-center text-[11px] text-slate-400">
                  <span>Typography Pairing</span>
                  <span className="text-[#38BDF8]">Plus Jakarta Sans · Inter</span>
                </div>
                <p className="font-heading font-bold text-sm text-white truncate">
                  Visual Clarity & Spatial Hierarchy
                </p>
              </div>
            </div>
          </InteractiveCard3D>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {capabilities.map((cap, idx) => {
            const Icon = cap.icon;
            return (
              <div
                key={idx}
                className={`p-6 rounded-2xl studio-card flex flex-col justify-between gap-4 ${
                  idx === capabilities.length - 1 ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-xl bg-[#2563EB]/15 border border-[#2563EB]/30 flex items-center justify-center text-[#38BDF8]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-medium text-slate-300 bg-[#0B0F17] px-2.5 py-1 rounded-full border border-slate-700/70">
                    {cap.badge}
                  </span>
                </div>

                <div>
                  <h3 className="font-heading font-bold text-base text-[#F8FAFC]">{cap.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mt-1.5">{cap.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
