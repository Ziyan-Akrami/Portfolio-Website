import { useMemo } from 'react';
import { AboutSection } from './components/AboutSection';
import { AIFocusSection } from './components/AIFocusSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeProvider } from './components/ResumeContext';
import { SkillsSection } from './components/SkillsSection';
import { portfolioData } from './data/portfolio';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const sectionIds = useMemo(
    () => portfolioData.nav.map((item) => item.id),
    []
  );
  const activeSection = useActiveSection(sectionIds);

  return (
    <ResumeProvider>
      <div className="min-h-screen bg-zinc-50 text-zinc-900 transition-colors duration-200 dark:bg-[#09090b] dark:text-zinc-100">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-blue-700 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:shadow-lg dark:focus:bg-blue-500 dark:focus:text-zinc-950"
        >
          Skip to main content
        </a>

        <Navbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main id="main-content">
          <HeroSection theme={theme} />
          <AboutSection />
          <SkillsSection />
          <ExperienceSection />
          <EducationSection />
          <AIFocusSection />
          <ProjectsSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </ResumeProvider>
  );
}
