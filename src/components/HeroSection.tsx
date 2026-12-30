import { useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Download,
  Mail,
} from 'lucide-react';
import { motion } from 'motion/react';
import { CONTACT, PROFILE } from '../data/portfolioData';
import { downloadPlaceholderResume } from '../utils/resumePdf';

const MARQUEE_ITEMS = [
  'Computer Science',
  'Artificial Intelligence',
  'Machine Learning',
  'Web Development',
  'REVA University',
  'Bengaluru',
];

function ObsidianTitaniumArtwork() {
  return (
    <div className="glass-card relative flex min-h-[380px] h-full w-full flex-col justify-between overflow-hidden rounded-3xl lg:min-h-[450px]">
      {/* Deep black-titanium backdrop & diagonal specular reflection */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(214,184,117,0.12),rgba(20,22,26,0.92)_58%,#08090B_100%)]"
      />
      <div
        aria-hidden="true"
        className="animate-sheen-pulse pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[radial-gradient(circle_at_center,rgba(242,216,154,0.16),rgba(168,117,66,0.06)_50%,transparent_72%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,transparent_32%,rgba(242,216,154,0.06)_48%,transparent_64%)]"
      />

      {/* Top floating specification bar */}
      <div className="relative z-10 flex items-center justify-between px-5 pt-5">
        <span className="glass-pill rounded-full px-3 py-1 font-mono text-[11px] tracking-wide text-[#F2D89A]">
          AM · AI &amp; ML
        </span>
        <span className="glass-pill rounded-full px-3 py-1 font-mono text-[11px] text-[#A1A1AA] tabular-nums">
          BLR · 2029
        </span>
      </div>

      {/* Abstract 3D Black-Titanium Geometric Sculpture & Metallic Gold Rings */}
      <div className="relative z-10 flex flex-1 items-center justify-center px-6 py-6">
        <svg
          aria-hidden="true"
          viewBox="0 0 420 420"
          className="h-full max-h-[310px] w-full max-w-[310px] drop-shadow-[0_24px_48px_rgba(0,0,0,0.85)]"
        >
          <defs>
            <linearGradient id="gold-ring-main" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F2D89A" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#D6B875" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#A87542" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id="gold-ring-subtle" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F2D89A" stopOpacity="0.6" />
              <stop offset="60%" stopColor="#A87542" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#D6B875" stopOpacity="0.06" />
            </linearGradient>
            <linearGradient id="titanium-facet-light" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#262A33" />
              <stop offset="55%" stopColor="#14161A" />
              <stop offset="100%" stopColor="#08090B" />
            </linearGradient>
            <linearGradient id="titanium-facet-dark" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#191C22" />
              <stop offset="100%" stopColor="#060709" />
            </linearGradient>
            <linearGradient id="titanium-facet-edge" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F2D89A" stopOpacity="0.7" />
              <stop offset="50%" stopColor="#D6B875" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#A87542" stopOpacity="0.1" />
            </linearGradient>
            <radialGradient id="core-gold-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F2D89A" stopOpacity="0.35" />
              <stop offset="55%" stopColor="#D6B875" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#08090B" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Warm ambient core glow */}
          <circle cx="210" cy="210" r="150" fill="url(#core-gold-glow)" />

          {/* Outer precision hairline ring */}
          <circle
            cx="210"
            cy="210"
            r="168"
            fill="none"
            stroke="rgba(214, 184, 117, 0.14)"
            strokeWidth="1"
            strokeDasharray="3 8"
          />

          {/* Tilted 3D metallic gold orbital rings */}
          <g transform="rotate(-24 210 210)">
            <ellipse
              cx="210"
              cy="210"
              rx="156"
              ry="58"
              fill="none"
              stroke="url(#gold-ring-main)"
              strokeWidth="1.6"
            />
          </g>
          <g transform="rotate(32 210 210)">
            <ellipse
              cx="210"
              cy="210"
              rx="142"
              ry="48"
              fill="none"
              stroke="url(#gold-ring-subtle)"
              strokeWidth="1.25"
            />
          </g>

          {/* Central 3D faceted black-titanium monolith */}
          {/* Top-left illuminated titanium facet */}
          <polygon
            points="210,74 118,166 210,206"
            fill="url(#titanium-facet-light)"
            stroke="url(#titanium-facet-edge)"
            strokeWidth="1"
          />
          {/* Top-right shadow titanium facet */}
          <polygon
            points="210,74 302,166 210,206"
            fill="url(#titanium-facet-dark)"
            stroke="rgba(214, 184, 117, 0.35)"
            strokeWidth="1"
          />
          {/* Mid-left reflective ridge */}
          <polygon
            points="118,166 150,268 210,206"
            fill="#111318"
            stroke="rgba(242, 216, 154, 0.25)"
            strokeWidth="0.9"
          />
          {/* Mid-right obsidian facet */}
          <polygon
            points="302,166 270,268 210,206"
            fill="#0A0B0E"
            stroke="rgba(168, 117, 66, 0.28)"
            strokeWidth="0.9"
          />
          {/* Bottom-left lower facet */}
          <polygon
            points="150,268 210,344 210,206"
            fill="#14161A"
            stroke="rgba(214, 184, 117, 0.22)"
            strokeWidth="0.9"
          />
          {/* Bottom-right deep obsidian facet */}
          <polygon
            points="270,268 210,344 210,206"
            fill="#08090B"
            stroke="rgba(214, 184, 117, 0.16)"
            strokeWidth="0.9"
          />

          {/* Metallic gold spine reflection */}
          <line
            x1="210"
            y1="74"
            x2="210"
            y2="344"
            stroke="url(#gold-ring-main)"
            strokeWidth="1.2"
          />

          {/* Specular node accents */}
          <circle cx="210" cy="74" r="3" fill="#F2D89A" />
          <circle cx="210" cy="206" r="4" fill="#D6B875" fillOpacity="0.9" />
          <circle cx="118" cy="166" r="2.2" fill="#D6B875" fillOpacity="0.7" />
          <circle cx="302" cy="166" r="2.2" fill="#A87542" fillOpacity="0.7" />
        </svg>
      </div>

      {/* Bottom frosted graphite spec bar */}
      <div className="relative z-10 m-3 flex items-center justify-between gap-4 rounded-2xl border border-[#D6B875]/15 bg-[#08090B]/70 px-4 py-3.5 backdrop-blur-md">
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-semibold text-[#F5F1E8]">
            {PROFILE.university}
          </p>
          <p className="truncate text-xs text-[#A1A1AA]">
            B.Tech CSE (AI &amp; ML) · {PROFILE.location}
          </p>
        </div>
        <span className="glass-pill shrink-0 rounded-lg px-2.5 py-1 font-mono text-[11px] font-medium text-[#D6B875]">
          Class of {PROFILE.expectedGraduation}
        </span>
      </div>
    </div>
  );
}

export function HeroSection() {
  const [downloadFeedback, setDownloadFeedback] = useState(false);

  const handleDownloadResume = () => {
    downloadPlaceholderResume();
    setDownloadFeedback(true);
    window.setTimeout(() => {
      setDownloadFeedback(false);
    }, 3000);
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden scroll-mt-16 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16"
    >
      {/* Subtle architectural hairline grid & golden ambient light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(214,184,117,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(214,184,117,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_20%,#000_35%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="animate-orb-drift pointer-events-none absolute -top-24 left-[12%] h-[340px] w-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(214,184,117,0.16),rgba(168,117,66,0.05)_50%,transparent_75%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="animate-orb-drift-slow pointer-events-none absolute top-10 right-[8%] h-[320px] w-[380px] rounded-full bg-[radial-gradient(circle_at_center,rgba(242,216,154,0.12),rgba(168,117,66,0.04)_50%,transparent_75%)] blur-2xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {/* Split-Screen Obsidian Luxe Hero */}
        <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Frosted Glass Information Panel with ADIKESHAV M. focus */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="glass-card relative flex flex-col justify-between overflow-hidden rounded-3xl p-7 sm:p-9 lg:col-span-7"
          >
            {/* Subtle warm gold inner sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -left-24 h-56 w-56 rounded-full bg-[#D6B875]/10 blur-2xl"
            />

            <div className="relative">
              <div className="glass-pill inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full px-3.5 py-1.5 text-xs text-[#F5F1E8]/90">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D6B875]" aria-hidden="true" />
                <span>{PROFILE.university}</span>
                <span aria-hidden="true" className="text-[#A1A1AA]/60">
                  ·
                </span>
                <span>{PROFILE.location}</span>
                <span aria-hidden="true" className="text-[#A1A1AA]/60">
                  ·
                </span>
                <span className="font-mono text-[#F2D89A] tabular-nums">
                  Expected {PROFILE.expectedGraduation}
                </span>
              </div>

              <h1 className="mt-6 font-display text-[clamp(2.55rem,5.2vw,4.35rem)] font-bold uppercase leading-[0.98] tracking-[-0.02em] text-[#F5F1E8]">
                ADIKESHAV M
                <span className="text-[#D6B875]">.</span>
              </h1>

              <p className="mt-4 font-display text-base font-medium tracking-tight text-[#D6B875] sm:text-lg">
                {PROFILE.heroTitle}
              </p>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#F5F1E8]/90 sm:text-lg">
                {PROFILE.heroLead}
              </p>

              <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                Self-motivated undergraduate focused on building practical software, strengthening computer science fundamentals, and exploring modern AI and web technologies.
              </p>
            </div>

            <div className="relative mt-9">
              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="btn-gold-primary group inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold whitespace-nowrap shrink-0"
                >
                  <span>Explore My Work</span>
                  <ArrowDownRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>

                <button
                  type="button"
                  onClick={handleDownloadResume}
                  className="btn-glass-secondary group inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-medium whitespace-nowrap shrink-0"
                >
                  <Download
                    className="h-4 w-4 text-[#D6B875] transition-transform duration-200 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                  <span>Download Resume</span>
                </button>
              </div>

              {/* Direct Recruiter Links: GitHub, LinkedIn, Email */}
              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#A1A1AA]">
                <a
                  href={CONTACT.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 font-mono transition-colors duration-150 hover:text-[#F2D89A]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <span aria-hidden="true" className="text-[#A87542]/50">
                  ·
                </span>
                <a
                  href={CONTACT.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 font-mono transition-colors duration-150 hover:text-[#F2D89A]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <span aria-hidden="true" className="text-[#A87542]/50">
                  ·
                </span>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="inline-flex items-center gap-1.5 font-mono transition-colors duration-150 hover:text-[#F2D89A]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#D6B875]" aria-hidden="true" />
                  <span>{CONTACT.email}</span>
                </a>
              </div>

              <p
                role="status"
                aria-live="polite"
                className="mt-3 min-h-5 text-xs text-[#A1A1AA]"
              >
                {downloadFeedback
                  ? 'Placeholder PDF resume downloaded (Adikeshav_M_Resume_Placeholder.pdf).'
                  : 'Downloads a structured PDF resume with clickable verification and project links.'}
              </p>
            </div>
          </motion.div>

          {/* Right Column: Abstract 3D Black-Titanium Geometric Artwork */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <ObsidianTitaniumArtwork />
          </motion.div>
        </div>

        {/* Full-Width Frosted Glass Academic Anchor Row */}
        <div className="glass-card mt-8 grid grid-cols-2 gap-6 rounded-2xl p-5 sm:grid-cols-4 sm:p-6">
          <div>
            <p className="text-xs text-[#A1A1AA]">Program</p>
            <p className="mt-1 font-display text-sm font-semibold text-[#F5F1E8] sm:text-base">
              B.Tech CSE (AI &amp; ML)
            </p>
          </div>
          <div>
            <p className="text-xs text-[#A1A1AA]">Institution</p>
            <p className="mt-1 font-display text-sm font-semibold text-[#F5F1E8] sm:text-base">
              {PROFILE.university}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#A1A1AA]">Graduation</p>
            <p className="mt-1 font-mono text-sm font-medium text-[#F2D89A] tabular-nums sm:text-base">
              Expected {PROFILE.expectedGraduation}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#A1A1AA]">Location</p>
            <p className="mt-1 font-display text-sm font-semibold text-[#F5F1E8] sm:text-base">
              {PROFILE.location}, India
            </p>
          </div>
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div
        aria-hidden="true"
        className="mt-14 overflow-hidden border-y border-[#D6B875]/10 bg-white/[0.015] py-3.5"
      >
        <div className="animate-editorial-marquee flex w-max items-center gap-8 whitespace-nowrap text-sm text-[#A1A1AA] hover:[animation-play-state:paused]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
            (item, idx) => (
              <span key={`${item}-${idx}`} className="inline-flex items-center gap-8">
                <span>{item}</span>
                <span className="text-[#D6B875]/55">·</span>
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
