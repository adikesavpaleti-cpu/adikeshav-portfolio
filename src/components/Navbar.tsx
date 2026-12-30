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
    <header className="glass-nav sticky top-0 z-40">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        {/* Brand monogram + wordmark */}
        <a
          href="#home"
          onClick={handleNavClick}
          className="group inline-flex items-center gap-2.5 whitespace-nowrap shrink-0"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#D6B875]/35 bg-[#D6B875]/10 font-mono text-xs font-semibold text-[#F2D89A] transition-colors duration-150 group-hover:border-[#F2D89A]/60 group-hover:bg-[#D6B875]/20">
            {PROFILE.initials}
          </span>
          <span className="font-display text-base font-semibold tracking-tight text-[#F5F1E8] transition-colors duration-150 group-hover:text-[#F2D89A] sm:text-lg">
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
                  isActive ? 'text-[#F5F1E8]' : 'text-[#A1A1AA] hover:text-[#F5F1E8]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full transition-opacity duration-150 ${
                    isActive ? 'bg-[#D6B875] opacity-100' : 'bg-[#A87542] opacity-0'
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
            className={`btn-gold-primary hidden md:inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 ${
              activeSection === 'contact'
                ? 'ring-2 ring-[#F2D89A]/60 ring-offset-2 ring-offset-[#08090B]'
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
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#D6B875]/20 bg-[#14161A] text-[#F5F1E8] transition-colors duration-150 hover:border-[#D6B875]/50 hover:text-[#F2D89A] md:hidden"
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
          className="border-t border-[#D6B875]/15 bg-[#08090B]/95 px-5 py-4 backdrop-blur-xl md:hidden"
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
                      isActive ? 'text-[#F2D89A]' : 'text-[#F5F1E8]/85 hover:text-[#F2D89A]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive ? (
                      <span className="font-mono text-xs text-[#D6B875]">Current</span>
                    ) : null}
                  </a>
                </li>
              );
            })}
            <li className="pt-3">
              <a
                href="#contact"
                onClick={handleNavClick}
                className="btn-gold-primary flex min-h-11 w-full items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold"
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
