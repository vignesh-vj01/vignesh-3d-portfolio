import React from 'react';
import { ASSETS } from '../data/assetsMap';
import { ShieldCheck } from 'lucide-react';
import { InteractiveCard3D } from './common/InteractiveCard3D';
import { Link } from '../context/RouterContext';

export function BrandLogosMarquee() {
  const clientWorks = [
    {
      name: 'Vīzmaya Collections',
      category: 'Luxury Heritage Jewelry',
      deliverables: 'Brand DNA Moodboard · Retail Packaging · Stationery Suite',
      thumbnail: ASSETS.vizmaya.moodboard,
    },
    {
      name: 'ZakApps / Pricechecker.ai',
      category: 'Retail SaaS & AI Pricing',
      deliverables: 'Figma UX Assessment · Product Posters · LinkedIn Carousels',
      thumbnail: ASSETS.zakapps.poster1,
    },
    {
      name: 'SFL Worldwide',
      category: 'Global Logistics & Moving',
      deliverables: 'Brand Identity · Social Reels · Carousels · IAM 2026 Booth',
      thumbnail: ASSETS.banner.sflBannerMockup,
      logo: ASSETS.logos.find((l) => l.name === 'SFL Worldwide')?.src,
    },
    {
      name: 'Vacaville & Georgia Dental',
      category: 'US Healthcare & Dentistry',
      deliverables: 'Social Ad Suites · Multi-Platform Story Creatives',
      thumbnail: ASSETS.feeds.dentalGeorgia1,
      logo: ASSETS.logos.find((l) => l.name === 'Santa Clara Family Dental')?.src,
    },
    {
      name: 'CRE & Robinson Homes',
      category: 'Luxury Real Estate',
      deliverables: 'Monograph Pitch Deck · Die-Cut Brochure & Video',
      thumbnail: ASSETS.cre.folderDesign,
      logo: ASSETS.logos.find((l) => l.name === 'Robinson Homes')?.src,
    },
    {
      name: 'Lowfare Travel',
      category: 'Aviation & Global Travel',
      deliverables: 'High-CTR Display Banners · Digital Campaign Creatives',
      thumbnail: ASSETS.feeds.lowfareTravelBanner,
    },
  ];

  return (
    <section id="clients" className="py-16 md:py-24 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto border-t border-slate-800/80">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-[#38BDF8] text-xs font-semibold w-fit mb-3">
            <span>CLIENT & FREELANCE BRANDS</span>
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-[#F8FAFC] tracking-tight">
            Brands & Clients I’ve Built For
          </h2>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <ShieldCheck className="w-4 h-4 text-[#38BDF8]" />
          <span>Production deliverables across SaaS, Luxury, Logistics & Healthcare</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {clientWorks.map((client, idx) => (
          <InteractiveCard3D key={idx} maxTilt={5} className="h-full">
            <div className="group studio-card rounded-2xl overflow-hidden flex flex-col h-full">
              <div className="relative h-52 overflow-hidden bg-[#090D16] border-b border-slate-800 p-2.5 flex items-center justify-center">
                <img
                  src={client.thumbnail}
                  alt={client.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain rounded-lg transition-transform duration-500 group-hover:scale-[1.03]"
                />

                {client.logo && (
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-2.5 py-1.5 rounded-xl border border-slate-200 shadow-md flex items-center justify-center max-h-9">
                    <img src={client.logo} alt="" loading="lazy" decoding="async" className="max-h-6 max-w-[96px] object-contain" />
                  </div>
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <span className="text-[11px] font-semibold text-[#38BDF8] uppercase tracking-wider block">
                    {client.category}
                  </span>
                  <h3 className="font-heading font-bold text-lg text-[#F8FAFC] mt-0.5">{client.name}</h3>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1.5 leading-relaxed">{client.deliverables}</p>
                </div>

                <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                  <span>Commercial Delivery</span>
                  <Link to="/work" className="font-semibold text-[#38BDF8] hover:underline">
                    Explore Case Study →
                  </Link>
                </div>
              </div>
            </div>
          </InteractiveCard3D>
        ))}
      </div>
    </section>
  );
}
