import { portfolioData } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export function AIFocusSection() {
  const { ref, className } = useReveal();

  return (
    <section
      ref={ref}
      id="ai-interests"
      aria-labelledby="ai-heading"
      className={`scroll-mt-20 border-b border-zinc-200/80 dark:border-zinc-800/80 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tabular-nums text-blue-700 dark:text-blue-400">
            05
          </p>
          <h2
            id="ai-heading"
            className="mt-2 font-display text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl dark:text-white"
          >
            {portfolioData.aiFocus.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-[15px] dark:text-zinc-400">
            {portfolioData.aiFocus.intro}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 divide-y divide-zinc-200/80 border-t border-zinc-200/80 md:grid-cols-2 md:divide-y-0 md:gap-x-12 lg:grid-cols-3 dark:divide-zinc-800/80 dark:border-zinc-800/80">
          {portfolioData.aiFocus.topics.map((topic) => (
            <article
              key={topic.title}
              className="py-6 md:border-b md:border-zinc-200/80 dark:md:border-zinc-800/80"
            >
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {topic.context}
              </p>
              <h3 className="mt-1.5 font-display text-base font-semibold tracking-tight text-zinc-950 dark:text-white">
                {topic.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {topic.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
