import type { SanityImageSource } from "@sanity/image-url";
import type { PortableTextBlock } from "next-sanity";

export type SanityImage = SanityImageSource & { alt: string | null };

export type Seo = {
  title: string | null;
  description: string | null;
  image: SanityImageSource | null;
} | null;

export type SiteSettings = {
  name: string | null;
  jobTitle: string | null;
  photo: SanityImage | null;
  linkedinUrl: string | null;
  facebookUrl: string | null;
  menu: {
    about?: boolean;
    news?: boolean;
    resources?: boolean;
    testimonials?: boolean;
  } | null;
  defaultSeo: Seo;
};

export type ExpertiseItem = {
  _key: string;
  icon: string | null;
  title: string | null;
  description: string | null;
};

export type StatItem = {
  _key: string;
  value: number;
  suffix: string | null;
  label: string | null;
};

export type PostCard = {
  _id: string;
  title: string;
  slug: string;
  publishedAt: string;
  excerpt: string | null;
  category: string | null;
  coverImage: SanityImage | null;
};

export type Category = { _id: string; name: string; slug: string };

/** Adresses d'un contenu dans chaque langue ; null s'il n'est pas traduit */
export type LocalizedSlugs = { fr: string | null; en: string | null };

export type SanityFile = { url: string; extension: string; size: number };

export type Post = Omit<PostCard, "category"> & {
  category: Category | null;
  body: PortableTextBlock[] | null;
  gallery: (SanityImage & { _key: string; caption: string | null })[] | null;
  attachments: { _key: string; title: string; file: SanityFile | null }[] | null;
  seo: Seo;
  _updatedAt: string;
  translationSlug: string | null;
  related: PostCard[];
};

export type ResourceType =
  | "report"
  | "article"
  | "guide"
  | "presentation"
  | "other";

export type ResourceCard = {
  _id: string;
  title: string;
  slug: string;
  summary: string | null;
  publishedAt: string;
  resourceType: ResourceType;
  downloadable: boolean;
  file: SanityFile;
};

export type Testimonial = {
  _id: string;
  name: string;
  role: string | null;
  organization: string | null;
  photo: SanityImageSource | null;
  quote: string;
  quoteLanguage: string;
};

export type Partner = {
  _key: string;
  name: string;
  url: string | null;
  logo: SanityImageSource;
};

type Section<T = object> = ({ enabled?: boolean; title: string | null } & T) | null;

export type PhotoStyle = "circle" | "arch";
export type BottomCorners = "both" | "left" | "right" | "none";

export type HomeData = {
  page: {
    hero: {
      enabled?: boolean;
      welcome: string | null;
      intro: string | null;
      photoStyle?: PhotoStyle | null;
      bottomCorners?: BottomCorners | null;
    } | null;
    expertise: Section<{ items: ExpertiseItem[] | null }>;
    stats: { enabled?: boolean; items: StatItem[] | null } | null;
    news: Section;
    resources: Section;
    testimonials: Section;
    partners: Section<{ items: Partner[] | null }>;
    contact: Section<{ text: string | null }>;
    seo: Seo;
  } | null;
  posts: PostCard[];
  resources: ResourceCard[];
  testimonials: Testimonial[];
};

export type AboutPage = {
  presentation: PortableTextBlock[] | null;
  cvUrl: string | null;
  timeline:
    | {
        _key: string;
        period: string | null;
        title: string | null;
        organization: string | null;
        description: string | null;
      }[]
    | null;
  education:
    | {
        _key: string;
        year: string | null;
        title: string | null;
        school: string | null;
      }[]
    | null;
  skills: { _key: string; name: string | null }[] | null;
  seo: Seo;
} | null;
