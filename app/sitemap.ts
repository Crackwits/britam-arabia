import type { MetadataRoute } from "next";
import { strapiGet } from "@/components/lib/api";
import { SITE_URL } from "@/components/lib/settings";
import { DEFAULT_LOCALE, SUPPORTED_LOCALES, isSupportedLocale } from "@/components/lib/locales";

// Regenerated hourly, so new CMS entries show up without a redeploy
export const revalidate = 3600;

const BASE_URL = SITE_URL.replace(/\/+$/, "");

const STATIC_PATHS = [
  "",
  "/our-approach",
  "/our-journey",
  "/life-at-britam",
  "/insights",
  "/faq",
  "/contact-us",
  "/assess-risk",
  "/privacy-policy",
  "/terms-conditions",
  "/cookies-policy",
];

// Strapi collection -> URL prefix of its [slug] pages
const COLLECTIONS = [
  { contentType: "critical-projects", path: "/critical-environments" },
  { contentType: "insights", path: "/insights" },
  { contentType: "careers", path: "/careers" },
];

type SlugEntry = {
  slug: string;
  updatedAt?: string;
  localizations?: { slug?: string; locale?: string }[];
};

// `localePaths` maps each locale to its own path (Strapi slugs can differ per locale);
// a locale missing from it gets no alternate. Static pages use the same path everywhere.
function entry(
  path: string,
  lastModified?: string,
  localePaths?: Partial<Record<string, string>>
): MetadataRoute.Sitemap[number] {
  const paths = localePaths ?? Object.fromEntries(SUPPORTED_LOCALES.map((l) => [l, path]));
  return {
    url: `${BASE_URL}/${DEFAULT_LOCALE}${path}`,
    lastModified: lastModified ? new Date(lastModified) : undefined,
    alternates: {
      languages: Object.fromEntries(
        SUPPORTED_LOCALES.filter((l) => paths[l]).map((l) => [l, `${BASE_URL}/${l}${paths[l]}`])
      ),
    },
  };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const dynamicEntries = await Promise.all(
    COLLECTIONS.map(async ({ contentType, path }) => {
      try {
        const res = await strapiGet<{ data: SlugEntry[] }>(contentType, {
          locale: DEFAULT_LOCALE,
          "fields[0]": "slug",
          "fields[1]": "updatedAt",
          "populate[localizations][fields][0]": "slug",
          "populate[localizations][fields][1]": "locale",
          "pagination[pageSize]": "200",
        });
        return (res.data ?? [])
          .filter((item) => item.slug)
          .map((item) => {
            const localePaths: Partial<Record<string, string>> = { [DEFAULT_LOCALE]: `${path}/${item.slug}` };
            for (const loc of item.localizations ?? []) {
              if (loc.slug && isSupportedLocale(loc.locale)) localePaths[loc.locale] = `${path}/${loc.slug}`;
            }
            return entry(`${path}/${item.slug}`, item.updatedAt, localePaths);
          });
      } catch (error) {
        // A CMS hiccup shouldn't take the whole sitemap down
        console.error(`sitemap: failed to load ${contentType}`, error);
        return [];
      }
    })
  );

  return [...STATIC_PATHS.map((path) => entry(path)), ...dynamicEntries.flat()];
}
