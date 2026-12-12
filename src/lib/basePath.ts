/** Sub-path the site is served from (see next.config.ts). Empty locally. */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Prefix a file in /public with the base path. next/link adds it to page links
 * automatically, but image and video `src` strings need it added by hand.
 */
export function withBasePath(path: string): string {
  return `${basePath}${path}`;
}
