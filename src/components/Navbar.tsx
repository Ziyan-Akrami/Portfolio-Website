import { useEffect, useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import type { Theme } from '../hooks/useTheme';
import { useResume } from './ResumeContext';

interface NavbarProps {
  activeSection: string;
  theme: Theme;
  onToggleTheme: () => void;
}

export function Navbar({ activeSection, theme, onToggleTheme }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { downloadResume, isChecking } = useResume();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'border-b border-zinc-200/80 bg-zinc-50/88 backdrop-blur-md dark:border-zinc-800/80 dark:bg-[#09090b]/88'
          : 'border-b border-transparent bg-zinc-50/75 backdrop-blur-sm dark:bg-[#09090b]/75'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Brand monogram */}
        <a
          href="#home"
          onClick={handleNavClick}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-zinc-900 transition-opacity hover:opacity-80 dark:text-zinc-100"
          aria-label="Ziyan Akrami — Back to top"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-zinc-300 bg-zinc-900 font-display text-xs font-bold tracking-tight text-zinc-50 dark:border-zinc-700 dark:bg-zinc-100 dark:text-zinc-950">
            {portfolioData.brand.monogram}
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-tight sm:inline lg:hidden xl:inline">
            {portfolioData.brand.fullName}
          </span>
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 lg:flex xl:gap-6"
        >
          {portfolioData.nav.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'true' : undefined}
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm transition-colors duration-150 ${
                  isActive
                    ? 'font-medium text-zinc-950 dark:text-white'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-blue-700 transition-transform duration-200 dark:bg-blue-400 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
            }
            title={
              theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
            }
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-white"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={downloadResume}
            disabled={isChecking}
            className="hidden h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-zinc-900 px-4 text-xs font-medium text-white transition-colors hover:bg-zinc-800 disabled:opacity-60 sm:inline-flex dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            {isChecking ? 'Checking…' : portfolioData.resume.label}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-800 transition-colors hover:bg-zinc-100 lg:hidden dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Accessible mobile menu */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-zinc-200 bg-zinc-50 px-5 pb-6 pt-3 lg:hidden dark:border-zinc-800 dark:bg-[#09090b]"
        >
          <ul className="flex flex-col divide-y divide-zinc-200/70 dark:divide-zinc-800/70">
            {portfolioData.nav.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={handleNavClick}
                    aria-current={isActive ? 'true' : undefined}
                    className={`flex min-h-11 items-center justify-between text-base transition-colors ${
                      isActive
                        ? 'font-medium text-blue-700 dark:text-blue-400'
                        : 'text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              void downloadResume();
            }}
            disabled={isChecking}
            className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-zinc-900 px-4 text-sm font-medium text-white transition-colors hover:bg-zinc-800 disabled:opacity-60 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            {isChecking ? 'Checking…' : portfolioData.resume.label}
          </button>
        </nav>
      )}
    </header>
  );
}
