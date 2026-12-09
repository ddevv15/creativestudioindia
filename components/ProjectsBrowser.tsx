"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import FilterDropdown, { type FilterOption } from "@/components/FilterDropdown";
import ProjectGridCard from "@/components/ProjectGridCard";
import { PROJECT_CATEGORIES } from "@/constants/categories";
import type { ProjectGridItem } from "@/types/sanity";

/*
 * The /projects browser: the Typology filter, "Clear all" and a live count,
 * then a masonry of covers after spasmdesign.in. Every cover keeps its own
 * proportions, so the columns run to different lengths; 24px between cards.
 * Three columns from lg, two from md, one below.
 *
 * Framer owns the grid's motion (one engine, per AGENTS.md): it fades out and
 * back in on a filter change.
 */

/** Any ticked typology matches (OR); none ticked shows every project. */
function matches(project: ProjectGridItem, typeFilter: string[]) {
  return typeFilter.length === 0 || typeFilter.includes(project.category);
}

/**
 * Deal the projects into `count` columns, each to whichever column is shortest
 * so far, so the columns end close together and reading order stays row by
 * row. Heights come from the covers' aspect ratios, so the server lays the
 * grid out exactly as the browser will, without measuring anything.
 */
function toColumns(projects: ProjectGridItem[], count: number): ProjectGridItem[][] {
  const columns: ProjectGridItem[][] = Array.from({ length: count }, () => []);
  const heights = new Array<number>(count).fill(0);
  for (const project of projects) {
    const shortest = heights.indexOf(Math.min(...heights));
    columns[shortest].push(project);
    heights[shortest] += 1 / (project.coverImage.aspectRatio ?? 3 / 2);
  }
  return columns;
}

function Masonry({ projects, count, className }: { projects: ProjectGridItem[]; count: number; className: string }) {
  return (
    <div className={className}>
      {toColumns(projects, count).map((column, index) => (
        <div key={index} className="flex min-w-0 flex-1 flex-col gap-24">
          {column.map((project) => (
            <ProjectGridCard key={project._id} project={project} />
          ))}
        </div>
      ))}
    </div>
  );
}

export default function ProjectsBrowser({ projects }: { projects: ProjectGridItem[] }) {
  const [types, setTypes] = useState<string[]>([]);

  const filtered = useMemo(
    () => projects.filter((project) => matches(project, types)),
    [projects, types]
  );

  // A category no project uses is left out: an option that can never match
  // is a dead end.
  const typeOptions: FilterOption[] = PROJECT_CATEGORIES.filter(
    (c) => c.value !== "all" && projects.some((p) => p.category === c.value)
  ).map((c) => ({ value: c.value, label: c.label }));

  const hasFilters = types.length > 0;
  const clearAll = () => setTypes([]);

  return (
    <>
      <div className="px-gutter pb-32 pt-32">
        <div className="grid grid-cols-1 gap-[10px] sm:grid-cols-2 lg:grid-cols-4">
          <FilterDropdown label="Typology" options={typeOptions} selected={types} onChange={setTypes} />
        </div>

        <div className="mt-16 flex items-center gap-24 text-[12px] uppercase tracking-[0.04em]">
          <button
            type="button"
            onClick={clearAll}
            disabled={!hasFilters}
            className="hit-area min-h-[32px] underline decoration-1 underline-offset-4 transition-opacity duration-150 disabled:no-underline disabled:opacity-40"
          >
            Clear all
          </button>
          <p aria-live="polite" className="font-mono text-stone">
            {filtered.length} {filtered.length === 1 ? "project" : "projects"}
          </p>
        </div>
      </div>

      <section aria-label="Projects" className="px-gutter pb-96">
        <AnimatePresence mode="wait" initial={false}>
          {filtered.length > 0 && (
            <motion.div
              key={types.join(",")}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.25 } }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
            >
              {/* One layout per breakpoint, worked out on the server; CSS shows
                  the one that fits. The hidden ones are display:none, so
                  they're out of the tab order and their lazy images never load. */}
              <Masonry projects={filtered} count={1} className="flex flex-col gap-24 md:hidden" />
              <Masonry projects={filtered} count={2} className="hidden gap-24 md:flex lg:hidden" />
              <Masonry projects={filtered} count={3} className="hidden gap-24 lg:flex" />
            </motion.div>
          )}
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="border border-ink/15 px-24 py-64 text-center">
            <p className="text-[20px] text-ink">No projects match these filters.</p>
            <button
              type="button"
              onClick={clearAll}
              className="hit-area mt-16 text-[13px] underline decoration-1 underline-offset-4 hover:text-stone"
            >
              Clear all
            </button>
          </div>
        )}
      </section>
    </>
  );
}
