const DEFAULT_SITE_URL = "https://dialdaur.vercel.app";

export const SITE_NAME = "DialDaur";

/**
 * Returns the canonical public base URL (no trailing slash).
 * Uses NEXT_PUBLIC_SITE_URL (or SITE_URL) when configured for a custom domain,
 * defaulting to https://dialdaur.vercel.app.
 */
export function getSiteUrl() {
  const configured =
    process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL;
  if (!configured) return DEFAULT_SITE_URL;

  try {
    const url = new URL(
      configured.startsWith("http") ? configured : `https://${configured}`
    );
    return url.origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}
