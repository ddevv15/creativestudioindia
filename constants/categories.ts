import type { ProjectCategory } from "@/types/sanity";

/** Category values MUST match the option list in sanity/schemas/project.ts. */

/** Singular labels for cards, tags, and spec rows. */
export const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  commercial: "Commercial",
  "mixed-use": "Mixed-Use",
  residential: "Residential",
  institutional: "Institutional",
  "private-residence": "Private Residence",
  "weekend-villa": "Weekend Villa",
};

/** Project type options in the contact form (spec 21). */
export const INQUIRY_PROJECT_TYPES = [
  "Bungalow",
  "Residential",
  "Commercial",
  "Mixed-Use",
  "3D Visualization",
  "Other",
] as const;
