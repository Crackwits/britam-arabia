import type { Metadata } from "next";
import { getBySlug, getCollection, getLocalePaths } from "@/components/lib/api";
import { buildMetadata } from "@/components/lib/seo";
import { SUPPORTED_LOCALES } from "@/components/lib/locales";
import type { Capabilities } from "@/components/lib/types";
import CapabilitiesTemplate from "@/components/design/templates/CapabilitiesTemplate";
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
            const items = await getCollection<Capabilities>(
                "integrated-capabilities",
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

    const page = await getBySlug<Capabilities>(
        "integrated-capabilities",
        slug, // correct arg order: slug second
        lang,
        {
            image: true,
            hero_image: true,
            section1_image: true,
            section3_image: true,
            seo: { populate: "*" },
            section2_content: { populate: "*" },
        } // nested populate object
    );

    // hreflang must point at each locale's own slug (they can differ in Strapi)
    const localePaths = await getLocalePaths("integrated-capabilities", slug, lang, "/capabilities");

    return buildMetadata(page?.seo, lang, `/capabilities/${slug}`, {
        localePaths,
        // Placeholder content until the service pages are published
        noIndex: true,
        fallback: {
            title: page?.title && `${page.title} | Britam Arabia`,
            description: page?.description,
        },
    });
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default async function CapabilitiesDetail({
    params,
}: {
    params: Params;
}) {
    const { lang, slug } = await params;

    const page = await getBySlug<Capabilities>(
        "integrated-capabilities",
        slug,
        lang,
        {
            image: true,
            hero_image: true,
            section1_image: true,
            section3_image: true,
            seo: { populate: "*" },
            section2_content: { populate: "*" },
        }
    );

    if (!page) notFound(); // renders app/not-found.tsx

    return <>
        <JsonLd data={page.seo?.schema_markup} />
        <CapabilitiesTemplate data={page} lang={lang} />
    </>
}