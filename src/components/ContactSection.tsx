import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';
import { useResume } from './ResumeContext';

export function ContactSection() {
  const { ref, className } = useReveal();
  const { downloadResume, isChecking } = useResume();
  const [copied, setCopied] = useState(false);

  const githubUrl = portfolioData.socialLinks.github.trim();
  const linkedinUrl = portfolioData.socialLinks.linkedin.trim();
  const hasSocialLinks = Boolean(githubUrl || linkedinUrl);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.personal.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard API unavailable; mailto link remains available
    }
  };

  return (
    <section
      ref={ref}
      id="contact"
      aria-labelledby="contact-heading"
      className={`scroll-mt-20 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tabular-nums text-blue-700 dark:text-blue-400">
              07
            </p>
            <h2
              id="contact-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white"
            >
              {portfolioData.contact.heading}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-300">
              {portfolioData.contact.description}
            </p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
              {portfolioData.contact.note}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl border border-zinc-200/90 bg-white p-6 sm:p-7 dark:border-zinc-800/90 dark:bg-[#101014]">
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Direct email
              </p>
              <a
                href={`mailto:${portfolioData.personal.email}`}
                className="mt-1.5 inline-flex items-center gap-2 break-all font-display text-base font-semibold text-zinc-950 transition-colors hover:text-blue-700 sm:text-lg dark:text-white dark:hover:text-blue-400"
              >
                {portfolioData.personal.email}
              </a>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <a
                  href={`mailto:${portfolioData.personal.email}`}
                  className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-lg bg-blue-700 px-5 text-sm font-medium text-white transition-colors hover:bg-blue-800 dark:bg-blue-500 dark:text-zinc-950 dark:hover:bg-blue-400"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Send Email
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-lg border border-zinc-300 bg-transparent px-4 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
                >
                  {copied ? (
                    <>
                      <Check
                        className="h-4 w-4 text-emerald-600 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-zinc-200/70 pt-5 dark:border-zinc-800/70">
                <button
                  type="button"
                  onClick={downloadResume}
                  disabled={isChecking}
                  className="inline-flex min-h-9 items-center gap-1.5 text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-950 disabled:opacity-60 dark:text-zinc-300 dark:hover:text-white"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  {isChecking ? 'Checking…' : portfolioData.resume.label}
                </button>

                {hasSocialLinks && githubUrl && (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-9 items-center gap-1.5 text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}

                {hasSocialLinks && linkedinUrl && (
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-9 items-center gap-1.5 text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
                  >
                    <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                    LinkedIn
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
