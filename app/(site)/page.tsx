import JsonLd from "@/components/JsonLd";
import HeroSlider from "@/components/sections/HeroSlider";
import HomeFeed from "@/components/sections/HomeFeed";
import ServicesStrip from "@/components/sections/ServicesStrip";
import Statement from "@/components/sections/Statement";
import StudioBlock from "@/components/sections/StudioBlock";
import { SITE } from "@/constants/site";
import { getAllProjects, getSiteSettings } from "@/lib/content";
import { localBusinessSchema, pageMetadata } from "@/lib/seo";
import type { FeatureImage } from "@/types";
import type { Project } from "@/types/sanity";
import { wideImage } from "@/lib/serviceProjects";

export const metadata = pageMetadata({
  title: "Creative Studio India | Architecture & 3D Visualization, Ahmedabad",
  description:
    "Ahmedabad-based architecture and planning studio led by principal designer Jignesh Patel — 35 years and 700+ projects across residential, commercial, institutional, and mixed-use design.",
});

function toImage(project: Project): FeatureImage {
  return {
    title: project.title,
    href: `/projects/${project.slug}`,
    location: project.location,
    image: wideImage(project),
  };
}

export default async function HomePage() {
  const [siteSettings, projects] = await Promise.all([getSiteSettings(), getAllProjects()]);

  // Featured projects lead the slider. With none flagged, the first few by
  // order stand in. With no projects at all, the studio's hero image does.
  const featured = projects.filter((project) => project.featured);
  // Open on a completed building, not a render: a visitor's first question is
  // whether the studio delivers. The rest keep their order.
  const firstBuilt = featured.findIndex((project) => project.status === "completed");
  if (firstBuilt > 0) featured.unshift(...featured.splice(firstBuilt, 1));
  const slides: FeatureImage[] = (featured.length > 0 ? featured : projects)
    .slice(0, 5)
    .map(toImage);
  if (slides.length === 0 && siteSettings.heroMedia) {
    slides.push({ title: SITE.name, location: "Ahmedabad, India", image: siteSettings.heroMedia });
  }

  // The showcase frames its text with eight projects, featured ones first.
  const showcase = [...projects]
    .sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false))
    .slice(0, 8)
    .map(toImage);

  return (
    <>
      <JsonLd data={localBusinessSchema()} />

      <h1 className="sr-only">{SITE.name}: architecture and planning, Ahmedabad</h1>
      <HeroSlider slides={slides} />

      {/* The studio's vision, in its own words from Site Settings. Hidden until
          the client writes it (docs/client-questions.md). */}
      {siteSettings.vision?.trim() && <Statement heading="Vision" body={siteSettings.vision.trim()} />}

      <Statement
        heading="Every building here begins as a sketch."
        body="Led by principal designer Jignesh Patel, the studio has spent 35 years across architecture, 3D visualization and documentation, with 700+ residential, commercial, institutional and mixed-use projects."
        facts={[
          { value: "35", label: "Years of practice" },
          { value: "700+", label: "Projects" },
          { value: "3", label: "Disciplines" },
        ]}
      />

      <HomeFeed items={showcase} total={projects.length} />

      <StudioBlock
        principalPhoto={siteSettings.principalPhoto}
        principalBio={siteSettings.principalBio}
      />

      <ServicesStrip projects={projects} />

      <Statement
        heading="Have a project in mind?"
        body="Tell us about the site, the brief and the people it is for, and the studio will take it from there."
        links={[
          { label: "Start a project →", href: "/contact" },
          { label: "WhatsApp", href: `https://wa.me/${SITE.whatsappNumber}` },
        ]}
      />
    </>
  );
}
