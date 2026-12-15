import React from 'react';
import { AboutSection } from '../components/AboutSection';
import { SkillsAndTools } from '../components/SkillsAndTools';
import { ExperienceSection } from '../components/ExperienceSection';
import { BrandLogosMarquee } from '../components/BrandLogosMarquee';

export function AboutPage() {
  return (
    <div className="pt-16">
      <AboutSection />
      <ExperienceSection />
      <SkillsAndTools />
      <BrandLogosMarquee />
    </div>
  );
}
