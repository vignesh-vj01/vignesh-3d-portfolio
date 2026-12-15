import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  FileText,
  FolderDown,
  Figma,
  Github,
  Globe,
} from 'lucide-react';
import { PROJECTS_DATA, Project } from '../data/projectsData';
import { Link } from '../context/RouterContext';

interface ProjectDetailPageProps {
  projectId: string;
}

export function ProjectDetailPage({ projectId }: ProjectDetailPageProps) {
  const index = PROJECTS_DATA.findIndex((p) => p.id === projectId);
  const project: Project | undefined = index >= 0 ? PROJECTS_DATA[index] : undefined;

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [activeVideoIdx, setActiveVideoIdx] = useState(0);

  useEffect(() => {
    setActiveImageIdx(0);
    setActiveVideoIdx(0);
  }, [projectId]);

  const videoClips =
    project?.screens.filter((s) => s.previewType === 'video-player' && Boolean(s.mediaSrc)) || [];
  const activeVideoSrc =
    videoClips.length > 0 ? videoClips[activeVideoIdx]?.mediaSrc || project?.videoUrl : project?.videoUrl;
  const activeVideoTitle =
    videoClips.length > 0 ? videoClips[activeVideoIdx]?.title : project?.title;

  if (!project) {
    return (
      <section className="pt-36 pb-24 px-4 sm:px-6 md:px-8 max-w-4xl mx-auto text-center space-y-6">
        <h1 className="font-heading font-bold text-3xl sm:text-4xl text-white">Case Study Not Found</h1>
        <p className="text-slate-400 text-sm sm:text-base">
          The project you requested could not be found. Browse all works in the portfolio archive.
        </p>
        <Link
          to="/work"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2563EB] hover:bg-[#3B82F6] text-white text-xs font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Works</span>
        </Link>
      </section>
    );
  }

  const prevProject = PROJECTS_DATA[(index - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length];
  const nextProject = PROJECTS_DATA[(index + 1) % PROJECTS_DATA.length];

  const images =
    project.galleryImages && project.galleryImages.length > 0
      ? project.galleryImages
      : project.image
      ? [project.image]
      : [];

  return (
    <article className="pt-28 pb-24 px-4 sm:px-6 md:px-8 max-w-5xl mx-auto space-y-12">
      {/* Top Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/work"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#131822] border border-slate-700/70 hover:border-[#38BDF8] text-xs font-semibold text-slate-200 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Work Archive</span>
        </Link>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-[#2563EB] text-white text-xs font-semibold">
            {project.categoryLabel}
          </span>
          {project.highlightStat && (
            <span className="px-3 py-1 rounded-full bg-[#131822] border border-slate-700 text-[#38BDF8] text-xs font-semibold">
              {project.highlightStat}
            </span>
          )}
        </div>
      </div>

      {/* Hero Title & Overview */}
      <header className="space-y-6">
        <h1 className="font-heading font-bold text-3xl sm:text-5xl text-[#F8FAFC] leading-tight">
          {project.title}
        </h1>
        <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
          {project.detailedDescription || project.description}
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <div className="p-4 bg-[#131822] rounded-2xl border border-slate-800">
            <span className="text-[11px] text-slate-400 uppercase block mb-1">Role</span>
            <span className="font-semibold text-xs sm:text-sm text-white">{project.role}</span>
          </div>
          <div className="p-4 bg-[#131822] rounded-2xl border border-slate-800">
            <span className="text-[11px] text-slate-400 uppercase block mb-1">Client</span>
            <span className="font-semibold text-xs sm:text-sm text-white">{project.client || 'Direct Client'}</span>
          </div>
          <div className="p-4 bg-[#131822] rounded-2xl border border-slate-800">
            <span className="text-[11px] text-slate-400 uppercase block mb-1">Category</span>
            <span className="font-semibold text-xs sm:text-sm text-white">{project.categoryLabel}</span>
          </div>
          <div className="p-4 bg-[#131822] rounded-2xl border border-slate-800">
            <span className="text-[11px] text-slate-400 uppercase block mb-1">Timeline</span>
            <span className="font-semibold text-xs sm:text-sm text-white">{project.date}</span>
          </div>
        </div>

        {/* Action Links */}
        <div className="flex flex-wrap gap-3 pt-2">
          {project.figmaUrl && (
            <a
              href={project.figmaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#2563EB] hover:bg-[#3B82F6] text-white text-xs font-semibold transition-colors"
            >
              <Figma className="w-3.5 h-3.5" />
              <span>Open in Figma</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 text-xs font-semibold transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub Repository</span>
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 text-xs font-semibold transition-colors"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Open Live Website</span>
            </a>
          )}
          {project.driveUrl && (
            <a
              href={project.driveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#131822] hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-semibold transition-colors"
            >
              <FolderDown className="w-3.5 h-3.5" />
              <span>Open Drive Assets</span>
            </a>
          )}
          {project.pdfUrl && (
            <a
              href={project.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#131822] hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-semibold transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Download PDF Deck</span>
            </a>
          )}
        </div>
      </header>

      {/* Video Player */}
      {activeVideoSrc && (
        <section className="glass-panel rounded-3xl p-4 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold tracking-wider text-[#38BDF8] uppercase">
              Motion & Video Playback · {activeVideoTitle}
            </span>
            {videoClips.length > 1 && (
              <span className="text-xs text-slate-400">
                Clip {activeVideoIdx + 1} of {videoClips.length}
              </span>
            )}
          </div>
          {videoClips.length > 1 && (
            <div className="flex flex-wrap gap-2">
              {videoClips.map((clip, idx) => (
                <button
                  key={clip.title}
                  onClick={() => setActiveVideoIdx(idx)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    activeVideoIdx === idx
                      ? 'bg-[#2563EB] text-white'
                      : 'bg-[#0B0F17] text-slate-300 hover:text-white border border-slate-700'
                  }`}
                >
                  {clip.title}
                </button>
              ))}
            </div>
          )}
          <div className="rounded-2xl overflow-hidden bg-[#060911] border border-slate-800 flex items-center justify-center p-2">
            <video
              key={activeVideoSrc}
              src={activeVideoSrc}
              controls
              playsInline
              className="max-w-full max-h-[480px] w-auto h-auto object-contain rounded-lg"
            />
          </div>
        </section>
      )}

      {/* Photo & Visual Assets Gallery */}
      {images.length > 0 && (
        <section className="glass-panel rounded-3xl p-4 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold tracking-wider text-[#38BDF8] uppercase">
              Full Photo & Visual Assets
            </span>
            {images.length > 1 && (
              <span className="text-xs text-slate-400">
                {activeImageIdx + 1} of {images.length}
              </span>
            )}
          </div>

          <div className="relative rounded-2xl overflow-hidden bg-[#090D16] border border-slate-800 p-4 flex items-center justify-center min-h-[300px] sm:min-h-[440px]">
            <img
              src={images[activeImageIdx]}
              alt={`${project.title} visual ${activeImageIdx + 1}`}
              loading="lazy"
              decoding="async"
              className="w-full max-h-[440px] object-contain rounded-lg"
            />

            {images.length > 1 && (
              <>
                <button
                  onClick={() => setActiveImageIdx((prev) => (prev > 0 ? prev - 1 : images.length - 1))}
                  className="absolute left-3 p-2.5 rounded-full bg-[#131822]/90 border border-slate-700 text-white hover:bg-[#2563EB] transition-colors cursor-pointer"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setActiveImageIdx((prev) => (prev < images.length - 1 ? prev + 1 : 0))}
                  className="absolute right-3 p-2.5 rounded-full bg-[#131822]/90 border border-slate-700 text-white hover:bg-[#2563EB] transition-colors cursor-pointer"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}
          </div>

          {images.length > 1 && (
            <div className="flex gap-2.5 overflow-x-auto pb-1">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIdx(idx)}
                  className={`w-24 h-16 rounded-xl overflow-hidden border-2 shrink-0 bg-[#090D16] p-1 transition-all cursor-pointer ${
                    activeImageIdx === idx
                      ? 'border-[#2563EB] scale-105'
                      : 'border-slate-700 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`${project.title} thumbnail ${idx + 1}`} loading="lazy" decoding="async" className="w-full h-full object-contain" />
                </button>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Challenge & Approach */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="studio-card rounded-2xl p-6 sm:p-8 space-y-3">
          <span className="text-xs font-bold tracking-wider text-slate-400 uppercase block">
            Challenge
          </span>
          <h2 className="font-heading font-bold text-xl text-white">The Core Problem</h2>
          <p className="text-sm text-slate-300 leading-relaxed">{project.problemStatement}</p>
        </div>

        <div className="studio-card rounded-2xl p-6 sm:p-8 space-y-3">
          <span className="text-xs font-bold tracking-wider text-[#38BDF8] uppercase block">
            Approach
          </span>
          <h2 className="font-heading font-bold text-xl text-white">Strategic Solution</h2>
          <p className="text-sm text-slate-300 leading-relaxed">{project.solution}</p>
        </div>
      </section>

      {/* Tools & Outcomes */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="studio-card rounded-2xl p-6 sm:p-8 space-y-4">
          <span className="text-xs font-bold tracking-wider text-slate-400 uppercase block">
            Tools & Disciplines
          </span>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-3 py-1.5 rounded-full bg-[#0B0F17] border border-slate-700 text-xs font-medium text-slate-200"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="studio-card rounded-2xl p-6 sm:p-8 space-y-4">
          <span className="text-xs font-bold tracking-wider text-[#38BDF8] uppercase block">
            Outcome & Impact
          </span>
          <ul className="space-y-2.5">
            {project.keyOutcomes.map((outcome, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-slate-200">
                <div className="w-5 h-5 rounded-full bg-[#2563EB]/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 text-[#38BDF8]" />
                </div>
                <span className="leading-relaxed">{outcome}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Prev / Next Project Footer Navigation */}
      <nav className="pt-8 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          to={`/work/${prevProject.id}`}
          className="studio-card rounded-2xl p-5 flex items-center gap-4 group"
        >
          <ArrowLeft className="w-5 h-5 text-[#38BDF8] shrink-0 transition-transform group-hover:-translate-x-1" />
          <div className="min-w-0">
            <span className="text-[11px] text-slate-400 uppercase block">Previous Project</span>
            <span className="font-heading font-bold text-sm text-white truncate block group-hover:text-[#38BDF8]">
              {prevProject.title}
            </span>
          </div>
        </Link>

        <Link
          to={`/work/${nextProject.id}`}
          className="studio-card rounded-2xl p-5 flex items-center justify-end gap-4 text-right group"
        >
          <div className="min-w-0">
            <span className="text-[11px] text-slate-400 uppercase block">Next Project</span>
            <span className="font-heading font-bold text-sm text-white truncate block group-hover:text-[#38BDF8]">
              {nextProject.title}
            </span>
          </div>
          <ArrowRight className="w-5 h-5 text-[#38BDF8] shrink-0 transition-transform group-hover:translate-x-1" />
        </Link>
      </nav>
    </article>
  );
}
