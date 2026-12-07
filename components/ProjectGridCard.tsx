import Link from "next/link";
import SanityImage from "@/components/SanityImage";
import { CATEGORY_LABELS } from "@/constants/categories";
import type { ProjectGridItem } from "@/types/sanity";

/**
 * A /projects masonry card, after spasmdesign.in: the cover at its own
 * proportions, the place and the name set over a dark fade at its foot. On
 * hover devices the photograph waits in black and white and turns to colour,
 * a touch larger, under the pointer. Touch screens see it in colour.
 */
export default function ProjectGridCard({ project }: { project: ProjectGridItem }) {
  // The place, or the typology until the studio supplies one (client question 2.2).
  const place = project.location ?? CATEGORY_LABELS[project.category];

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group relative block overflow-hidden bg-linen"
      // Runtime value: each cover keeps its own shape (3:2 when unknown).
      style={{ aspectRatio: project.coverImage.aspectRatio ?? 3 / 2 }}
    >
      <SanityImage
        source={project.coverImage}
        alt={project.title}
        fill
        sizes="(min-width: 1024px) 31vw, (min-width: 768px) 47vw, 100vw"
        className="object-cover transition-[scale,filter] duration-200 ease-in-out [transition-duration:200ms,500ms] [@media(hover:hover)]:grayscale [@media(hover:hover)]:group-hover:scale-[1.02] [@media(hover:hover)]:group-hover:grayscale-0"
      />

      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-b from-transparent to-ink/60 py-24 pl-24 pr-[60px] text-offwhite">
        <p className="text-[16px] font-light uppercase leading-none">{place}</p>
        <h2 className="mt-8 text-[28px] font-medium uppercase leading-[1.2]">{project.title}</h2>
      </div>
    </Link>
  );
}
