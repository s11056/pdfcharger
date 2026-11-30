/**
 * Detect whether the page can use SharedArrayBuffer (LibreOffice WASM, etc.).
 */
export function isCrossOriginIsolated(): boolean {
  if (typeof window === 'undefined') {
    return true;
  }
  return window.crossOriginIsolated === true;
}

/**
 * Pages served cross-origin isolated, because they run LibreOffice WASM.
 * Every other page is left un-isolated so ad iframes can load.
 * Keep in sync with public/_headers and public/coi-serviceworker.js.
 */
export const ISOLATED_PATH =
  /\/(?:[a-z]{2}(?:-[A-Z]{2})?)\/(?:tools\/(?:word-to-pdf|excel-to-pdf|pptx-to-pdf|rtf-to-pdf|merge-pdf)|workflow|studio)(?:\/|$)/;

export function needsCrossOriginIsolation(pathname: string): boolean {
  return ISOLATED_PATH.test(pathname);
}
