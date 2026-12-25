import { useState } from 'react';
import { ArrowDownRight, Download, Mail } from 'lucide-react';
import { heroArtwork, portfolioData } from '../data/portfolio';
import type { Theme } from '../hooks/useTheme';
import { useResume } from './ResumeContext';

interface HeroSectionProps {
  theme: Theme;
}

export function HeroSection({ theme }: HeroSectionProps) {
  const { downloadResume, isChecking } = useResume();
  const [imageError, setImageError] = useState(false);

  const hasCustomPhoto = Boolean(portfolioData.personal.profilePhoto.trim());
  const artworkSrc = theme === 'dark' ? heroArtwork.dark : heroArtwork.light;
  const mediaSrc = hasCustomPhoto ? portfolioData.personal.profilePhoto : artworkSrc;
  const mediaAlt = hasCustomPhoto
    ? portfolioData.personal.profilePhotoAlt
    : 'Abstract geometric network structure symbolizing software architecture and artificial intelligence';

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative scroll-mt-20 border-b border-zinc-200/80 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-5 pb-14 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: primary typography & actions */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="hero-enter text-sm font-medium text-blue-700 dark:text-blue-400">
              {portfolioData.personal.headline}
            </p>

            <h1
              id="hero-heading"
              className="hero-enter hero-enter-delay-1 mt-4 font-display text-[clamp(2.4rem,5vw,4rem)] font-bold leading-[1.08] tracking-[-0.03em] text-zinc-950 dark:text-white"
            >
              {portfolioData.personal.greeting}
            </h1>

            <p className="hero-enter hero-enter-delay-2 mt-6 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-[17px] dark:text-zinc-300">
              {portfolioData.personal.supportingText}
            </p>

            <div className="hero-enter hero-enter-delay-3 mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-lg bg-blue-700 px-6 text-sm font-medium text-white transition-colors hover:bg-blue-800 dark:bg-blue-500 dark:text-zinc-950 dark:hover:bg-blue-400"
              >
                Explore My Work
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-lg border border-zinc-300 bg-white px-6 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-400 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900/60 dark:text-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Contact Me
              </a>
            </div>

            <div className="hero-enter hero-enter-delay-3 mt-5">
              <button
                type="button"
                onClick={downloadResume}
                disabled={isChecking}
                className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-zinc-600 underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-zinc-950 hover:decoration-zinc-950 disabled:opacity-60 dark:text-zinc-400 dark:decoration-zinc-700 dark:hover:text-white dark:hover:decoration-white"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                {isChecking ? 'Checking resume file…' : 'Download Resume (PDF)'}
              </button>
            </div>
          </div>

          {/* Right column: abstract geometric artwork / optional portrait slot */}
          <div className="hero-enter hero-enter-delay-2 lg:col-span-5">
            <div className="relative flex h-full min-h-[260px] w-full overflow-hidden rounded-2xl border border-zinc-200/90 bg-zinc-100 sm:min-h-[340px] lg:min-h-[380px] dark:border-zinc-800/90 dark:bg-[#0e0e12]">
              {!imageError ? (
                <img
                  key={mediaSrc}
                  src={mediaSrc}
                  alt={mediaAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover transition-opacity duration-300"
                />
              ) : (
                <div
                  className="flex h-full w-full items-center justify-center bg-gradient-to-br from-zinc-100 via-zinc-200/60 to-blue-100/50 dark:from-[#0c0c10] dark:via-[#11131a] dark:to-blue-950/35"
                  aria-hidden="true"
                >
                  <svg
                    viewBox="0 0 320 240"
                    className="h-full w-full max-w-sm opacity-80"
                    fill="none"
                  >
                    <g
                      stroke="currentColor"
                      className="text-zinc-400 dark:text-zinc-600"
                      strokeWidth="0.75"
                    >
                      <path d="M40 160 L120 80 L220 110 L280 50" />
                      <path d="M80 200 L160 120 L250 160" />
                      <path d="M120 80 L160 120 L220 110" />
                      <path d="M40 160 L80 200 L160 120" />
                      <path d="M120 80 L160 40 L280 50" />
                    </g>
                    <g className="fill-blue-600 dark:fill-blue-400">
                      <circle cx="120" cy="80" r="3" />
                      <circle cx="160" cy="120" r="3.5" />
                      <circle cx="220" cy="110" r="2.5" />
                      <circle cx="280" cy="50" r="2.5" />
                      <circle cx="80" cy="200" r="2.5" />
                    </g>
                  </svg>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/5 dark:ring-white/5"
              />
            </div>
          </div>
        </div>

        {/* Full-width quiet summary strip below the hero split */}
        <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-zinc-200/80 pt-7 sm:mt-16 lg:grid-cols-4 dark:border-zinc-800/80">
          <div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Location</p>
            <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-100">
              {portfolioData.personal.location}
            </p>
          </div>
          <div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Degree</p>
            <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-100">
              BCA · Final Year
            </p>
          </div>
          <div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Expected Graduation
            </p>
            <p className="mt-1 font-mono text-sm font-medium tabular-nums text-zinc-900 dark:text-zinc-100">
              {portfolioData.personal.expectedGraduation}
            </p>
          </div>
          <div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Languages</p>
            <p className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-100">
              {portfolioData.personal.languages.join(' · ')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
