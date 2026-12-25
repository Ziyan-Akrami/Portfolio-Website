import { portfolioData } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export function AboutSection() {
  const { ref, className } = useReveal();

  return (
    <section
      ref={ref}
      id="about"
      aria-labelledby="about-heading"
      className={`scroll-mt-20 border-b border-zinc-200/80 dark:border-zinc-800/80 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs tabular-nums text-blue-700 dark:text-blue-400">
              01
            </p>
            <h2
              id="about-heading"
              className="mt-2 font-display text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl dark:text-white"
            >
              About
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {portfolioData.about.heading}
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="space-y-5 text-[15px] leading-[1.72] text-zinc-700 sm:text-base dark:text-zinc-300">
              {portfolioData.about.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="max-w-2xl">
                  {paragraph}
                </p>
              ))}
            </div>

            <dl className="mt-12 grid grid-cols-1 gap-x-10 gap-y-6 border-t border-zinc-200/80 pt-8 sm:grid-cols-2 dark:border-zinc-800/80">
              {portfolioData.about.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-xs text-zinc-500 dark:text-zinc-400">
                    {fact.label}
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium leading-snug text-zinc-900 dark:text-zinc-100">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
