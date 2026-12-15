import React, { useRef, useState } from 'react';
import { Play, Pause, FileText, Image as ImageIcon, Sparkles, Figma, Code2, Globe } from 'lucide-react';
import { Project } from '../data/projectsData';

interface ProjectVisualPreviewProps {
  project?: Project;
  type?: string;
  title?: string;
  className?: string;
}

export function ProjectVisualPreview({ project, type, title, className = '' }: ProjectVisualPreviewProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoActivated, setVideoActivated] = useState(false);
  const [imgError, setImgError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const previewType = project?.previewType || type || 'video-player';
  const displayTitle = project?.title || title || 'Project Preview';

  // 1. Video Player Preview with Static Poster First (avoids unbuffered network aborts on scroll)
  if (project?.videoUrl || previewType === 'video-player') {
    const videoSrc = project?.videoUrl;
    return (
      <div
        className={`w-full h-full bg-[#090D16] relative overflow-hidden flex items-center justify-center group ${className}`}
        onMouseEnter={() => {
          setVideoActivated(true);
          if (videoRef.current) {
            videoRef.current.play().catch(() => {});
            setIsPlaying(true);
          }
        }}
        onMouseLeave={() => {
          if (videoRef.current) {
            videoRef.current.pause();
            setIsPlaying(false);
          }
        }}
      >
        {videoSrc && videoActivated ? (
          <video
            ref={videoRef}
            src={videoSrc}
            poster={project?.image || undefined}
            preload="metadata"
            muted
            loop
            playsInline
            autoPlay
            className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-[1.02]"
          />
        ) : project?.image && !imgError ? (
          <img
            src={project.image}
            alt={displayTitle}
            loading="lazy"
            decoding="async"
            onError={() => setImgError(true)}
            className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full bg-[#131822] flex items-center justify-center p-6 text-center text-slate-400">
            <Sparkles className="w-6 h-6 text-[#38BDF8]" />
          </div>
        )}

        <div className="absolute bottom-3.5 right-3.5 w-9 h-9 rounded-full bg-[#2563EB] text-white flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-105">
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
          loading="lazy"
          decoding="async"
          onError={() => setImgError(true)}
          className="w-full h-full object-contain rounded-lg transition-transform duration-700 group-hover:scale-[1.02]"
        />
        <div className="absolute bottom-3.5 right-3.5 px-2.5 py-1 rounded-full bg-[#0B0F17]/90 border border-slate-700 text-[11px] font-medium text-white flex items-center gap-1.5">
          <ImageIcon className="w-3 h-3 text-[#38BDF8]" />
          <span>{project.galleryImages.length} Visuals</span>
        </div>
      </div>
    );
  }

  // 3. Dedicated Authentic Thumbnail Image
  if (project?.image && !imgError) {
    return (
      <div className={`w-full h-full bg-[#090D16] p-3 relative overflow-hidden flex items-center justify-center group ${className}`}>
        <img
          src={project.image}
          alt={displayTitle}
          loading="lazy"
          decoding="async"
          onError={() => setImgError(true)}
          className="w-full h-full object-contain rounded-lg transition-transform duration-700 group-hover:scale-[1.02]"
        />
        {project.pdfUrl && (
          <div className="absolute bottom-3.5 right-3.5 px-2.5 py-1 rounded-full bg-[#0B0F17]/90 border border-slate-700 text-[11px] font-medium text-[#38BDF8] flex items-center gap-1.5">
            <FileText className="w-3 h-3" />
            <span>PDF Deck</span>
          </div>
        )}
      </div>
    );
  }

  // 4. PDF Presentation Deck (if no raster cover image)
  if (project?.pdfUrl || previewType === 'pdf-viewer') {
    return (
      <div className={`w-full h-full bg-gradient-to-br from-[#131822] to-[#0B0F17] relative overflow-hidden flex flex-col justify-between p-6 group ${className}`}>
        <div className="flex items-center justify-between text-[11px] text-slate-400 font-medium">
          <span className="px-2.5 py-1 rounded-full bg-indigo-500/15 text-[#38BDF8] border border-indigo-500/25">
            Presentation Deck
          </span>
          <span>PDF</span>
        </div>

        <div className="text-center py-4 my-auto">
          <div className="w-12 h-12 rounded-2xl bg-[#2563EB]/20 border border-[#2563EB]/40 flex items-center justify-center mx-auto mb-3 text-[#38BDF8]">
            <FileText className="w-6 h-6" />
          </div>
          <h4 className="font-heading font-bold text-white text-base leading-snug mb-1">{displayTitle}</h4>
          <p className="text-xs text-slate-400 line-clamp-2 max-w-xs mx-auto">{project?.description}</p>
        </div>

        <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-300 flex items-center justify-between">
          <span>{project?.client || 'Presentation'}</span>
          <span className="text-[#38BDF8] font-semibold">Open Deck →</span>
        </div>
      </div>
    );
  }

  // 5. Clean Bespoke UI / Engineering Blueprint Card (when no static PNG screenshot exists — never random stock photos)
  const isFigma = project?.workGroup === 'figma' || previewType === 'mobile-app' || previewType === 'component-kit';
  const BadgeIcon = isFigma ? Figma : project?.liveUrl ? Globe : Code2;
  const specLabel = isFigma ? 'Figma UI/UX Spec' : project?.liveUrl ? 'Live Web Application' : 'GitHub Repository';

  return (
    <div className={`w-full h-full bg-[#090D16] p-4 flex flex-col justify-between relative overflow-hidden select-none ${className}`}>
      <div className="rounded-xl border border-slate-700/80 bg-[#131822] overflow-hidden flex-1 flex flex-col">
        <div className="px-3.5 py-2.5 bg-[#171E2B] border-b border-slate-800 flex items-center justify-between text-[11px] text-slate-300">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-slate-600" />
            <span className="w-2 h-2 rounded-full bg-slate-600" />
            <span className="w-2 h-2 rounded-full bg-slate-600" />
          </div>
          <span className="font-medium flex items-center gap-1.5 text-[#38BDF8]">
            <BadgeIcon className="w-3.5 h-3.5" />
            <span>{specLabel}</span>
          </span>
        </div>

        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-center gap-2.5">
          <div className="space-y-1">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 block">
              {project?.client || project?.role}
            </span>
            <p className="font-heading font-bold text-base sm:text-lg text-[#F8FAFC] leading-snug line-clamp-2">
              {displayTitle}
            </p>
          </div>

          {project?.screens && project.screens.length > 1 ? (
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              {project.screens.slice(0, 4).map((screen) => (
                <div
                  key={screen.title}
                  className="px-2 py-1 rounded-lg bg-[#0B0F17] border border-slate-700/70 text-[10px] font-medium text-slate-200 truncate"
                >
                  {screen.title}
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {(project?.tags || []).slice(0, 4).map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 rounded-full bg-[#0B0F17] border border-slate-700/70 text-[10px] font-medium text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
