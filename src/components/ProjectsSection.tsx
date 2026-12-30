import { useEffect, useState } from 'react';
import { ArrowUpRight, ExternalLink, Film, Layers, X } from 'lucide-react';
import { motion } from 'motion/react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

function ProjectVisual({
  project,
  className = '',
  lazy = true,
}: {
  project: ProjectItem;
  className?: string;
  lazy?: boolean;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  if (imageFailed) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#171B26] via-[#11141C] to-[#0B0D12] p-8 text-center ${className}`}
      >
        {project.id === 'rescreen' ? (
          <Film className="h-9 w-9 text-indigo-400" aria-hidden="true" />
        ) : (
          <Layers className="h-9 w-9 text-indigo-400" aria-hidden="true" />
        )}
        <p className="mt-3 font-display text-lg font-semibold text-zinc-100">
          {project.title}
        </p>
        <p className="mt-1 text-xs text-zinc-400">{project.subtitle}</p>
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt={project.imageAlt}
      referrerPolicy="no-referrer"
      loading={lazy ? 'lazy' : undefined}
      decoding="async"
      onError={() => setImageFailed(true)}
      className={`h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] ${className}`}
    />
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-t border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          index="04."
          title="Projects"
          description="Selected projects built and explored during undergraduate studies."
        />

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="portfolio-card-interactive group flex flex-col overflow-hidden rounded-2xl hover:-translate-y-0.5"
            >
              {/* Media-first 4:3 visual */}
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                aria-label={`Open details for ${project.title}`}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#090B10] text-left focus-visible:outline-offset-[-3px]"
              >
                <ProjectVisual project={project} />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0D12]/85 via-black/20 to-transparent"
                />
                <div className="absolute right-5 bottom-4 left-5 flex items-center justify-between text-xs text-zinc-300">
                  <span className="rounded bg-[#0B0D12]/70 px-2 py-0.5 font-mono text-indigo-300 tabular-nums backdrop-blur-sm">
                    {project.index}
                  </span>
                  <span className="transition-colors duration-150 group-hover:text-indigo-300">
                    Inspect project
                  </span>
                </div>
              </button>

              {/* Editorial content */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs font-medium text-indigo-300/90">
                    {project.subtitle}
                  </p>

                  <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-zinc-50 sm:text-2xl">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex min-h-10 items-center text-sm font-medium text-zinc-300 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-indigo-300"
                  >
                    View Details
                  </button>

                  {project.liveUrl || project.githubUrl ? (
                    <div className="flex flex-wrap items-center gap-2">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-[#6366F1] px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#7578F7]"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}

                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-white/15 bg-[#171B26] px-3.5 py-2 text-xs font-medium text-zinc-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-indigo-400/50 hover:text-indigo-200"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  ) : (
                    <span className="text-xs text-zinc-400">
                      {project.availabilityNote}
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Accessible Project Detail Modal */}
      {selectedProject ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="portfolio-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border-white/15"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#090B10]">
              <ProjectVisual project={selectedProject} lazy={false} />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11141C] via-black/25 to-black/30"
              />
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-black/70 text-zinc-100 transition-colors duration-150 hover:border-white/40 hover:bg-black"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs text-zinc-400">
                <span className="font-mono text-indigo-300 tabular-nums">
                  {selectedProject.index}
                </span>
                <span aria-hidden="true" className="mx-2 text-zinc-600">
                  ·
                </span>
                <span>{selectedProject.subtitle}</span>
              </p>

              <h3
                id="project-modal-title"
                className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-50"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-4 text-base leading-relaxed text-zinc-300">
                {selectedProject.overview}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
                {selectedProject.liveUrl || selectedProject.githubUrl ? (
                  <div className="flex flex-wrap items-center gap-3">
                    {selectedProject.liveUrl ? (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#6366F1] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#7578F7]"
                      >
                        <span>Open Live Demo</span>
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : null}

                    {selectedProject.githubUrl ? (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={
                          selectedProject.liveUrl
                            ? 'inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/15 bg-[#171B26] px-5 py-2.5 text-sm font-medium text-zinc-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-indigo-400/50 hover:text-indigo-200'
                            : 'inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#6366F1] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#7578F7]'
                        }
                      >
                        <span>Open GitHub Repository</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                ) : (
                  <p className="text-sm text-zinc-400">
                    {selectedProject.availabilityNote}
                  </p>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/15 px-5 py-2.5 text-sm font-medium text-zinc-200 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/30 hover:text-white"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
