import { Code2, Cpu, Gamepad2, Trophy } from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const INTEREST_ICONS = [Code2, Cpu, Trophy, Gamepad2];

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <SectionHeader index="01." title="About Me" />

            <p className="mt-6 text-lg font-medium leading-relaxed text-[#F5F1E8]">
              {PROFILE.aboutLead}
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#A1A1AA]">
              {PROFILE.aboutBody}
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-[#D6B875]/15 pt-6">
              <div>
                <dt className="text-xs text-[#A1A1AA]">University</dt>
                <dd className="mt-1 text-sm font-medium text-[#F5F1E8]">{PROFILE.university}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#A1A1AA]">Location</dt>
                <dd className="mt-1 text-sm font-medium text-[#F5F1E8]">{PROFILE.location}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#A1A1AA]">Specialization</dt>
                <dd className="mt-1 text-sm font-medium text-[#F5F1E8]">AI &amp; ML</dd>
              </div>
              <div>
                <dt className="text-xs text-[#A1A1AA]">Graduation</dt>
                <dd className="mt-1 font-mono text-sm font-medium text-[#F2D89A] tabular-nums">
                  {PROFILE.expectedGraduation}
                </dd>
              </div>
            </dl>
          </motion.div>

          {/* Interests & Mindset Glass Cards Grid */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PROFILE.interests.map((interest, idx) => {
                const Icon = INTEREST_ICONS[idx % INTEREST_ICONS.length];
                return (
                  <div
                    key={interest.title}
                    className="glass-card-interactive flex flex-col justify-between rounded-2xl p-6 hover:-translate-y-0.5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D6B875]/25 bg-[#D6B875]/10 text-[#F2D89A]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-xs text-[#A1A1AA] tabular-nums">
                          0{idx + 1}
                        </span>
                      </div>
                      <h3 className="mt-4 font-display text-lg font-semibold text-[#F5F1E8]">
                        {interest.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                      {interest.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
