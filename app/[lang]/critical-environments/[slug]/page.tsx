import type { Metadata } from "next";
import { getBySlug, getCollection, getLocalePaths } from "@/components/lib/api";
import { buildMetadata } from "@/components/lib/seo";
import { SUPPORTED_LOCALES } from "@/components/lib/locales";
import type { CriticalEnvironments } from "@/components/lib/types";
import CriticalEnvironmentTemplate from "@/components/design/templates/CriticalEnvironmentTemplate";
import { notFound } from "next/navigation";
import JsonLd from "@/components/lib/jsonld";
// ── Both dynamic segments are in params ───────────────────────────────────────
type Params = Promise<{ lang: string; slug: string }>;

// ── Slugs published in Strapi after the build render on first request (then cache);
// unknown slugs still 404 through notFound() below. Keep this true: `false` would
// 404 every new CMS entry until the next deploy.
export const dynamicParams = true;

// ── Pre-generate all slug paths at build time ─────────────────────────────────
export async function generateStaticParams() {
    const locales = SUPPORTED_LOCALES;

    const paths = await Promise.all(
        locales.map(async (lang) => {
            const items = await getCollection<CriticalEnvironments>(
                "critical-projects",
                lang,
            );
            return items.map((item) => ({ lang, slug: item.slug }));
        })
    );

    return paths.flat();
}

// ── Metadata ──────────────────────────────────────────────────────────────────
export async function generateMetadata({
    params,
}: {
    params: Params;
}): Promise<Metadata> {
    const { lang, slug } = await params; // ← slug now comes from params

    const page = await getBySlug<CriticalEnvironments>(
        "critical-projects",
        slug, // correct arg order: slug second
        lang,
        {
            cover: true,
            seo: { populate: "*", }
        } // nested populate object
    );

    // hreflang must point at each locale's own slug (they can differ in Strapi)
    const localePaths = await getLocalePaths("critical-projects", slug, lang, "/critical-environments");

    return buildMetadata(page?.seo, lang, `/critical-environments/${slug}`, {
        localePaths,
        fallback: {
            title: page?.name && `${page.name} | Britam Arabia`,
            description: page?.content,
        },
    });
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default async function CriticalEnvironmentPage({
    params,
}: {
    params: Params;
}) {
    const { lang, slug } = await params;

    const page = await getBySlug<CriticalEnvironments>(
        "critical-projects",
        slug,
        lang,
        {
            cover: true,  // populate cover image relation
            seo: { populate: "*" },
        }
    );

    if (!page) notFound(); // renders app/not-found.tsx

    return (
        <>
            <JsonLd data={page.seo?.schema_markup} />
            <CriticalEnvironmentTemplate data={page} lang={lang} />;
        </>
    );
}