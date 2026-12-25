import { useEffect, useState } from 'react';
import { ArrowUpRight, FolderKanban, Github, X } from 'lucide-react';
import { portfolioData, type ProjectItem } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export function ProjectsSection() {
  const { ref, className } = useReveal();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const hasProjects = portfolioData.projects.length > 0;

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section
      ref={ref}
      id="projects"
      aria-labelledby="projects-heading"
      className={`scroll-mt-20 border-b border-zinc-200/80 dark:border-zinc-800/80 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tabular-nums text-blue-700 dark:text-blue-400">
            06
          </p>
          <h2
            id="projects-heading"
            className="mt-2 font-display text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl dark:text-white"
          >
            Projects
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-[15px] dark:text-zinc-400">
            A dedicated space for real builds as they are completed and verified.
            Planned learning ideas are kept clearly separate below.
          </p>
        </div>

        {/* Published projects OR tasteful in-progress state */}
        {hasProjects ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {portfolioData.projects.map((project) => (
              <article
                key={project.id}
                className="flex h-full flex-col overflow-hidden rounded-xl border border-zinc-200/90 bg-white transition-colors hover:border-zinc-300 dark:border-zinc-800/90 dark:bg-[#101014] dark:hover:border-zinc-700"
              >
                {project.screenshot && (
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`View screenshot of ${project.name}`}
                    className="group relative aspect-video w-full overflow-hidden border-b border-zinc-200/80 bg-zinc-100 text-left dark:border-zinc-800/80 dark:bg-zinc-900"
                  >
                    <img
                      src={project.screenshot}
                      alt={project.screenshotAlt || project.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>
                )}

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {project.status}
                    {project.year ? ` · ${project.year}` : ''}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
                    {project.name}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {project.description}
                  </p>

                  {project.techStack.length > 0 && (
                    <p className="mt-5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      {project.techStack.join(' · ')}
                    </p>
                  )}

                  {(project.githubUrl || project.liveUrl) && (
                    <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-zinc-200/70 pt-4 dark:border-zinc-800/70">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-9 items-center gap-1.5 text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                          Source Code
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-9 items-center gap-1.5 text-sm font-medium text-blue-700 transition-colors hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                        >
                          Live Demo
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-xl border border-dashed border-zinc-300 bg-white/70 p-8 sm:p-10 dark:border-zinc-800 dark:bg-[#101014]/70">
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-blue-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-blue-400">
                <FolderKanban className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="max-w-xl">
                <h3 className="font-display text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
                  Projects in progress
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  I am actively building my technical portfolio and prefer to
                  publish only genuine, working projects rather than placeholder
                  demos. Completed builds with source links and screenshots will
                  appear here soon.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Clearly distinguished proposed ideas */}
        <div className="mt-14">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-display text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              Proposed learning projects
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Planned practice roadmap — not yet completed
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {portfolioData.projectIdeas.map((idea, index) => (
              <article
                key={idea.id}
                className="flex flex-col rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-5 dark:border-zinc-800/80 dark:bg-[#0d0d11]"
              >
                <p className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                  Idea {String(index + 1).padStart(2, '0')} · {idea.focus}
                </p>
                <h4 className="mt-2 font-display text-[15px] font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                  {idea.name}
                </h4>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {idea.description}
                </p>
                <p className="mt-4 border-t border-zinc-200/70 pt-3 font-mono text-xs text-zinc-500 dark:border-zinc-800/70 dark:text-zinc-400">
                  {idea.plannedStack.join(' · ')}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Screenshot lightbox for future projects */}
      {selectedProject && selectedProject.screenshot && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.name}
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProject(null);
          }}
        >
          <div className="relative w-full max-w-4xl overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 shadow-2xl">
            <div className="flex items-center justify-between border-b border-zinc-800 px-5 py-3.5">
              <p className="text-sm font-medium text-zinc-100">
                {selectedProject.name}
              </p>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close preview"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <img
              src={selectedProject.screenshot}
              alt={selectedProject.screenshotAlt || selectedProject.name}
              referrerPolicy="no-referrer"
              className="max-h-[75vh] w-full object-contain bg-zinc-950"
            />
          </div>
        </div>
      )}
    </section>
  );
}
