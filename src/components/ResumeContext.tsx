import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { FileText, Mail, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

interface ResumeContextValue {
  downloadResume: () => Promise<void>;
  isChecking: boolean;
}

const ResumeContext = createContext<ResumeContextValue>({
  downloadResume: async () => {},
  isChecking: false,
});

export function useResume() {
  return useContext(ResumeContext);
}

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [isChecking, setIsChecking] = useState(false);
  const [showUnavailable, setShowUnavailable] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const downloadResume = useCallback(async () => {
    setIsChecking(true);
    try {
      const response = await fetch(portfolioData.resume.path, {
        method: 'HEAD',
        cache: 'no-store',
      });

      const contentType = response.headers.get('content-type') ?? '';
      const isRealPdf =
        response.ok &&
        (contentType.includes('application/pdf') ||
          contentType.includes('application/octet-stream'));

      if (isRealPdf) {
        const link = document.createElement('a');
        link.href = portfolioData.resume.path;
        link.download = portfolioData.resume.fileName;
        document.body.appendChild(link);
        link.click();
        link.remove();
        return;
      }

      setShowUnavailable(true);
    } catch {
      setShowUnavailable(true);
    } finally {
      setIsChecking(false);
    }
  }, []);

  useEffect(() => {
    if (!showUnavailable) return;
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowUnavailable(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showUnavailable]);

  const mailtoSubject = encodeURIComponent('Resume Request — Ziyan Akrami');

  return (
    <ResumeContext.Provider value={{ downloadResume, isChecking }}>
      {children}

      {showUnavailable && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowUnavailable(false);
          }}
        >
          <div className="w-full max-w-md rounded-xl border border-zinc-200 bg-white p-6 text-zinc-900 shadow-2xl dark:border-zinc-800 dark:bg-[#111115] dark:text-zinc-100">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-blue-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-blue-400">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3
                    id="resume-modal-title"
                    className="text-base font-semibold tracking-tight"
                  >
                    Resume PDF not yet attached
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    No fake download triggered
                  </p>
                </div>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setShowUnavailable(false)}
                aria-label="Close dialog"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              The file{' '}
              <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-xs text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100">
                {portfolioData.resume.fileName}
              </code>{' '}
              has not been added to the site yet. If you are a recruiter, you
              can request an up-to-date copy directly via email.
            </p>

            <p className="mt-3 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
              Site owner note: place the PDF at{' '}
              <code className="font-mono">{portfolioData.resume.repoLocation}</code>{' '}
              to enable direct downloads automatically.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowUnavailable(false)}
                className="h-10 rounded-lg border border-zinc-200 px-4 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                Close
              </button>
              <a
                href={`mailto:${portfolioData.personal.email}?subject=${mailtoSubject}`}
                onClick={() => setShowUnavailable(false)}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-blue-700 px-4 text-sm font-medium text-white transition-colors hover:bg-blue-800 dark:bg-blue-500 dark:text-zinc-950 dark:hover:bg-blue-400"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Request via Email
              </a>
            </div>
          </div>
        </div>
      )}
    </ResumeContext.Provider>
  );
}
