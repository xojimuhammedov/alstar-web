import { createContext, useContext, useEffect, useState } from 'react';
import { API_URL, fetchContent } from '../config/api';
import { applyContent } from '../content/live';

/** True until the API has answered (or failed); always false without an API. */
export const ContentPendingContext = createContext(false);
export const useContentPending = () => useContext(ContentPendingContext);

/**
 * Loads the admin's current content once the page is on screen and re-renders the app
 * with it. The page was built with the same content, so nothing moves unless something
 * was edited since. If the API is down, the page simply stays as built.
 */
export function useLiveContent() {
  const [state, setState] = useState({ version: 0, pending: API_URL !== '' });

  useEffect(() => {
    if (!API_URL) return;
    const ctrl = new AbortController();
    const timer = window.setTimeout(() => ctrl.abort(), 10_000);
    fetchContent(ctrl.signal)
      .then((content) => {
        applyContent(content);
        setState({ version: 1, pending: false });
      })
      .catch((error: unknown) => {
        if (ctrl.signal.aborted && ctrl.signal.reason === 'unmounted') return;
        console.warn('Content API is not available, showing the built content.', error);
        setState({ version: 0, pending: false });
      })
      .finally(() => window.clearTimeout(timer));
    return () => {
      window.clearTimeout(timer);
      ctrl.abort('unmounted');
    };
  }, []);

  return state;
}
