import { useEffect } from 'react';

/**
 * Adds `.in` to every `.reveal` element the first time it scrolls into view.
 * Runs again when `version` changes: content from the API may have added elements.
 */
export function useReveal(version: unknown) {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15 },
    );
    document.querySelectorAll('.reveal:not(.in)').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [version]);
}
