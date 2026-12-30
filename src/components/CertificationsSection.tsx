import { ArrowUpRight, Award, BadgeCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="scroll-mt-20 border-t border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="05."
          title="Certifications"
          description="Verified credentials and completed courses across AI fundamentals and modern developer workflows."
        />

        <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, index) => (
            <motion.li
              key={cert.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.4,
                delay: index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="portfolio-card-interactive flex flex-col justify-between rounded-2xl p-6 hover:-translate-y-0.5 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex rounded-full border border-indigo-400/20 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-200">
                    {cert.issuer}
                  </span>
                  <Award className="h-4 w-4 shrink-0 text-indigo-400/80" aria-hidden="true" />
                </div>

                <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-zinc-50">
                  {cert.title}
                </h3>

                <p className="mt-2 font-mono text-xs text-zinc-400 tabular-nums">
                  Completed {cert.date}
                </p>

                {cert.credentialId ? (
                  <p className="mt-3 inline-flex max-w-full rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300 break-all">
                    Credential ID: {cert.credentialId}
                  </p>
                ) : null}
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/[0.08] pt-4">
                {cert.verificationUrl ? (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-white/15 bg-[#171B26] px-4 py-2 text-xs font-medium text-zinc-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-indigo-400/60 hover:text-indigo-200"
                  >
                    <span>Verify Certificate</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
                    <BadgeCheck className="h-4 w-4 text-indigo-400/80" aria-hidden="true" />
                    <span>Issued {cert.date}</span>
                  </span>
                )}
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
