import { SrvRecord } from "dns";

// Reusable SEO component type (matches Strapi SEO plugin)
export interface StrapiSEO {
    metaTitle: string;
    metaDescription: string;
    keywords?: string;
    canonicalUrl?: string;
    metaImage?: {
        data: {
            attributes: {
                url: string;
                width: number;
                height: number;
            };
        };
    };
    schema_markup?: Record<string, unknown>;
    structuredData?: Record<string, unknown>;
}

export interface CoverType {
    // data?: {
    id: number;
    name: string;
    alternativeText: string | null;
    caption: string | null;
    width: number;
    height: number;
    formats: {
        large: ImageFormatType;
        small: ImageFormatType;
        medium: ImageFormatType;
        thumbnail: ImageFormatType;
    };
    hash: string;
    ext: string;
    mime: string;
    size: number;
    url: string;
    previewUrl: string | null;
    provider: string;
    provider_metadata: {
        public_id: string;
        resource_type: string;
    };
    createdAt: string;
    updatedAt: string;
    // attributes: {

    // };
    // };
};
type ImageFormatType = {
    ext: string;
    url: string;
    hash: string;
    mime: string;
    name: string;
    path: string | null;
    size: number;
    width: number;
    height: number;
    provider_metadata: {
        public_id: string;
        resource_type: string;
    };
};

export interface StrapiAttributes {
    createdAt: string;
    updatedAt: string;
    publishedAt: string;
    locale: string;
    seo?: StrapiSEO;
}

export interface WhyChooseUs{
    id: number;
    title: string;
    description: string;
    icon: CoverType;
    image: CoverType;
}
export interface WhatYouGetItem {
    id: number;
    title: string;
    description: string;
    icon: CoverType;
}
export interface QuestionAnswer {
    id: number;
    question: string;
    answer: string;
}
export interface MediaItem {
    id: number;
    title: string;
    description: string;
    image: CoverType;
}

export interface KPIS {
    id: number;
    title: string;
    number: string;
    suffix: string;
}
export interface IconText {
    id: number;
    title: string;
    description: string;
    icon: CoverType;

}
export interface CriticalProjects {
    id: number;
    name: string;
    image: CoverType;
}

export interface TitleComponent {
    id: number;
    title: string;
}

export interface GlobalSettingAttributes {
    phone: string;
    email: string;
    address_en: string;
    address_ar: string;
    address_link: string;
}
// Example: Homepage (single type)
export interface HomePageAttributes extends StrapiAttributes {
    hero_headline: string;
    hero_subheadline: string;
    image: CoverType | null;
    partner_headline: string;
    partner_subheadline: string;
    partner_image: CoverType | null;
    section1_title: string;
    section1_desc: string;
    section1_cta: string;
    section1_file: CoverType | null;
    section1_image: CoverType | null;

    section2_title: string;
    intro_what_you_get: WhatYouGetItem[];
    section3_title: string;
    intro_why_choose_us: WhatYouGetItem[];
    why_choose_us: WhyChooseUs[];

    section4_title: string;
    section4_desc: string;
    section4_cta: string;
    section4_checklist_label: string;
    section4_checklist_link: string;
    section4_image: CoverType | null;
    section5_subheading: string;
    section5_heading: string;
    section5_desc: string;
    approach_steps: WhatYouGetItem[];

    where_we_operate: string;
    where_we_operate_heading: string;
    where_we_operate_subheading: string;
    where_we_operate_body: string;
    kpis: KPIS[];

    project_title: string;
    critical_projects: CriticalProjects[];

    services_entry_heading: string;
    testimonials_title: string;
    testimonials: WhatYouGetItem[];

    inquiry_cta_heading: string;
    inquiry_cta_body: string;
    // seo: StrapiSEO;
}

export interface CriticalEnvironments extends StrapiAttributes {
    id: number;
    slug: string;
    name: string;
    industry: string;
    cover: CoverType;
    content: string;
}

export interface Capabilities extends StrapiAttributes {
    id: number;
    slug: string;
    title: string;
    description: string;
    image: CoverType;
    hero_image: CoverType;
    hero_subheading: string;
    hero_heading: string;
    section1_title: string;
    section1_description: string;
    section1_image: CoverType;
    section2_title: string;
    section2_content: WhatYouGetItem[];
    section3_title: string;
    section3_desc: string;
    section3_image: CoverType;
}

export interface TeamMember {
    id: number;
    name: string;
    position: string;
    profile: CoverType;
    coloredprofile: CoverType;
    bio: string;
}
export interface OurJourneyAttributes extends StrapiAttributes {
    hero_headline: string;
    image: CoverType | null;
    section1_title: string;
    section1_desc: string;
    section1_image: CoverType | null;
    section1_cta: string;
    section1_file: CoverType | null;
    section2_title: string;
    section2_desc: string;
    section2_image: CoverType | null;

    section3_title: string;
    section3_desc: string;
    // critical_environments: CriticalEnvironments[];

    section4_desc: string;
    section4_image: CoverType | null;

    section5_leadership: string;
    section5_heading: string;
    section5_subheading: string;
    section5_body: string;
    team_members: TeamMember[];
    operations_team: TeamMember[];
}

export interface OurApproachAttributes extends StrapiAttributes {
    hero_headline: string;
    image: CoverType;
    section1_title: string;
    section1_desc: string;
    section1_image: CoverType;
    section2_title: string;
    section2_content: WhatYouGetItem[];
    section3_subheading: string;
    section3_heading: string;
    section3_desc: string;
    section3_steps: WhatYouGetItem[];
    section4_subheading: string;
    section4_heading: string;
    measurable_impacts: IconText[];
    section5_heading: string;
    section5_subheading: string;
}

export interface InsightHeroAttributes extends StrapiAttributes {
    hero_headline: string;
    image: CoverType;
    intro_title: string;
    intro_desc: string;
}

export interface InsightsAttributes extends StrapiAttributes {
    id: number;
    slug: string;
    title: string;
    date: string;
    thumbnail: CoverType;
    cover: CoverType;
    content: string;
}

export interface CareersAttributes extends StrapiAttributes {
    id: number;
    slug: string;
    position: string;
    brief: string;
    employment_type: string;
    location: string;
    content: string;
}

export interface LifeAtBritamAttributes extends StrapiAttributes {
    hero_headline: string;
    image: CoverType;
    section1_title: string;
    section1_desc: string;
    section1_cta: string;
    section1_link: string;
    section1_image: CoverType;
    section2_image: CoverType;
    section2_title: string;
    section2_desc: string;
    section3_subheading: string;
    section3_heading: string;
    section3_desc: string;
    section4_subheading: string;
    section4_heading: string;
    why_join_us: TitleComponent[]
}

export interface ContactusAttributes extends StrapiAttributes{
    heading: string;
    subheading: string;
    form_title: string;
}

export interface AssessRiskAttributes extends StrapiAttributes{
    heading: string;
    subheading: string;
}
export interface PrivacyPolicyAttributes extends StrapiAttributes{
    title: string;
    subtitle: string;
    content: string;
}

export interface TermsAndConditionsAttributes extends StrapiAttributes{
    title: string;
    subtitle: string;
    content: string;
}

export interface CookiePolicyAttributes extends StrapiAttributes{
    title: string;
    subtitle: string;
    content: string;
}


export interface FAQAttributes extends StrapiAttributes{
    title: string;
    subtitle: string;
    faqs: QuestionAnswer[];
}