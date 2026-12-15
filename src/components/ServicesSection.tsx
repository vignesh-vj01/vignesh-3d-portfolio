import { Layout, Smartphone, Code2, Presentation, Palette, Sparkles, CheckCircle, Component, Layers } from 'lucide-react';
import { FloatingSkills3D } from './canvas/FloatingSkills3D';

const SERVICES = [
  {
    icon: Layout,
    title: 'UI / UX Design & Prototyping',
    description: 'User-centered web and mobile app interfaces, user flows, wireframing, usability testing, and interactive Figma prototypes.',
    color: 'from-cyan-500 to-blue-500',
    borderColor: 'border-cyan-500/30'
  },
  {
    icon: Component,
    title: 'Scalable Design Systems',
    description: 'Component libraries, design tokens, responsive typography rules, and detailed interaction specs for seamless developer handoff.',
    color: 'from-purple-500 to-indigo-500',
    borderColor: 'border-purple-500/30'
  },
  {
    icon: Code2,
    title: 'Frontend UI Development',
    description: 'Responsive, accessible, and high-performance interfaces built using HTML5, CSS3, JavaScript, and modern React.',
    color: 'from-indigo-500 to-cyan-500',
    borderColor: 'border-indigo-500/30'
  },
  {
    icon: Smartphone,
    title: 'Mobile App & Responsive Web',
    description: 'Pixel-perfect mobile application layouts across iOS and Android viewports with smooth touch interactions and gestures.',
    color: 'from-pink-500 to-rose-500',
    borderColor: 'border-pink-500/30'
  },
  {
    icon: Presentation,
    title: 'Conference Decks & Presentations',
    description: 'Executive pitch decks, 80+ slide conference presentations, infographics, and data visualizations for international summits.',
    color: 'from-amber-500 to-orange-500',
    borderColor: 'border-amber-500/30'
  },
  {
    icon: Palette,
    title: 'Brand Identity & Marketing Creatives',
    description: 'High-conversion marketing creatives, landing page graphics, social posters, logo design, and 3D packaging visuals.',
    color: 'from-emerald-500 to-teal-500',
    borderColor: 'border-emerald-500/30'
  }
];

export function ServicesSection() {
  return (
    <section id="services" className="py-16 md:py-24 px-4 md:px-8 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col items-center text-center gap-4 mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-300 text-xs font-mono-tech shadow-lg">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>CREATIVE SERVICES & CAPABILITIES</span>
        </div>
        <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white">
          Multi-Disciplinary <span className="gradient-text-primary">Design Solutions</span>
        </h2>
        <p className="text-slate-400 text-sm md:text-base max-w-2xl">
          End-to-end creative direction, video editing, branding, and digital asset engineering tailored for modern brands.
        </p>
      </div>

      {/* Grid of Services */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {SERVICES.map((srv, idx) => {
          const Icon = srv.icon;
          return (
            <div
              key={idx}
              className={`glass-card glass-card-hover rounded-3xl p-6 border ${srv.borderColor} flex flex-col justify-between gap-6 relative overflow-hidden`}
            >
              <div className="flex flex-col gap-4">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${srv.color} p-0.5 shadow-lg`}>
                  <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <h3 className="font-heading font-bold text-xl text-white">
                  {srv.title}
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  {srv.description}
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono-tech text-slate-300 pt-2 border-t border-slate-800">
                <CheckCircle className="w-4 h-4 text-cyan-400" />
                <span>Available for Commission</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* 3D Skills Matrix Component */}
      <FloatingSkills3D />

    </section>
  );
}
