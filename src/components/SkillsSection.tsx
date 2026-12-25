import { useState, type ElementType } from 'react';
import {
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  Terminal,
  Wrench,
} from 'lucide-react';
import { portfolioData, type SkillCategoryId } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

const CATEGORY_ICONS: Record<SkillCategoryId, ElementType> = {
  web: Code2,
  programming: Terminal,
  ai: BrainCircuit,
  tools: Wrench,
  professional: BriefcaseBusiness,
};

export function SkillsSection() {
  const { ref, className } = useReveal();
  const [selectedCategory, setSelectedCategory] = useState<'all' | SkillCategoryId>(
    'all'
  );

  const visibleCategories =
    selectedCategory === 'all'
      ? portfolioData.skills
      : portfolioData.skills.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      ref={ref}
      id="skills"
      aria-labelledby="skills-heading"
      className={`scroll-mt-20 border-b border-zinc-200/80 dark:border-zinc-800/80 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-xs tabular-nums text-blue-700 dark:text-blue-400">
              02
            </p>
            <h2
              id="skills-heading"
              className="mt-2 font-display text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl dark:text-white"
            >
              Skills &amp; Capabilities
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Represented honestly by current familiarity—separating practical
              workplace experience from areas I am actively studying.
            </p>
          </div>

          {/* Interactive category filter */}
          <div
            role="tablist"
            aria-label="Filter skill categories"
            className="flex flex-wrap gap-1 rounded-lg bg-zinc-200/60 p-1 dark:bg-zinc-900"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`min-h-9 whitespace-nowrap rounded-md px-3 text-xs font-medium transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-white text-zinc-950 shadow-sm dark:bg-zinc-800 dark:text-white'
                  : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              All
            </button>
            {portfolioData.skills.map((category) => {
              const isSelected = selectedCategory === category.id;
              const shortLabel =
                category.id === 'programming'
                  ? 'DSA & C++'
                  : category.id === 'ai'
                    ? 'AI & ML'
                    : category.id === 'web'
                      ? 'Web'
                      : category.id === 'tools'
                        ? 'Tools'
                        : 'Professional';
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`min-h-9 whitespace-nowrap rounded-md px-3 text-xs font-medium transition-colors ${
                    isSelected
                      ? 'bg-white text-zinc-950 shadow-sm dark:bg-zinc-800 dark:text-white'
                      : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                  }`}
                >
                  {shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`mt-12 grid gap-6 ${
            visibleCategories.length === 1
              ? 'grid-cols-1 max-w-2xl'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id];
            const isWide =
              selectedCategory === 'all' && category.id === 'professional';
            return (
              <article
                key={category.id}
                className={`flex flex-col rounded-xl border border-zinc-200/90 bg-white p-6 dark:border-zinc-800/90 dark:bg-[#101014] ${
                  isWide ? 'md:col-span-2' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-base font-semibold tracking-tight text-zinc-950 dark:text-white">
                      {category.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {category.summary}
                    </p>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200/80 bg-zinc-50 text-blue-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-blue-400">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <ul
                  className={`mt-6 border-t border-zinc-200/70 pt-4 dark:border-zinc-800/70 ${
                    isWide
                      ? 'grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2'
                      : 'space-y-3.5'
                  }`}
                >
                  {category.items.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3"
                    >
                      <div className="min-w-0">
                        <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                          {skill.name}
                        </span>
                        {skill.note && (
                          <p className="text-xs text-zinc-500 dark:text-zinc-400">
                            {skill.note}
                          </p>
                        )}
                      </div>
                      <span className="shrink-0 text-xs text-zinc-500 dark:text-zinc-400">
                        {skill.level}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
