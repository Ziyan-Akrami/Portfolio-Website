import { portfolioData } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export function ExperienceSection() {
  const { ref, className } = useReveal();

  return (
    <section
      ref={ref}
      id="experience"
      aria-labelledby="experience-heading"
      className={`scroll-mt-20 border-b border-zinc-200/80 dark:border-zinc-800/80 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs tabular-nums text-blue-700 dark:text-blue-400">
              03
            </p>
            <h2
              id="experience-heading"
              className="mt-2 font-display text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl dark:text-white"
            >
              Experience
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Hands-on operational background built around reliability, clear
              procedures, and consistent daily execution.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="space-y-6">
              {portfolioData.experience.map((item) => {
                const metaParts = [
                  item.organization?.trim(),
                  item.period?.trim() || item.duration,
                  item.location?.trim(),
                ].filter(Boolean);

                return (
                  <article
                    key={item.id}
                    className="rounded-xl border border-zinc-200/90 bg-white p-6 sm:p-8 dark:border-zinc-800/90 dark:bg-[#101014]"
                  >
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                      <h3 className="font-display text-lg font-semibold tracking-tight text-zinc-950 sm:text-xl dark:text-white">
                        {item.role}
                      </h3>
                      <p className="shrink-0 font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
                        {metaParts.join(' · ')}
                      </p>
                    </div>

                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-[15px] dark:text-zinc-300">
                      {item.summary}
                    </p>

                    <div className="mt-6 border-t border-zinc-200/70 pt-6 dark:border-zinc-800/70">
                      <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                        Key responsibilities
                      </p>
                      <ul className="mt-3.5 space-y-2.5">
                        {item.responsibilities.map((responsibility) => (
                          <li
                            key={responsibility}
                            className="flex items-start gap-3 text-sm leading-relaxed text-zinc-700 sm:text-[15px] dark:text-zinc-300"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-blue-700 dark:bg-blue-400"
                            />
                            <span>{responsibility}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
