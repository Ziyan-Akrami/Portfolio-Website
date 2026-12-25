import { GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export function EducationSection() {
  const { ref, className } = useReveal();

  return (
    <section
      ref={ref}
      id="education"
      aria-labelledby="education-heading"
      className={`scroll-mt-20 border-b border-zinc-200/80 dark:border-zinc-800/80 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs tabular-nums text-blue-700 dark:text-blue-400">
              04
            </p>
            <h2
              id="education-heading"
              className="mt-2 font-display text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl dark:text-white"
            >
              Education
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Academic foundation supporting software engineering and applied AI
              learning.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="space-y-6">
              {portfolioData.education.map((edu) => (
                <article
                  key={edu.id}
                  className="rounded-xl border border-zinc-200/90 bg-white p-6 sm:p-8 dark:border-zinc-800/90 dark:bg-[#101014]"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-zinc-200/80 bg-zinc-50 text-blue-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-blue-400">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-lg font-semibold tracking-tight text-zinc-950 sm:text-xl dark:text-white">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                        {edu.institution}
                      </p>
                      <p className="mt-2 font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                        {edu.status} · Expected graduation {edu.expectedGraduation} ·{' '}
                        {edu.location}
                      </p>
                    </div>
                  </div>

                  <p className="mt-6 max-w-2xl border-t border-zinc-200/70 pt-5 text-sm leading-relaxed text-zinc-600 sm:text-[15px] dark:border-zinc-800/70 dark:text-zinc-300">
                    {edu.summary}
                  </p>

                  {edu.highlights && edu.highlights.length > 0 && (
                    <ul className="mt-4 space-y-2">
                      {edu.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="text-sm text-zinc-700 dark:text-zinc-300"
                        >
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
