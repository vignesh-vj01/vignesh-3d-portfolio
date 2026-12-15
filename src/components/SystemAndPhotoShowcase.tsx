import React, { useState } from 'react';
import { Monitor, Smartphone, Image as ImageIcon, ArrowUpRight, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { ASSETS } from '../data/assetsMap';
import { RESUME_INFO } from '../data/projectsData';

interface ShowcaseItem {
  id: string;
  projectId: string;
  label: string;
  category: string;
  title: string;
  subtitle: string;
  desktopImage: string;
  mobileImage?: string;
  photos: string[];
  externalUrl?: string;
  externalLabel?: string;
}

const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'zakapps-posters',
    projectId: 'zakapps-product-posters',
    label: 'ZakApps Posters',
    category: 'Marketing Posters & Campaign',
    title: 'ZakApps — Pricechecker.ai Product Posters',
    subtitle: 'Dark & light conversion-focused promotional product posters created for Pricechecker.ai.',
    desktopImage: ASSETS.zakapps.poster1,
    mobileImage: ASSETS.zakapps.poster2,
    photos: [ASSETS.zakapps.poster1, ASSETS.zakapps.poster2],
    externalUrl: RESUME_INFO.figmaPricecheckerUrl,
    externalLabel: 'View Figma Assessment',
  },
  {
    id: 'vizmaya',
    projectId: 'vizmaya-collections-branding',
    label: 'Vīzmaya Collections',
    category: 'Brand Identity & Photo Board',
    title: 'Vīzmaya Collections — Luxury Heritage DNA',
    subtitle: 'Full retail storefront, velvet packaging boxes, shopping bags, and stationery suite.',
    desktopImage: ASSETS.vizmaya.moodboard,
    photos: [ASSETS.vizmaya.moodboard],
    externalUrl: RESUME_INFO.driveVaultUrl,
    externalLabel: 'View Drive Assets',
  },
  {
    id: 'cre',
    projectId: 'cre-luxury-brochure',
    label: 'CRE Real Estate',
    category: 'Editorial Print & Photography',
    title: 'CRE Corporate Real Estate Brochure System',
    subtitle: 'Bespoke die-cut folder architecture and multi-page architectural spreads.',
    desktopImage: ASSETS.cre.folderDesign,
    mobileImage: ASSETS.cre.photo1,
    photos: ASSETS.cre.allPhotos,
  },
  {
    id: 'sfl',
    projectId: 'sfl-iam-banner-booth',
    label: 'SFL Worldwide',
    category: 'Exhibition Booth & Social System',
    title: 'SFL Worldwide — IAM Conference & Social Suite',
    subtitle: 'Large-format trade show backdrop and multi-slide LinkedIn carousel system.',
    desktopImage: ASSETS.banner.sflBannerMockup,
    mobileImage: ASSETS.social.carousel[0],
    photos: [ASSETS.banner.sflBannerMockup, ...ASSETS.social.carousel, ASSETS.banner.emailSignWithLogo],
  },
  {
    id: 'dental',
    projectId: 'dental-social-campaigns',
    label: 'Healthcare Social',
    category: 'Social Feeds & 9:16 Stories',
    title: 'Healthy Smiles & Vacaville Dental Ad Suite',
    subtitle: 'Synchronized 1:1 feed layouts, 9:16 mobile stories, and display banners.',
    desktopImage: ASSETS.feeds.dentalGeorgia1,
    mobileImage: ASSETS.feeds.dentalGeorgiaStory,
    photos: [
      ASSETS.feeds.dentalGeorgia1,
      ASSETS.feeds.dentalGeorgiaStory,
      ASSETS.feeds.vacavilleDental1,
      ASSETS.feeds.vacavilleDentalStory,
      ASSETS.feeds.lowfareTravelBanner,
    ],
  },
];

interface SystemAndPhotoShowcaseProps {
  onSelectProjectById?: (id: string) => void;
}

export function SystemAndPhotoShowcase({ onSelectProjectById }: SystemAndPhotoShowcaseProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [viewMode, setViewMode] = useState<'system' | 'photo'>('system');
  const [photoIdx, setPhotoIdx] = useState(0);

  const active = SHOWCASE_ITEMS[activeIdx];

  const handleSelectItem = (idx: number) => {
    setActiveIdx(idx);
    setPhotoIdx(0);
  };

  return (
    <section id="system-showcase" className="py-16 md:py-24 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto border-t border-slate-800/80">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-[#38BDF8] text-xs font-semibold w-fit mb-3">
            <Monitor className="w-3.5 h-3.5" />
            <span>SYSTEM & PHOTO VIEWPORT</span>
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-[#F8FAFC] tracking-tight">
            System Mockups & Full Photo View
          </h2>
        </div>

        {/* View Mode Switcher */}
        <div className="flex items-center gap-1.5 p-1.5 rounded-full bg-[#131822] border border-slate-700/60 w-fit shrink-0">
          <button
            onClick={() => setViewMode('system')}
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
              viewMode === 'system'
                ? 'bg-[#2563EB] text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>Desktop + Mobile View</span>
          </button>
          <button
            onClick={() => setViewMode('photo')}
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
              viewMode === 'photo'
                ? 'bg-[#2563EB] text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            <span>Full Photo Gallery</span>
          </button>
        </div>
      </div>

      {/* Project Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        {SHOWCASE_ITEMS.map((item, idx) => (
          <button
            key={item.id}
            onClick={() => handleSelectItem(idx)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              activeIdx === idx
                ? 'bg-[#2563EB] text-white shadow-[0_6px_20px_rgba(37,99,235,0.35)]'
                : 'bg-[#131822] text-slate-300 hover:text-white border border-slate-700/60 hover:border-slate-500'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Main Viewer */}
      <div className="glass-panel rounded-3xl p-5 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-800">
          <div>
            <span className="text-xs font-semibold text-[#38BDF8] uppercase tracking-wider">
              {active.category}
            </span>
            <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#F8FAFC] mt-1">
              {active.title}
            </h3>
            <p className="text-sm text-slate-400 mt-1">{active.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {active.externalUrl && (
              <a
                href={active.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-white transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>{active.externalLabel}</span>
              </a>
            )}
            {onSelectProjectById && (
              <button
                onClick={() => onSelectProjectById(active.projectId)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2563EB] hover:bg-[#3B82F6] text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                <span>Open Case Study</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {viewMode === 'system' ? (
          /* Desktop System Frame + Mobile Device Frame Side by Side */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Desktop Browser / macOS System Frame */}
            <div className="lg:col-span-8 rounded-2xl overflow-hidden bg-[#090D16] border border-slate-700/70 shadow-2xl">
              {/* System Window Top Bar */}
              <div className="px-4 py-2.5 bg-[#131822] border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/85" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/85" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/85" />
                </div>
                <div className="px-4 py-1 rounded-md bg-[#0B0F17] border border-slate-800 text-[11px] text-slate-400 font-medium truncate max-w-[240px] sm:max-w-xs">
                  vigneshraj.studio/{active.id}
                </div>
                <span className="text-[10px] font-semibold text-[#38BDF8] hidden sm:inline">Desktop 1440px</span>
              </div>

              {/* Uncropped Full Image Viewport */}
              <div className="bg-[#0B0F17] p-3 sm:p-5 flex items-center justify-center min-h-[280px] sm:min-h-[380px]">
                <img
                  src={active.desktopImage}
                  alt={`${active.title} desktop view`}
                  className="w-full max-h-[380px] object-contain rounded-lg"
                />
              </div>
            </div>

            {/* Mobile Device Frame */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="w-full max-w-[270px] rounded-[2rem] p-2.5 bg-[#1A2233] border-2 border-slate-700/80 shadow-2xl">
                <div className="rounded-[1.5rem] overflow-hidden bg-[#090D16] border border-slate-800">
                  {/* Phone Notch Bar */}
                  <div className="py-2 px-4 bg-[#131822] border-b border-slate-800 flex items-center justify-between text-[10px] text-slate-400">
                    <span>9:41</span>
                    <span className="w-14 h-3 rounded-full bg-[#090D16] border border-slate-800" />
                    <Smartphone className="w-3 h-3 text-[#38BDF8]" />
                  </div>

                  {/* Mobile Asset Preview */}
                  <div className="p-2.5 bg-[#0B0F17] flex items-center justify-center h-[320px]">
                    {active.mobileImage ? (
                      <img
                        src={active.mobileImage}
                        alt={`${active.title} mobile view`}
                        className="w-full h-full object-contain rounded-xl"
                      />
                    ) : (
                      <div className="w-full h-full rounded-xl bg-[#0B0F17]" aria-label="Blank preview" />
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Clean Full-Photo Studio Lightbox Gallery */
          <div className="space-y-4">
            <div className="relative rounded-2xl overflow-hidden bg-[#090D16] border border-slate-700/70 p-4 flex items-center justify-center min-h-[320px] sm:min-h-[440px]">
              <img
                src={active.photos[photoIdx]}
                alt={`${active.title} photo ${photoIdx + 1}`}
                className="w-full max-h-[440px] object-contain rounded-lg"
              />

              {active.photos.length > 1 && (
                <>
                  <button
                    onClick={() => setPhotoIdx((p) => (p > 0 ? p - 1 : active.photos.length - 1))}
                    className="absolute left-4 p-2.5 rounded-full bg-[#131822]/90 border border-slate-600 text-white hover:bg-[#2563EB] transition-colors cursor-pointer"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setPhotoIdx((p) => (p < active.photos.length - 1 ? p + 1 : 0))}
                    className="absolute right-4 p-2.5 rounded-full bg-[#131822]/90 border border-slate-600 text-white hover:bg-[#2563EB] transition-colors cursor-pointer"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>

            {active.photos.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-1">
                {active.photos.map((src, idx) => (
                  <button
                    key={idx}
                    onClick={() => setPhotoIdx(idx)}
                    className={`w-24 h-16 rounded-xl overflow-hidden border-2 shrink-0 bg-[#090D16] p-1 transition-all cursor-pointer ${
                      photoIdx === idx ? 'border-[#2563EB] scale-105' : 'border-slate-700 opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img src={src} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-contain" />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
