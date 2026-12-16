"use client";

import Link from "next/link";
import { useState } from "react";
import SanityImage from "@/components/SanityImage";
import { cn } from "@/lib/utils";
import type { FeatureImage } from "@/types";

/*
 * The homepage's project showcase: the words sit in the centre and the work
 * frames them. From lg it is a strict 3 x 3 grid, the centre cell holding the
 * text and the eight cells around it one project each, so the eye has one
 * place to start. Hovering or focusing a project shows its name in the centre
 * and quietens the others. Below lg the text comes first, then the projects
 * two to a row with their names underneath.
 */

const EASE = "[transition-timing-function:cubic-bezier(0.23,1,0.32,1)]";

export default function HomeFeed({ items, total }: { items: FeatureImage[]; total: number }) {
  // `active` drives the dimming; `shown` keeps the last name in the centre
  // while it fades out, so the text never blanks mid-transition.
  const [active, setActive] = useState<number | null>(null);
  const [shown, setShown] = useState(0);
  const current = items[shown];

  const enter = (index: number) => {
    setActive(index);
    setShown(index);
  };
  const leave = () => setActive(null);

  return (
    <section data-reveal className="px-gutter">
      <div className="grid grid-cols-2 gap-x-[10px] gap-y-32 lg:grid-cols-3 lg:gap-[10px]">
        {/* Explicitly placed, so the projects auto-flow into the eight cells around it. */}
        <div className="col-span-2 flex flex-col items-center justify-center pb-16 text-center lg:col-span-1 lg:col-start-2 lg:row-start-2 lg:px-24 lg:pb-0">
          <div className="grid">
            <div
              className={cn(
                "col-start-1 row-start-1 transition-opacity duration-300",
                active !== null && "opacity-0",
              )}
            >
              <p className="caption-mono">Projects</p>
              <h2 className="mt-16 text-[32px] font-normal leading-[1.18] tracking-[-0.01em] text-ink md:text-[40px]">
                Selected work
              </h2>
            </div>
            {current && (
              <div
                aria-hidden
                className={cn(
                  "col-start-1 row-start-1 transition-opacity duration-300",
                  active === null && "opacity-0",
                )}
              >
                <p className="caption-mono">{current.location ?? " "}</p>
                <p className="mt-16 text-[32px] uppercase leading-[1.18] tracking-[-0.01em] text-ink md:text-[40px]">
                  {current.title}
                </p>
              </div>
            )}
          </div>
          <Link
            href="/projects"
            className="hit-area mt-24 text-[15px] underline decoration-1 underline-offset-4 transition-colors duration-200 hover:text-stone"
          >
            All {total} projects →
          </Link>
        </div>

        {items.map((item, index) => (
          <Link
            key={item.href ?? item.title}
            href={item.href ?? "/projects"}
            aria-label={item.title}
            onMouseEnter={() => enter(index)}
            onMouseLeave={leave}
            onFocus={() => enter(index)}
            onBlur={leave}
            className={cn(
              "group block transition-opacity duration-500",
              EASE,
              active !== null && active !== index && "lg:opacity-40",
            )}
          >
            <div className="relative aspect-[3/2] overflow-hidden bg-linen">
              <SanityImage
                source={item.image}
                ratio={3 / 2}
                alt=""
                fill
                sizes="(min-width: 1024px) 33vw, 50vw"
                className={cn(
                  "object-cover transition-transform duration-700 [@media(hover:hover)]:group-hover:scale-[1.03]",
                  EASE,
                )}
              />
            </div>
            <p className="mt-8 text-[15px] font-medium uppercase leading-[1.35] text-ink lg:hidden">
              {item.title}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
