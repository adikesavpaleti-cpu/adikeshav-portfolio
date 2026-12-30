import { useEffect, useRef, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Download,
  Mail,
  RotateCcw,
  Upload,
  User,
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

export function HeroSection() {
  const [backdropError, setBackdropError] = useState(false);
  const [previewPhotoUrl, setPreviewPhotoUrl] = useState<string | null>(null);
  const [downloadFeedback, setDownloadFeedback] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return () => {
      if (previewPhotoUrl) {
        URL.revokeObjectURL(previewPhotoUrl);
      }
    };
  }, [previewPhotoUrl]);

  const handleDownloadResume = () => {
    downloadPlaceholderResume();
    setDownloadFeedback(true);
    window.setTimeout(() => {
      setDownloadFeedback(false);
    }, 3000);
  };

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    if (previewPhotoUrl) {
      URL.revokeObjectURL(previewPhotoUrl);
    }
    const nextUrl = URL.createObjectURL(file);
    setPreviewPhotoUrl(nextUrl);
  };

  const handleResetPhoto = () => {
    if (previewPhotoUrl) {
      URL.revokeObjectURL(previewPhotoUrl);
    }
    setPreviewPhotoUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden scroll-mt-16 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20"
    >
      {/* Subtle ambient background lighting & minimal grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_70%_55%_at_50%_20%,#000_40%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-36 mx-auto h-[380px] max-w-3xl rounded-full bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.16),rgba(129,140,248,0.05)_45%,transparent_75%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {/* Split-Screen Editorial Hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic Hierarchy & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <div className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full border border-indigo-400/20 bg-indigo-500/[0.08] px-3.5 py-1.5 text-xs text-zinc-300">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" aria-hidden="true" />
                <span>{PROFILE.university}</span>
                <span aria-hidden="true" className="text-zinc-500">
                  ·
                </span>
                <span>{PROFILE.location}</span>
                <span aria-hidden="true" className="text-zinc-500">
                  ·
                </span>
                <span className="font-mono text-indigo-200 tabular-nums">
                  Expected {PROFILE.expectedGraduation}
                </span>
              </div>

              <h1 className="mt-6 font-display text-[clamp(2.4rem,4.8vw,3.9rem)] font-bold leading-[1.06] tracking-tight text-zinc-50">
                {PROFILE.heroHeadline}
              </h1>

              <p className="mt-3 font-display text-base font-medium tracking-tight text-indigo-300 sm:text-lg">
                {PROFILE.heroTitle}
              </p>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
                {PROFILE.heroLead}
              </p>

              <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                Self-motivated undergraduate focused on building practical software, strengthening computer science fundamentals, and exploring modern AI and web technologies.
              </p>
            </div>

            <div className="mt-9">
              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#6366F1] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-[0_10px_28px_-10px_rgba(99,102,241,0.7)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#7578F7]"
                >
                  <span>Explore My Work</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleDownloadResume}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#11141C] px-6 py-3 text-sm font-medium text-zinc-100 whitespace-nowrap shrink-0 transition-all duration-150 hover:-translate-y-0.5 hover:border-indigo-400/45 hover:bg-[#171B26]"
                >
                  <Download className="h-4 w-4 text-indigo-400" aria-hidden="true" />
                  <span>Download Resume</span>
                </button>
              </div>

              {/* Direct Recruiter Links: GitHub, LinkedIn, Email */}
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-400">
                <a
                  href={CONTACT.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono transition-colors duration-150 hover:text-indigo-300"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <span aria-hidden="true" className="text-zinc-700">
                  ·
                </span>
                <a
                  href={CONTACT.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono transition-colors duration-150 hover:text-indigo-300"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <span aria-hidden="true" className="text-zinc-700">
                  ·
                </span>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="inline-flex items-center gap-1.5 font-mono transition-colors duration-150 hover:text-indigo-300"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{CONTACT.email}</span>
                </a>
              </div>

              <p
                role="status"
                aria-live="polite"
                className="mt-3 min-h-5 text-xs text-zinc-400"
              >
                {downloadFeedback
                  ? 'Placeholder PDF resume downloaded (Adikeshav_M_Resume_Placeholder.pdf).'
                  : 'Downloads a structured PDF resume with clickable verification and project links.'}
              </p>
            </div>
          </motion.div>

          {/* Right Column: Subtle Abstract Visual + Portrait Slot */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="portfolio-card relative flex min-h-[380px] h-full w-full flex-col justify-between overflow-hidden rounded-2xl lg:min-h-[440px]">
              {/* Background photography or uploaded local preview */}
              {previewPhotoUrl ? (
                <img
                  src={previewPhotoUrl}
                  alt={`Preview profile photo of ${PROFILE.name}`}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : !backdropError ? (
                <img
                  src={PROFILE.heroPortraitBackdrop}
                  alt="Editorial dark architectural backdrop for Adikeshav M profile image placeholder"
                  referrerPolicy="no-referrer"
                  decoding="async"
                  onError={() => setBackdropError(true)}
                  className="absolute inset-0 h-full w-full object-cover opacity-70"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-br from-[#171B28] via-[#10131C] to-[#0B0D12]"
                />
              )}

              {/* Subtle abstract concentric rings overlay when no custom photo is previewed */}
              {!previewPhotoUrl ? (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 400 400"
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
                >
                  <circle cx="200" cy="190" r="84" fill="none" stroke="#818CF8" strokeOpacity="0.35" strokeWidth="1" />
                  <circle cx="200" cy="190" r="132" fill="none" stroke="#6366F1" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="4 6" />
                  <circle cx="200" cy="190" r="178" fill="none" stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="1" />
                </svg>
              ) : null}

              {/* Measured scrim ensuring WCAG AA contrast for overlaid typography */}
              <div
                aria-hidden="true"
                className={`absolute inset-0 ${
                  previewPhotoUrl
                    ? 'bg-gradient-to-t from-black/80 via-black/15 to-transparent'
                    : 'bg-gradient-to-t from-[#0B0D12]/90 via-[#0B0D12]/45 to-[#0B0D12]/35'
                }`}
              />

              {/* Top bar inside frame */}
              <div className="relative z-10 flex items-center justify-between px-6 pt-5">
                <span className="font-mono text-xs text-zinc-300">
                  {previewPhotoUrl ? 'Local photo preview' : 'Profile photo placeholder'}
                </span>
                <span className="font-mono text-xs text-indigo-300/90 tabular-nums">3:4</span>
              </div>

              {/* Center monogram placeholder when no custom photo is previewed */}
              {!previewPhotoUrl ? (
                <div className="relative z-10 flex flex-col items-center justify-center px-6 py-10 text-center">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full border border-indigo-300/25 bg-[#0B0D12]/80 shadow-[0_0_40px_-10px_rgba(99,102,241,0.45)] backdrop-blur-sm">
                    <User className="h-9 w-9 text-indigo-200" aria-hidden="true" />
                  </div>
                  <p className="mt-4 font-display text-2xl font-semibold tracking-tight text-zinc-100">
                    {PROFILE.initials}
                  </p>
                  <p className="mt-1 max-w-[22ch] text-xs leading-relaxed text-zinc-300">
                    Portrait slot ready for Adikeshav M&apos;s photograph
                  </p>
                </div>
              ) : (
                <div className="flex-1" />
              )}

              {/* Bottom caption + interactive local photo preview utility */}
              <div className="relative z-10 flex items-end justify-between gap-4 border-t border-white/10 bg-[#0B0D12]/55 px-6 py-4 backdrop-blur-md">
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-semibold text-zinc-100">
                    {PROFILE.name}
                  </p>
                  <p className="truncate text-xs text-zinc-300">
                    B.Tech CSE (AI &amp; ML) · {PROFILE.location}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="sr-only"
                    id="profile-photo-preview-input"
                  />
                  {previewPhotoUrl ? (
                    <button
                      type="button"
                      onClick={handleResetPhoto}
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-white/20 bg-black/50 px-3 py-1.5 text-xs font-medium text-zinc-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/40 hover:bg-black/75"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                  ) : (
                    <label
                      htmlFor="profile-photo-preview-input"
                      className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-md border border-white/20 bg-black/50 px-3 py-1.5 text-xs font-medium text-zinc-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-indigo-400/60 hover:text-indigo-200"
                    >
                      <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Preview Photo</span>
                    </label>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Verified Academic Anchor Row below the Hero Split */}
        <div className="portfolio-card mt-12 grid grid-cols-2 gap-6 rounded-2xl p-5 sm:grid-cols-4 sm:p-6">
          <div>
            <p className="text-xs text-zinc-500">Program</p>
            <p className="mt-1 font-display text-sm font-semibold text-zinc-100 sm:text-base">
              B.Tech CSE (AI &amp; ML)
            </p>
          </div>
          <div>
            <p className="text-xs text-zinc-500">Institution</p>
            <p className="mt-1 font-display text-sm font-semibold text-zinc-100 sm:text-base">
              {PROFILE.university}
            </p>
          </div>
          <div>
            <p className="text-xs text-zinc-500">Graduation</p>
            <p className="mt-1 font-mono text-sm font-medium text-indigo-300 tabular-nums sm:text-base">
              Expected {PROFILE.expectedGraduation}
            </p>
          </div>
          <div>
            <p className="text-xs text-zinc-500">Location</p>
            <p className="mt-1 font-display text-sm font-semibold text-zinc-100 sm:text-base">
              {PROFILE.location}, India
            </p>
          </div>
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div
        aria-hidden="true"
        className="mt-14 overflow-hidden border-y border-white/[0.06] bg-white/[0.01] py-3.5"
      >
        <div className="animate-editorial-marquee flex w-max items-center gap-8 whitespace-nowrap text-sm text-zinc-500 hover:[animation-play-state:paused]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
            (item, idx) => (
              <span key={`${item}-${idx}`} className="inline-flex items-center gap-8">
                <span>{item}</span>
                <span className="text-indigo-400/50">·</span>
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
