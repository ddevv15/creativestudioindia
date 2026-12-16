import type { PortableTextBlock } from "@sanity/types";
import type { SanityImageObject } from "@sanity/image-url";

/**
 * The hero image. A full Sanity image object so `urlFor()` can read its hotspot
 * and crop, plus the low quality placeholder pulled out as a flat field by the
 * GROQ (see lib/sanity/queries.ts). `lqip` is a tiny base64 data URL Sanity
 * generates per asset, used as the blur shown while the real image loads.
 */
export type HeroImage = SanityImageObject & {
  lqip?: string;
  /** The project this photograph belongs to, matched by asset in the GROQ. */
  projectTitle?: string;
};

export type SanityImage = {
  asset: {
    url: string;
  };
};

/**
 * Array members inside a Sanity image array carry a _key and may carry a caption.
 * Kept assignable to SanityImageObject so urlFor() accepts it directly.
 */
export type GalleryImage = SanityImageObject & {
  _key: string;
  caption?: string;
  /** width / height, from the asset's metadata (projected in queries.ts). */
  aspectRatio?: number;
};

/** Matches the `category` option list in sanity/schemas/project.ts exactly. */
export type ProjectCategory =
  | "commercial"
  | "mixed-use"
  | "residential"
  | "institutional"
  | "private-residence"
  | "weekend-villa";

/** Matches the `status` option list in sanity/schemas/project.ts exactly. */
export type ProjectStatus = "completed" | "under-construction" | "concept";

/** Matches the `department` option list in sanity/schemas/teamMember.ts exactly. */
export type Department =
  | "leadership"
  | "architecture"
  | "engineering"
  | "drafts"
  | "admin";

/** Matches the `type` option list in sanity/schemas/now.ts exactly. */
export type NowType =
  | "project-completion"
  | "award"
  | "press"
  | "event"
  | "partnership";

/**
 * The narrow projection cards consume. getFeaturedProjects returns exactly this
 * shape. `location` feeds the hero slider and menu captions (spec 0002).
 */
export type ProjectCardData = {
  _id: string;
  title: string;
  slug: string;
  category: ProjectCategory;
  /** With its width / height and blur preview (projected in queries.ts). */
  coverImage: SanityImageObject & { aspectRatio?: number };
  year?: number;
  location?: string;
};

/**
 * The full project document. Intersected with ProjectCardData so a complete
 * Project remains assignable wherever the card projection is expected.
 */
export type Project = ProjectCardData & {
  /** Sanity system field — absent on demo data, drives sitemap lastModified. */
  _updatedAt?: string;
  headline: string;
  gallery: GalleryImage[];
  description?: PortableTextBlock[];
  /** Google Maps link for the site. Stored, not yet rendered anywhere. */
  mapUrl?: string;
  area?: string;
  /** Names credited on the project, in display order. */
  team?: string[];
  status?: ProjectStatus;
  featured?: boolean;
  order?: number;
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    ogImage?: SanityImageObject;
  };
};

/** What a /projects tile needs. */
export type ProjectGridItem = Pick<Project, "title" | "slug" | "coverImage" | "location">;

export type Sketch = {
  _id: string;
  title: string;
  image: SanityImageObject;
  year?: number;
  /** Projected via `relatedProject->{ slug }` — absent when unlinked. */
  relatedProject?: { slug: string };
};

export type TeamMember = {
  _id: string;
  name: string;
  role: string;
  /**
   * Optional even though the schema marks it required. Sanity validation runs
   * in the Studio, not at the API, so a document written by a script or an
   * import can be missing it and the query will still return that document.
   * The type describes what the API can hand back, not what the Studio asks
   * for. Keeping it required here is what let TeamCard call urlFor() on a
   * missing photo and take /about down with a 500.
   */
  photo?: SanityImageObject;
  department: Department;
  bio?: string;
  order?: number;
};

export type Now = {
  _id: string;
  title: string;
  type: NowType;
  /** ISO date string (Sanity `date` type). */
  date: string;
  body?: PortableTextBlock[];
  image?: SanityImageObject;
  relatedProject?: { slug: string };
};

export type SiteSettings = {
  _id: string;
  studioName: string;
  heroHeadline: string;
  heroMedia?: HeroImage;
  /** Extra hero images; one of these or heroMedia is shown per visit. */
  heroImages?: HeroImage[];
  /** Homepage vision statement; the section hides while it's empty. */
  vision?: string;
  principalBio: PortableTextBlock[];
  principalPhoto: SanityImage;
  phone: string;
  email: string;
  address: string;
  instagramUrl?: string;
  linkedinUrl?: string;
  defaultSeo?: {
    metaTitle?: string;
    metaDescription?: string;
    ogImage?: SanityImage;
  };
};
