import { ArrowUp } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200/80 bg-zinc-50 dark:border-zinc-800/80 dark:bg-[#09090b]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded border border-zinc-300 bg-zinc-900 font-display text-[11px] font-bold text-zinc-50 dark:border-zinc-700 dark:bg-zinc-100 dark:text-zinc-950">
            {portfolioData.brand.monogram}
          </span>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            © {year} {portfolioData.personal.fullName} ·{' '}
            {portfolioData.personal.shortLocation}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-zinc-600 dark:text-zinc-400">
          <a
            href="#about"
            className="transition-colors hover:text-zinc-950 dark:hover:text-white"
          >
            About
          </a>
          <a
            href="#skills"
            className="transition-colors hover:text-zinc-950 dark:hover:text-white"
          >
            Skills
          </a>
          <a
            href="#projects"
            className="transition-colors hover:text-zinc-950 dark:hover:text-white"
          >
            Projects
          </a>
          <a
            href={`mailto:${portfolioData.personal.email}`}
            className="transition-colors hover:text-zinc-950 dark:hover:text-white"
          >
            Email
          </a>
          <a
            href="#home"
            aria-label="Back to top"
            className="inline-flex items-center gap-1 font-medium text-zinc-800 transition-colors hover:text-blue-700 dark:text-zinc-200 dark:hover:text-blue-400"
          >
            Top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
