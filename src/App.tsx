import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeSection } from './components/ResumeSection';
import { SkillsSection } from './components/SkillsSection';

const OBSERVED_SECTION_IDS = [
  'home',
  'about',
  'education',
  'skills',
  'projects',
  'certifications',
  'resume',
  'contact',
];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    const sections = OBSERVED_SECTION_IDS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    const handleScrollBounds = () => {
      if (window.scrollY < 48) {
        setActiveSection('home');
        return;
      }
      const reachedBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;
      if (reachedBottom) {
        setActiveSection('contact');
      }
    };

    sections.forEach((section) => observer.observe(section));
    window.addEventListener('scroll', handleScrollBounds, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollBounds);
    };
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#08090B] text-[#F5F1E8]">
      {/* Layered Obsidian Luxe atmospheric background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        {/* Top-left warm champagne gold ambient orb */}
        <div className="animate-orb-drift absolute -top-48 -left-40 h-[540px] w-[540px] rounded-full bg-[radial-gradient(circle_at_center,rgba(214,184,117,0.14),rgba(168,117,66,0.05)_48%,transparent_72%)] blur-2xl sm:h-[680px] sm:w-[680px]" />

        {/* Top-right subtle metallic gold / bronze ambient orb */}
        <div className="animate-orb-drift-slow absolute top-16 -right-44 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle_at_center,rgba(168,117,66,0.12),rgba(242,216,154,0.04)_50%,transparent_74%)] blur-2xl sm:h-[620px] sm:w-[620px]" />

        {/* Subtle diagonal metallic titanium reflection */}
        <div className="animate-sheen-pulse absolute top-0 left-1/4 h-[620px] w-[960px] -rotate-12 bg-[radial-gradient(ellipse_at_center,rgba(242,216,154,0.045),transparent_65%)] blur-3xl" />

        {/* Mid-page subtle champagne gold wash behind Projects & Certifications */}
        <div className="absolute top-[46%] left-1/2 h-[540px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(214,184,117,0.07),rgba(168,117,66,0.04)_48%,transparent_75%)] blur-3xl" />

        {/* Bottom-right warm bronze/champagne glow behind Resume & Contact */}
        <div className="absolute -bottom-48 right-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(214,184,117,0.11),rgba(168,117,66,0.04)_50%,transparent_74%)] blur-2xl" />

        {/* Fine grain texture for obsidian depth */}
        <div className="bg-noise-overlay absolute inset-0 opacity-[0.03]" />
      </div>

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#D6B875] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#08090B]"
      >
        Skip to main content
      </a>

      <div className="relative z-10">
        <Navbar activeSection={activeSection} />

        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <EducationSection />
          <SkillsSection />
          <ProjectsSection />
          <CertificationsSection />
          <ResumeSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </div>
  );
}
