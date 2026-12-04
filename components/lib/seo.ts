import type { Metadata } from "next";
import type { StrapiSEO } from "@/components/lib/types";
import { STRAPI_URL, SITE_URL, SITE_NAME } from "./settings";
import { ALL_LOCALES, SUPPORTED_LOCALES } from "./locales";

/* -------------------------------------------------------------------------- */
/*  Config                                                                     */
/* -------------------------------------------------------------------------- */

const stripTrailing = (u: string) => u.replace(/\/+$/, "");

const NSITE_URL = stripTrailing(SITE_URL);
const NSTRAPI_URL = stripTrailing(STRAPI_URL || "");

// All locales the app knows about (for typing / placeholders); SUPPORTED_LOCALES
// is the subset currently exposed on the frontend (Arabic can be switched off).
const SUPPORTED_LANGS = ALL_LOCALES;
type Lang = (typeof SUPPORTED_LANGS)[number];

/** Facebook-style locale codes. `ar_AR` is the valid OG code for Arabic. */
const OG_LOCALE: Record<Lang, string> = {
    en: "en_US",
    ar: "ar_AR",
};

/* -------------------------------------------------------------------------- */
/*  Placeholders — used whenever Strapi returns nothing for a field            */
/* -------------------------------------------------------------------------- */

const PLACEHOLDER = {
    en: {
        title: `${SITE_NAME}`,
        description: `Welcome to ${SITE_NAME}.`,
        imageAlt: `${SITE_NAME} preview image`,
    },
    ar: {
        title: `${SITE_NAME}`,
        description: `مرحبًا بكم في ${SITE_NAME}.`,
        imageAlt: `صورة معاينة ${SITE_NAME}`,
    },
} satisfies Record<Lang, { title: string; description: string; imageAlt: string }>;

const HAS_ARABIC = /[؀-ۿ]/;
const BRAND_AR = "بريتام العربية";

/**
 * Page-level fallbacks, used when Strapi has no usable SEO entry for the page in
 * that locale (Strapi still wins when it has one). Arabic pages without their own
 * entry used to share one placeholder description and show English titles.
 */
const PAGE_FALLBACKS: Partial<Record<Lang, Record<string, { title: string; description: string }>>> = {
    ar: {
        "/assess-risk": {
            title: `تقييم مخاطر الحريق والجاهزية | ${BRAND_AR}`,
            description: "احجز تقييمًا سريًا لجاهزية السلامة من الحرائق وسلامة الأرواح: مستوى المخاطر، ومسار الامتثال لمتطلبات الدفاع المدني، وجدول زمني للتنفيذ في موقعك.",
        },
        "/contact-us": {
            title: `تواصل مع ${BRAND_AR} | خدمات الإطفاء والإنقاذ في السعودية`,
            description: "تحدث مع بريتام العربية حول السلامة من الحرائق وسلامة الأرواح، والاستجابة للطوارئ، وتشغيل محطات الإطفاء في أنحاء المملكة العربية السعودية.",
        },
        "/cookies-policy": {
            title: `سياسة ملفات تعريف الارتباط | ${BRAND_AR}`,
            description: "ملفات تعريف الارتباط التي يستخدمها موقع بريتام العربية، وسبب استخدامها، وكيف يمكنك إدارة تفضيلاتك.",
        },
        "/faq": {
            title: `الأسئلة الشائعة عن خدمات الإطفاء والإنقاذ | ${BRAND_AR}`,
            description: "إجابات عن خدمات فرق الإطفاء الخاصة، والامتثال لمتطلبات الدفاع المدني، والاستجابة للطوارئ، والتدريب، وكيف تجهّز بريتام العربية فرق الإطفاء والإنقاذ في المملكة.",
        },
        "/insights": {
            title: `رؤى | ${BRAND_AR}`,
            description: "رؤى ودراسات حالة ووجهات نظر مستمدة من مشاريع بريتام العربية في السلامة من الحرائق والإطفاء والإنقاذ في المملكة العربية السعودية.",
        },
        "/life-at-britam": {
            title: `وظائف الإطفاء والإنقاذ في السعودية | ${BRAND_AR}`,
            description: "ابنِ مسيرتك المهنية في الإطفاء والإنقاذ مع بريتام العربية. اكتشف وظائف رجال الإطفاء والإدارة في المشاريع الكبرى والبنية التحتية الحيوية في المملكة.",
        },
        "/our-approach": {
            title: `نهجنا في السلامة من الحرائق وسلامة الأرواح | ${BRAND_AR}`,
            description: "نموذجنا القائم على التقييم والتصميم والتنفيذ يدمج السلامة من الحرائق منذ اليوم الأول، ثم يجهّز ويشغّل قدرات الإطفاء والإنقاذ للمشاريع في أنحاء المملكة.",
        },
        "/privacy-policy": {
            title: `سياسة الخصوصية | ${BRAND_AR}`,
            description: "كيف تجمع بريتام العربية المعلومات الشخصية المقدمة عبر موقعنا ونماذج الاستفسار وطلبات التوظيف، وكيف تستخدمها وتحميها.",
        },
        "/terms-conditions": {
            title: `الشروط والأحكام | ${BRAND_AR}`,
            description: "الشروط والأحكام التي تنظم استخدامك لموقع بريتام العربية ومحتواه.",
        },
    },
};

/** Put a real 1200x630 file at /public/og/default.png before shipping. */
const PLACEHOLDER_IMAGE = {
    url: `${SITE_URL}/og/default.jpeg`,
    width: 1200,
    height: 630,
};

/* -------------------------------------------------------------------------- */
/*  Helpers                                                                    */
/* -------------------------------------------------------------------------- */

function resolveLang(lang: string): Lang {
    return (SUPPORTED_LANGS as readonly string[]).includes(lang)
        ? (lang as Lang)
        : "en";
}

/** "" | "/" -> "", "about" -> "/about", "/about/" -> "/about" */
function normalizePath(path?: string): string {
    if (!path || path === "/") return "";
    return `/${path}`.replace(/\/{2,}/g, "/").replace(/\/+$/, "");
}

/** Strapi media URLs are relative on local uploads, absolute on S3/Cloudinary. */
function toAbsoluteMediaUrl(url?: string | null): string | undefined {
    if (!url) return undefined;
    if (/^https?:\/\//i.test(url)) return url;
    return `${STRAPI_URL}${url.startsWith("/") ? "" : "/"}${url}`;
}

type MediaLike = {
    url?: string;
    width?: number;
    height?: number;
    alternativeText?: string | null;
};

/** Accepts Strapi v4 (`data.attributes`), v5 (flat), arrays, or null. */
function extractMedia(metaImage: unknown): MediaLike | undefined {
    if (!metaImage) return undefined;

    // Peel off, in order: the v4 `data` envelope, an array wrapper, `attributes`.
    let node: any = metaImage;
    if (node.data !== undefined) node = node.data;
    if (Array.isArray(node)) node = node[0];
    if (node?.attributes) node = node.attributes;

    return node?.url ? (node as MediaLike) : undefined;
}

/** Strapi keywords come back as a comma-separated string. */
function normalizeKeywords(
    keywords?: string | string[] | null
): string[] | undefined {
    if (!keywords) return undefined;
    const list = (Array.isArray(keywords) ? keywords : keywords.split(","))
        .map((k) => k.trim())
        .filter(Boolean);
    return list.length ? list : undefined;
}

/** Descriptions get truncated by crawlers anyway — do it cleanly here. */
function clamp(text: string, max: number): string {
    const t = text.replace(/\s+/g, " ").trim();
    return t.length <= max ? t : `${t.slice(0, max - 1).trimEnd()}…`;
}

function stripHtml(html?: string | null): string {
    if (!html) return "";
    return html
        .replace(/<h[1-6][^>]*>[\s\S]*?<\/h[1-6]>/gi, " ")
        .replace(/<[^>]+>/g, " ")
        .replace(/&nbsp;/g, " ")
        .replace(/&amp;/g, "&")
        .replace(/&#39;|&rsquo;/g, "'")
        .replace(/&quot;/g, '"')
        .replace(/\s+/g, " ")
        .trim();
}

/* -------------------------------------------------------------------------- */
/*  Builder                                                                    */
/* -------------------------------------------------------------------------- */

export function buildMetadata(
    seo: StrapiSEO | null | undefined,
    lang: string,
    path: string,
    options: {
        type?: "website" | "article";
        noIndex?: boolean;
        publishedTime?: string;
        modifiedTime?: string;
        fallback?: { title?: string; description?: string };
        /**
         * Path of this page in each locale, for pages whose slug differs per locale
         * (Strapi i18n entries can have their own slug). `null` = no version in that
         * locale, so no hreflang is emitted for it. Omitted locales use `path`.
         */
        localePaths?: Partial<Record<Lang, string | null>>;
    } = {}
): Metadata {
    const locale = resolveLang(lang);
    const cleanPath = normalizePath(path);
    const placeholder = PLACEHOLDER[locale];
    const fallback = options.fallback ?? {};
    const pageFallback = PAGE_FALLBACKS[locale]?.[cleanPath];

    const s = (seo ?? {}) as Partial<StrapiSEO> & Record<string, any>;

    /* ---- text ---- */
    // On Arabic pages, ignore Strapi SEO text that has no Arabic in it: several
    // Arabic entries carry the English copy (or nothing), which gave Arabic pages
    // English titles and identical placeholder descriptions.
    const usable = (text?: string | null) => {
        const t = text?.trim();
        if (!t) return "";
        return locale === "ar" && !HAS_ARABIC.test(t) ? "" : t;
    };
    const rawTitle =
        usable(s.metaTitle) ||
        pageFallback?.title ||
        usable(fallback.title) ||
        (locale === "ar" ? "" : fallback.title?.trim()) ||
        placeholder.title;
    // Arabic pages use the Arabic brand name in the title suffix.
    const title =
        locale === "ar" ? rawTitle.replace(/\|\s*Britam Arabia\s*$/, `| ${BRAND_AR}`) : rawTitle;
    const description = clamp(
        usable(s.metaDescription) ||
            usable(stripHtml(fallback.description)) ||
            pageFallback?.description ||
            placeholder.description,
        160
    );

    /* ---- image (never undefined — falls back to the static OG image) ---- */
    const media = extractMedia(s.metaImage);
    const mediaUrl = toAbsoluteMediaUrl(media?.url);

    const image = mediaUrl
        ? {
              url: mediaUrl,
              width: media?.width ?? PLACEHOLDER_IMAGE.width,
              height: media?.height ?? PLACEHOLDER_IMAGE.height,
              alt: media?.alternativeText?.trim() || title,
          }
        : { ...PLACEHOLDER_IMAGE, alt: placeholder.imageAlt };

    /* ---- urls ---- */
    // Support both `canonicalUrl` and Strapi's default `canonicalURL` field name, but
    // only when it points into this page's own locale. Some Strapi entries had
    // `https://www.britamarabia.com` or `/our-journey` (no locale), which redirect,
    // so Google was told the Arabic page was a copy of the English one.
    const selfUrl = `${NSITE_URL}/${locale}${cleanPath}`;
    const strapiCanonical = stripTrailing(s.canonicalUrl?.trim() || s.canonicalURL?.trim() || "");
    const canonicalUrl =
        strapiCanonical === `${NSITE_URL}/${locale}` ||
        strapiCanonical.startsWith(`${NSITE_URL}/${locale}/`)
            ? strapiCanonical
            : selfUrl;

    const pathFor = (l: Lang): string | null => {
        const p = options.localePaths?.[l];
        if (p === null) return null;
        return p === undefined ? cleanPath : normalizePath(p);
    };
    const languages = Object.fromEntries(
        SUPPORTED_LOCALES.flatMap((l) => {
            const p = pathFor(l);
            return p === null ? [] : [[l, `${NSITE_URL}/${l}${p}`]];
        })
    ) as Partial<Record<Lang, string>>;

    /* ---- robots ---- */
    const noIndex =
        options.noIndex ??
        /noindex/i.test(String(s.metaRobots ?? s.preventIndexing ?? ""));

    return {
        metadataBase: new URL(SITE_URL),
        title,
        description,
        keywords: normalizeKeywords(s.keywords),

        alternates: {
            canonical: canonicalUrl,
            languages: {
                ...languages,
                ...(languages.en && { "x-default": languages.en }),
            },
        },

        robots: noIndex
            ? { index: false, follow: false }
            : {
                  index: true,
                  follow: true,
                  googleBot: {
                      index: true,
                      follow: true,
                      "max-image-preview": "large",
                      "max-snippet": -1,
                      "max-video-preview": -1,
                  },
              },

        openGraph: {
            type: options.type ?? "website",
            siteName: SITE_NAME,
            title,
            description,
            url: canonicalUrl,
            locale: OG_LOCALE[locale],
            alternateLocale: SUPPORTED_LOCALES.filter((l) => l !== locale).map(
                (l) => OG_LOCALE[l]
            ),
            images: [image],
            ...(options.type === "article" && {
                publishedTime: options.publishedTime,
                modifiedTime: options.modifiedTime,
            }),
        },

        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [image.url],
        },
    };
}