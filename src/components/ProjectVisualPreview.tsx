import React, { useRef, useState } from 'react';
import { Play, Pause, FileText, Image as ImageIcon, Sparkles, Figma, Code2 } from 'lucide-react';
import { Project } from '../data/projectsData';

interface ProjectVisualPreviewProps {
  project?: Project;
  type?: string;
  title?: string;
  className?: string;
}

export function ProjectVisualPreview({ project, type, title, className = '' }: ProjectVisualPreviewProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [imgError, setImgError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const previewType = project?.previewType || type || 'video-player';
  const displayTitle = project?.title || title || 'Project Preview';

  // 1. Video Player Preview with Automatic Frame Thumbnail Seeking
  if (project?.videoUrl || previewType === 'video-player') {
    const videoSrc = project?.videoUrl;
    return (
      <div
        className={`w-full h-full bg-[#090D16] relative overflow-hidden flex items-center justify-center group ${className}`}
        onMouseEnter={() => {
          if (videoRef.current) {
            videoRef.current.currentTime = 0;
            videoRef.current.play().catch(() => {});
            setIsPlaying(true);
          }
        }}
        onMouseLeave={() => {
          if (videoRef.current) {
            videoRef.current.pause();
            if (videoRef.current.duration && Number.isFinite(videoRef.current.duration)) {
              videoRef.current.currentTime = Math.min(1.6, videoRef.current.duration * 0.25);
            }
            setIsPlaying(false);
          }
        }}
      >
        {videoSrc ? (
          <video
            ref={videoRef}
            src={videoSrc}
            poster={project?.image}
            preload="metadata"
            muted
            loop
            playsInline
            onLoadedMetadata={() => {
              if (!isPlaying && videoRef.current && videoRef.current.duration && Number.isFinite(videoRef.current.duration)) {
                videoRef.current.currentTime = Math.min(1.6, videoRef.current.duration * 0.25);
              }
            }}
            className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full bg-[#131822] flex items-center justify-center p-6 text-center text-slate-400">
            <Sparkles className="w-6 h-6 text-[#38BDF8]" />
          </div>
        )}

        <div className="absolute bottom-3.5 right-3.5 w-9 h-9 rounded-full bg-[#2563EB] text-white flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-110">
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current ml-0.5" />}
        </div>
      </div>
    );
  }

  // 2. Gallery / Multiple Photo Assets Preview (Uncropped Studio Fit)
  if (project?.galleryImages && project.galleryImages.length > 0 && !imgError) {
    const mainImg = project.galleryImages[0];
    return (
      <div className={`w-full h-full bg-[#090D16] p-3 relative overflow-hidden flex items-center justify-center group ${className}`}>
        <img
          src={mainImg}
          alt={displayTitle}
          onError={() => setImgError(true)}
          className="w-full h-full object-contain rounded-lg transition-transform duration-700 group-hover:scale-[1.02]"
        />
        <div className="absolute bottom-3.5 right-3.5 px-2.5 py-1 rounded-full bg-[#0B0F17]/85 backdrop-blur-md border border-slate-700 text-[11px] font-medium text-white flex items-center gap-1.5">
          <ImageIcon className="w-3 h-3 text-[#38BDF8]" />
          <span>{project.galleryImages.length} Photos</span>
        </div>
      </div>
    );
  }

  // 3. Dedicated Thumbnail Image (Figma, Behance, Web Dev, Graphic, PDF Cover)
  if (project?.image && !imgError) {
    const isStockCover = project.image.includes('unsplash');
    return (
      <div
        className={`w-full h-full bg-[#090D16] relative overflow-hidden flex items-center justify-center group ${
          isStockCover ? '' : 'p-3'
        } ${className}`}
      >
        <img
          src={project.image}
          alt={displayTitle}
          onError={() => setImgError(true)}
          className={`w-full h-full transition-transform duration-700 group-hover:scale-[1.03] ${
            isStockCover ? 'object-cover' : 'object-contain rounded-lg'
          }`}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090D16]/75 via-transparent to-transparent" />

        {project.pdfUrl && (
          <div className="absolute bottom-3.5 right-3.5 px-2.5 py-1 rounded-full bg-[#0B0F17]/90 backdrop-blur-md border border-slate-700 text-[11px] font-medium text-[#38BDF8] flex items-center gap-1.5">
            <FileText className="w-3 h-3" />
            <span>PDF Deck</span>
          </div>
        )}
      </div>
    );
  }

  // 4. PDF Presentation Deck
  if (project?.pdfUrl || previewType === 'pdf-viewer') {
    return (
      <div className={`w-full h-full bg-gradient-to-br from-[#131822] to-[#0B0F17] relative overflow-hidden flex flex-col justify-between p-6 group ${className}`}>
        <div className="flex items-center justify-between text-[11px] text-slate-400 font-medium">
          <span className="px-2.5 py-1 rounded-full bg-indigo-500/15 text-[#38BDF8] border border-indigo-500/25">
            Executive Deck
          </span>
          <span>PDF Slides</span>
        </div>

        <div className="text-center py-4 my-auto">
          <div className="w-12 h-12 rounded-2xl bg-[#2563EB]/20 border border-[#2563EB]/40 flex items-center justify-center mx-auto mb-3 text-[#38BDF8] transition-transform duration-300 group-hover:scale-110">
            <FileText className="w-6 h-6" />
          </div>
          <h4 className="font-heading font-bold text-white text-base leading-snug mb-1">{displayTitle}</h4>
          <p className="text-xs text-slate-400 line-clamp-2 max-w-xs mx-auto">{project?.description}</p>
        </div>

        <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-300 flex items-center justify-between">
          <span>{project?.client || 'Keynote Presentation'}</span>
          <span className="text-[#38BDF8] font-semibold">Open Deck →</span>
        </div>
      </div>
    );
  }

  // 5. Realistic Desktop System + Figma Prototype Frame
  if (previewType === 'mobile-app' || previewType === 'component-kit') {
    return (
      <div className={`w-full h-full bg-[#090D16] p-4 flex flex-col justify-between relative overflow-hidden select-none ${className}`}>
        <div className="rounded-xl border border-slate-700/80 bg-[#131822] overflow-hidden flex-1 flex flex-col">
          <div className="px-3 py-2 bg-[#171E2B] border-b border-slate-800 flex items-center justify-between text-[10px] text-slate-400">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-500/80" />
              <span className="w-2 h-2 rounded-full bg-amber-400/80" />
              <span className="w-2 h-2 rounded-full bg-emerald-400/80" />
            </div>
            <span className="text-slate-300 font-medium flex items-center gap-1">
              <Figma className="w-3 h-3 text-[#38BDF8]" />
              <span>Figma System</span>
            </span>
          </div>

          <div className="p-4 flex-1 flex flex-col justify-center gap-2.5">
            <div className="bg-[#0B0F17] p-3 rounded-lg border border-slate-800 flex items-center justify-between">
              <span className="text-xs font-medium text-slate-200 truncate pr-2">{displayTitle}</span>
              <span className="text-[10px] font-semibold text-[#38BDF8] shrink-0">Prototype</span>
            </div>
            <div className="bg-[#0B0F17] p-3 rounded-lg border border-slate-800 flex items-center justify-between">
              <span className="text-xs font-medium text-slate-300">Responsive Layout</span>
              <span className="text-[10px] font-semibold text-[#6366F1]">Desktop · Mobile</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 6. Web Dev System Frame
  if (previewType === 'dashboard') {
    return (
      <div className={`w-full h-full bg-[#090D16] p-4 flex flex-col justify-between relative overflow-hidden select-none ${className}`}>
        <div className="rounded-xl border border-slate-700/80 bg-[#131822] overflow-hidden flex-1 flex flex-col">
          <div className="px-3 py-2 bg-[#171E2B] border-b border-slate-800 flex items-center justify-between text-[10px] text-slate-400">
            <span className="font-semibold text-white flex items-center gap-1.5">
              <Code2 className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Web System Architecture</span>
            </span>
            <span className="text-[#38BDF8]">React · Angular · JS</span>
          </div>

          <div className="p-4 flex-1 grid grid-cols-3 gap-2 items-center">
            <div className="p-3 rounded-lg bg-[#0B0F17] border border-slate-800">
              <span className="text-[10px] text-slate-400 block">Speed</span>
              <span className="text-sm font-bold text-[#38BDF8]">99%</span>
            </div>
            <div className="p-3 rounded-lg bg-[#0B0F17] border border-slate-800">
              <span className="text-[10px] text-slate-400 block">Browsers</span>
              <span className="text-sm font-bold text-white">Cross-OS</span>
            </div>
            <div className="p-3 rounded-lg bg-[#0B0F17] border border-slate-800">
              <span className="text-[10px] text-slate-400 block">UI Kit</span>
              <span className="text-sm font-bold text-[#6366F1]">Modular</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`w-full h-full bg-[#131822] p-6 flex flex-col justify-between ${className}`}>
      <span className="text-xs text-slate-400">Studio Case Study</span>
      <div>
        <h4 className="font-heading font-bold text-base text-white">{displayTitle}</h4>
        <p className="text-xs text-slate-400 mt-1 line-clamp-2">{project?.description}</p>
      </div>
      <span className="text-xs font-semibold text-[#38BDF8]">View Case Study →</span>
    </div>
  );
}
