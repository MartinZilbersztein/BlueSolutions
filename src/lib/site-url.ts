/**
 * Public URL of the site, used for canonical links, sitemap and social previews.
 * Set NEXT_PUBLIC_SITE_URL once there is a domain (e.g. https://bluesolutions.com.ar).
 * On Vercel, it falls back to the project's production URL.
 */
export function getSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel}`;

  return "http://localhost:3000";
}
