import { GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import { EDUCATION } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function EducationSection() {
  return (
    <section
      id="education"
      className="scroll-mt-20 border-t border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="02."
          title="Education"
          description="Academic timeline across undergraduate engineering studies and pre-university schooling."
        />

        <ol className="mt-12 space-y-4">
          {EDUCATION.map((item, index) => (
            <motion.li
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="portfolio-card-interactive grid grid-cols-1 gap-4 rounded-2xl p-6 md:grid-cols-12 md:items-center md:gap-8 sm:px-7"
            >
              <div className="flex items-center gap-3 md:col-span-3">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-indigo-400/20 bg-indigo-500/10 text-indigo-300">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="inline-flex rounded-full border border-indigo-400/20 bg-indigo-500/10 px-3 py-1 font-mono text-xs font-medium text-indigo-200 tabular-nums">
                  {item.period}
                </span>
              </div>

              <div className="md:col-span-6">
                <h3 className="font-display text-xl font-semibold tracking-tight text-zinc-100">
                  {item.degree}
                </h3>
                <p className="mt-1.5 text-sm text-zinc-400">
                  <span>{item.institution}</span>
                  {item.location ? (
                    <>
                      <span aria-hidden="true" className="mx-2 text-zinc-600">
                        ·
                      </span>
                      <span>{item.location}</span>
                    </>
                  ) : null}
                </p>
              </div>

              <div className="md:col-span-3 md:text-right">
                <p className="font-mono text-sm text-zinc-300 tabular-nums">
                  {item.detail}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
