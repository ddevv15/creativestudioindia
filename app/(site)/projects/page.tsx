import ProjectGridCard from "@/components/ProjectGridCard";
import ImageScrim from "@/components/ImageScrim";
import SanityImage from "@/components/SanityImage";
import { bannerProject } from "@/lib/banner";
import { getAllProjects } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { wideImage } from "@/lib/serviceProjects";

export const metadata = pageMetadata({
  title: "Projects | Creative Studio India",
  description:
    "Residential, commercial, and mixed-use architecture by Creative Studio India, Ahmedabad.",
});

/**
 * /projects after zha.com/projects: a banner with the page title set large,
 * then a grid of project tiles (ProjectGridCard). Palette stays the studio's light
 * one; only the structure and interactions follow the reference.
 */
export default async function ProjectsPage() {
  const projects = await getAllProjects();

  const banner = bannerProject("projects", projects);

  return (
    <>
      <section data-nav-overlay className="relative h-[62svh] min-h-[420px] overflow-hidden bg-charcoal">
        {banner && (
          <SanityImage
            source={wideImage(banner)}
            alt=""
            fill
            sizes="100vw"
            priority
            className="object-cover"
          />
        )}
        <ImageScrim edge="header" />
        <ImageScrim edge="title" />
        <h1 className="absolute bottom-32 left-gutter text-[64px] font-normal leading-none tracking-[-0.03em] text-offwhite md:bottom-48 md:text-[112px] lg:text-[136px]">
          Projects
        </h1>
      </section>

      {/* Uniform 3:2 tiles after spasmdesign.in: three columns from lg, two
          from md, one on phones. No filters: every project, in studio order. */}
      <section aria-label="Projects" className="px-gutter pb-96 pt-48 lg:pt-64">
        <ul className="grid grid-cols-1 gap-x-24 gap-y-48 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project._id}>
              <ProjectGridCard project={project} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
