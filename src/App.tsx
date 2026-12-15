import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AiAssistantModal } from './components/AiAssistantModal';
import { CustomCursor } from './components/common/CustomCursor';
import { ParticleBackground } from './components/canvas/ParticleBackground';
import { RouterProvider, useRouter } from './context/RouterContext';
import { HomePage } from './pages/HomePage';
import { WorkPage } from './pages/WorkPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { Studio3DPage } from './pages/Studio3DPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { Project } from './data/projectsData';
import { Bot } from 'lucide-react';

function PortfolioShell() {
  const { path, navigate } = useRouter();
  const [isAiOpen, setIsAiOpen] = useState(false);

  const handleSelectProject = (project: Project) => {
    navigate(`/work/${project.id}`);
  };

  const renderPage = () => {
    if (path.startsWith('/work/')) {
      const projectId = path.replace('/work/', '').trim();
      return <ProjectDetailPage projectId={projectId} />;
    }
    if (path === '/work') {
      return <WorkPage onSelectProject={handleSelectProject} />;
    }
    if (path === '/3d-studio') {
      return <Studio3DPage onSelectProject={handleSelectProject} />;
    }
    if (path === '/about') {
      return <AboutPage />;
    }
    if (path === '/contact') {
      return <ContactPage />;
    }
    return <HomePage onSelectProject={handleSelectProject} onOpenAI={() => setIsAiOpen(true)} />;
  };

  return (
    <div className="min-h-screen relative text-[#F8FAFC] bg-[#0B0F17] studio-ambient-bg overflow-x-hidden font-sans selection:bg-[#2563EB] selection:text-white flex flex-col">
      <ParticleBackground />
      <CustomCursor />

      <Navbar onOpenAI={() => setIsAiOpen(true)} />

      <main className="relative z-10 flex-1 flex flex-col">{renderPage()}</main>

      <Footer />

      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsAiOpen(true)}
          className="group relative flex items-center gap-2.5 px-4 sm:px-5 py-3 rounded-full bg-[#2563EB] hover:bg-[#3B82F6] text-white text-xs sm:text-sm font-semibold shadow-[0_10px_28px_rgba(37,99,235,0.4)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
          title="Ask about Vigneshraj"
        >
          <div className="relative">
            <Bot className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#38BDF8] animate-ping" />
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#38BDF8]" />
          </div>
          <span className="font-heading tracking-tight">Ask AI</span>
        </button>
      </div>

      <AiAssistantModal
        isOpen={isAiOpen}
        onClose={() => setIsAiOpen(false)}
        onFilterCategory={(catId) => {
          navigate(`/work?category=${encodeURIComponent(catId)}`);
        }}
        onSelectProject={(project) => handleSelectProject(project)}
      />
    </div>
  );
}

export function App() {
  return (
    <RouterProvider>
      <PortfolioShell />
    </RouterProvider>
  );
}

export default App;
