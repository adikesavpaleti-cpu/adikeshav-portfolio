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
    <div className="glass-card relative flex min-h-[390px] h-full w-full flex-col justify-between overflow-hidden rounded-3xl lg:min-h-[460px]">
      {/* Deep black-titanium backdrop & diagonal champagne-gold reflections */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(214,184,117,0.14),rgba(20,22,26,0.94)_58%,#08090B_100%)]"
      />
      <div
        aria-hidden="true"
        className="animate-sheen-pulse pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[radial-gradient(circle_at_center,rgba(242,216,154,0.18),rgba(168,117,66,0.06)_50%,transparent_72%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,transparent_28%,rgba(242,216,154,0.07)_48%,transparent_66%)]"
      />

      {/* Top floating minimal glass specification pills */}
      <div className="relative z-10 flex items-center justify-between px-5 pt-5">
        <span className="glass-pill rounded-full px-3 py-1 font-mono text-[11px] tracking-wide text-[#F2D89A]">
          AM · AI &amp; ML
        </span>
        <span className="glass-pill rounded-full px-3 py-1 font-mono text-[11px] text-[#A1A1AA] tabular-nums">
          BLR · 2029
        </span>
      </div>

      {/* Minimal floating translucent glass element (top-right accent plate) */}
      <div
        aria-hidden="true"
        className="glass-pill animate-orb-drift pointer-events-none absolute top-16 right-6 z-10 hidden h-12 w-24 rounded-2xl border-[#D6B875]/20 sm:block"
      />
      {/* Minimal floating translucent glass element (bottom-left accent plate) */}
      <div
        aria-hidden="true"
        className="glass-pill animate-orb-drift-slow pointer-events-none absolute bottom-24 left-6 z-10 hidden h-10 w-16 rounded-xl border-[#D6B875]/20 sm:block"
      />

      {/* Abstract 3D Black-Titanium & Metallic Gold Geometric Composition */}
      <div className="relative z-10 flex flex-1 items-center justify-center px-4 py-4">
        <svg
          aria-hidden="true"
          viewBox="0 0 440 420"
          className="h-full max-h-[320px] w-full max-w-[330px] drop-shadow-[0_26px_52px_rgba(0,0,0,0.88)]"
        >
          <defs>
            <linearGradient id="gold-ring-main" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F2D89A" stopOpacity="0.95" />
              <stop offset="52%" stopColor="#D6B875" stopOpacity="0.58" />
              <stop offset="100%" stopColor="#A87542" stopOpacity="0.22" />
            </linearGradient>
            <linearGradient id="gold-ring-subtle" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F2D89A" stopOpacity="0.65" />
              <stop offset="55%" stopColor="#A87542" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#D6B875" stopOpacity="0.06" />
            </linearGradient>
            <linearGradient id="gold-liquid-wave" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#A87542" stopOpacity="0" />
              <stop offset="30%" stopColor="#D6B875" stopOpacity="0.32" />
              <stop offset="55%" stopColor="#F2D89A" stopOpacity="0.55" />
              <stop offset="80%" stopColor="#D6B875" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#A87542" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="titanium-facet-light" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2B303A" />
              <stop offset="55%" stopColor="#14161A" />
              <stop offset="100%" stopColor="#08090B" />
            </linearGradient>
            <linearGradient id="titanium-facet-dark" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1A1D24" />
              <stop offset="100%" stopColor="#060709" />
            </linearGradient>
            <linearGradient id="gold-prism-facet" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F2D89A" stopOpacity="0.88" />
              <stop offset="55%" stopColor="#D6B875" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#A87542" stopOpacity="0.25" />
            </linearGradient>
            <linearGradient id="titanium-facet-edge" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F2D89A" stopOpacity="0.78" />
              <stop offset="50%" stopColor="#D6B875" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#A87542" stopOpacity="0.12" />
            </linearGradient>
            <radialGradient id="core-gold-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F2D89A" stopOpacity="0.4" />
              <stop offset="52%" stopColor="#D6B875" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#08090B" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Warm ambient core glow */}
          <circle cx="220" cy="210" r="158" fill="url(#core-gold-glow)" />

          {/* Subtle metallic liquid waves */}
          <path
            d="M 20 265 C 105 225, 165 305, 245 255 C 315 212, 365 268, 425 235"
            fill="none"
            stroke="url(#gold-liquid-wave)"
            strokeWidth="1.4"
          />
          <path
            d="M 15 285 C 110 245, 175 322, 260 272 C 330 232, 375 284, 430 255"
            fill="none"
            stroke="url(#gold-liquid-wave)"
            strokeWidth="0.9"
            opacity="0.65"
          />
          <path
            d="M 25 148 C 98 182, 162 118, 242 152 C 314 182, 362 126, 420 156"
            fill="none"
            stroke="url(#gold-liquid-wave)"
            strokeWidth="1"
            opacity="0.5"
          />

          {/* Outer precision hairline ring */}
          <circle
            cx="220"
            cy="210"
            r="170"
            fill="none"
            stroke="rgba(214, 184, 117, 0.16)"
            strokeWidth="1"
            strokeDasharray="3 8"
          />

          {/* Tilted 3D metallic gold circular rings */}
          <g transform="rotate(-24 220 210)">
            <ellipse
              cx="220"
              cy="210"
              rx="162"
              ry="58"
              fill="none"
              stroke="url(#gold-ring-main)"
              strokeWidth="1.75"
            />
          </g>
          <g transform="rotate(32 220 210)">
            <ellipse
              cx="220"
              cy="210"
              rx="146"
              ry="48"
              fill="none"
              stroke="url(#gold-ring-subtle)"
              strokeWidth="1.3"
            />
          </g>
          <circle
            cx="220"
            cy="210"
            r="116"
            fill="none"
            stroke="rgba(242, 216, 154, 0.18)"
            strokeWidth="1"
          />

          {/* Central 3D faceted black-titanium monolith */}
          <polygon
            points="220,70 124,164 220,206"
            fill="url(#titanium-facet-light)"
            stroke="url(#titanium-facet-edge)"
            strokeWidth="1.1"
          />
          <polygon
            points="220,70 316,164 220,206"
            fill="url(#titanium-facet-dark)"
            stroke="rgba(214, 184, 117, 0.38)"
            strokeWidth="1.1"
          />
          <polygon
            points="124,164 156,270 220,206"
            fill="#111318"
            stroke="rgba(242, 216, 154, 0.28)"
            strokeWidth="0.95"
          />
          <polygon
            points="316,164 284,270 220,206"
            fill="#0A0B0E"
            stroke="rgba(168, 117, 66, 0.32)"
            strokeWidth="0.95"
          />
          <polygon
            points="156,270 220,348 220,206"
            fill="#14161A"
            stroke="rgba(214, 184, 117, 0.24)"
            strokeWidth="0.95"
          />
          <polygon
            points="284,270 220,348 220,206"
            fill="#08090B"
            stroke="rgba(214, 184, 117, 0.18)"
            strokeWidth="0.95"
          />
          <line
            x1="220"
            y1="70"
            x2="220"
            y2="348"
            stroke="url(#gold-ring-main)"
            strokeWidth="1.3"
          />

          {/* Floating metallic gold geometric prism (top-left) */}
          <g transform="translate(88 92)">
            <polygon points="0,-20 18,0 0,20" fill="url(#gold-prism-facet)" />
            <polygon
              points="0,-20 -18,0 0,20"
              fill="rgba(168, 117, 66, 0.38)"
              stroke="#F2D89A"
              strokeOpacity="0.6"
              strokeWidth="0.9"
            />
          </g>

          {/* Floating black-titanium shard (bottom-right) */}
          <g transform="translate(348 292)">
            <polygon
              points="0,-22 18,2 0,22"
              fill="#14161A"
              stroke="#D6B875"
              strokeOpacity="0.45"
              strokeWidth="0.9"
            />
            <polygon
              points="0,-22 -18,2 0,22"
              fill="#08090B"
              stroke="#A87542"
              strokeOpacity="0.35"
              strokeWidth="0.9"
            />
          </g>

          {/* Soft golden particles & specular vertices */}
          <circle cx="220" cy="70" r="3.2" fill="#F2D89A" />
          <circle cx="220" cy="206" r="4.2" fill="#D6B875" fillOpacity="0.92" />
          <circle cx="124" cy="164" r="2.2" fill="#D6B875" fillOpacity="0.75" />
          <circle cx="316" cy="164" r="2.2" fill="#A87542" fillOpacity="0.75" />
          <circle cx="72" cy="222" r="2" fill="#F2D89A" fillOpacity="0.65" />
          <circle cx="364" cy="118" r="2.4" fill="#D6B875" fillOpacity="0.7" />
          <circle cx="132" cy="322" r="1.8" fill="#F2D89A" fillOpacity="0.55" />
          <circle cx="308" cy="84" r="1.6" fill="#F2D89A" fillOpacity="0.5" />
          <circle cx="384" cy="206" r="1.5" fill="#D6B875" fillOpacity="0.45" />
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

          {/* Right Column: Abstract 3D Black-Titanium & Gold Geometric Artwork */}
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
