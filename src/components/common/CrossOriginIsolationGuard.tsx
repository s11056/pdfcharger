'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { needsCrossOriginIsolation } from '@/lib/utils/cross-origin-isolated';

const RELOADED_KEY = 'coi-reloaded';

/**
 * Isolation comes from response headers, so it only applies to full page loads.
 * After an in-app navigation into a page that needs it, reload once to pick the
 * headers up. The session flag stops a reload loop on hosts that don't send them.
 */
export function CrossOriginIsolationGuard() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.crossOriginIsolated || !needsCrossOriginIsolation(pathname)) return;
    if ('__TAURI_INTERNALS__' in window || '__TAURI__' in window) return;
    try {
      if (sessionStorage.getItem(RELOADED_KEY) === pathname) return;
      sessionStorage.setItem(RELOADED_KEY, pathname);
    } catch {
      return;
    }
    window.location.reload();
  }, [pathname]);

  return null;
}
