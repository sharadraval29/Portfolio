import { MotionConfig } from 'motion/react';
import { AboutSection, ExperienceSection } from './components/AboutAndExperience';
import { ContactSection } from './components/ContactSection';
import { EducationSection, Footer } from './components/EducationAndFooter';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { TechMarquee } from './components/TechMarquee';
import ClickSpark from './components/reactbits/ClickSpark';
import { useReducedMotion } from './hooks/usePreferences';

export default function App() {
  const reduced = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <ClickSpark
        sparkColor={['#60a5fa', '#34d399', '#93c5fd']}
        sparkSize={8}
        sparkRadius={16}
        sparkCount={7}
        duration={360}
        disabled={reduced}
      >
        <div className="relative min-h-screen overflow-x-clip bg-surface-0 text-slate-200">
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="overflow-x-clip">
            <Hero />
            <TechMarquee />
            <AboutSection />
            <ExperienceSection />
            <SkillsSection />
            <ProjectsSection />
            <EducationSection />
            <ContactSection />
          </main>
          <Footer />
        </div>
      </ClickSpark>
    </MotionConfig>
  );
}
