import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds: string[]): string {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? 'home');

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleScrollEnd = () => {
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 40) {
        setActiveId(sectionIds[sectionIds.length - 1]);
      } else if (window.scrollY < 100) {
        setActiveId(sectionIds[0]);
      }
    };

    window.addEventListener('scroll', handleScrollEnd, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollEnd);
    };
  }, [sectionIds]);

  return activeId;
}
