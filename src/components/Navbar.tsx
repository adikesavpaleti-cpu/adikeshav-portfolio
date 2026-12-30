import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileMenuOpen]);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#0B0D12]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        {/* Brand monogram + wordmark */}
        <a
          href="#home"
          onClick={handleNavClick}
          className="group inline-flex items-center gap-2.5 whitespace-nowrap shrink-0"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-indigo-400/30 bg-indigo-500/15 font-mono text-xs font-semibold text-indigo-200 transition-colors duration-150 group-hover:border-indigo-400/60 group-hover:bg-indigo-500/25">
            {PROFILE.initials}
          </span>
          <span className="font-display text-base font-semibold tracking-tight text-zinc-100 transition-colors duration-150 group-hover:text-white sm:text-lg">
            {PROFILE.name}
          </span>
        </a>

        {/* Single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-4 lg:gap-6">
          {NAV_LINKS.map((link) => {
            const sectionId = link.href.slice(1);
            const isActive = activeSection === sectionId;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full transition-opacity duration-150 ${
                    isActive ? 'bg-indigo-400 opacity-100' : 'bg-zinc-500 opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            aria-current={activeSection === 'contact' ? 'location' : undefined}
            className={`hidden md:inline-flex items-center justify-center rounded-lg bg-[#6366F1] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-[0_6px_20px_-6px_rgba(99,102,241,0.6)] transition-all duration-150 hover:bg-[#7578F7] ${
              activeSection === 'contact'
                ? 'ring-2 ring-indigo-300/70 ring-offset-2 ring-offset-[#0B0D12]'
                : ''
            }`}
          >
            Contact
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-[#11141C] text-zinc-200 transition-colors duration-150 hover:border-indigo-400/40 hover:text-white md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen ? (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="border-t border-white/[0.08] bg-[#0E1118] px-5 py-4 md:hidden"
        >
          <ul className="flex flex-col divide-y divide-white/[0.06]">
            {NAV_LINKS.map((link) => {
              const sectionId = link.href.slice(1);
              const isActive = activeSection === sectionId;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={handleNavClick}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex min-h-11 items-center justify-between py-2.5 text-base font-medium transition-colors duration-150 ${
                      isActive ? 'text-indigo-300' : 'text-zinc-300 hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive ? (
                      <span className="font-mono text-xs text-indigo-400">Current</span>
                    ) : null}
                  </a>
                </li>
              );
            })}
            <li className="pt-3">
              <a
                href="#contact"
                onClick={handleNavClick}
                className="flex min-h-11 w-full items-center justify-center rounded-lg bg-[#6366F1] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#7578F7]"
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
