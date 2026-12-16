import Link from "next/link";
import { cn } from "@/lib/utils";
import SanityImage from "@/components/SanityImage";
import type { ProjectGridItem } from "@/types/sanity";

/**
 * A /projects tile, after spasmdesign.in: the cover cropped to 3:2, with the
 * place and the name set below it in ink on the page, so the text reads at
 * full contrast whatever the photograph. Hover: a slow 1.02 zoom.
 */
export default function ProjectGridCard({ project }: { project: ProjectGridItem }) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <div className="relative aspect-[3/2] overflow-hidden bg-linen">
        <SanityImage
          source={project.coverImage}
          ratio={3 / 2}
          alt={project.title}
          fill
          sizes="(min-width: 1024px) 31vw, (min-width: 768px) 47vw, 100vw"
          className="object-cover transition-transform duration-500 ease-out [@media(hover:hover)]:group-hover:scale-[1.02]"
        />
      </div>
      {project.location && <p className="caption-mono mt-16 text-stone">{project.location}</p>}
      <h2
        className={cn(
          "text-[22px] font-medium uppercase leading-[1.2] text-ink md:text-[24px]",
          project.location ? "mt-8" : "mt-16"
        )}
      >
        {project.title}
      </h2>
    </Link>
  );
}
