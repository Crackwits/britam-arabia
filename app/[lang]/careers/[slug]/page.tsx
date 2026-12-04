import type { Metadata } from "next";
import { getBySlug, getCollection, getLocalePaths } from "@/components/lib/api";
import { buildMetadata } from "@/components/lib/seo";
import { SUPPORTED_LOCALES } from "@/components/lib/locales";
import type { CareersAttributes } from "@/components/lib/types";
import CapabilitiesTemplate from "@/components/design/templates/CapabilitiesTemplate";
import { notFound } from "next/navigation";
import CareersTemplate from "@/components/design/templates/CareersTemplate";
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
            const items = await getCollection<CareersAttributes>(
                "careers",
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

    const page = await getBySlug<CareersAttributes>(
        "careers",
        slug, // correct arg order: slug second
        lang,
        {
            seo: { populate: "*" },
        }
    );

    // hreflang must point at each locale's own slug (they can differ in Strapi)
    const localePaths = await getLocalePaths("careers", slug, lang, "/careers");

    return buildMetadata(page?.seo, lang, `/careers/${slug}`, {
        localePaths,
        fallback: {
            title: page?.position && `${page.position} | Britam Arabia`,
            description: page?.brief || page?.content,
        },
    });
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default async function CareersDetail({
    params,
}: {
    params: Params;
}) {
    const { lang, slug } = await params;

    const page = await getBySlug<CareersAttributes>(
        "careers",
        slug,
        lang,
        {
            seo: { populate: "*" },
        }
    );

    if (!page) notFound(); // renders app/not-found.tsx

    return <>
        <JsonLd data={page.seo?.schema_markup} />
        <CareersTemplate data={page} lang={lang} />
    </>
}