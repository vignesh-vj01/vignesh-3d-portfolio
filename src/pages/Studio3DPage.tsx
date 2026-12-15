import React from 'react';
import { Design3DStudio } from '../components/Design3DStudio';
import { FeaturedVideoReel } from '../components/FeaturedVideoReel';
import { PROJECTS_DATA, Project } from '../data/projectsData';

interface Studio3DPageProps {
  onSelectProject: (project: Project) => void;
}

export function Studio3DPage({ onSelectProject }: Studio3DPageProps) {
  const handleSelectProjectById = (id: string) => {
    const found = PROJECTS_DATA.find((p) => p.id === id);
    if (found) onSelectProject(found);
  };

  return (
    <div className="pt-16">
      <Design3DStudio onSelectProjectById={handleSelectProjectById} />
      <FeaturedVideoReel onSelectProjectById={handleSelectProjectById} />
    </div>
  );
}
