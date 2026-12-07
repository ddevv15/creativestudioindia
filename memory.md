# Memory — Editorial redesign (henninglarsen.com / zha.com)

Last updated: 2026-11-02 12:35 IST

> **Scope.** `AGENTS.md` owns the rules and the code map. `DESIGN.md` owns the design
> system ("The Drawing Board"). `PRODUCT.md` owns product truth. `docs/specs/0002-editorial-redesign.md`
> owns the measured reference values. `docs/client-questions.md` owns everything still
> needed from the client. This file holds only session state.

## What was built

All on branch `redesign/editorial`.

**Committed and pushed** as `c04d808` (Vercel preview returned 200 on `/`, `/projects`,
`/projects/ananta-arena` and `/about`):
- **Layout and motion after henninglarsen.com:**
  - `components/layout/Nav.tsx`: one header for every breakpoint. It is transparent over image heroes at scroll 0, hides on scroll down, and has a Menu button.
  - `components/layout/MenuOverlay.tsx`: full-screen menu with Framer Motion choreography (drop, image wipe, staggered rows).
  - `components/layout/Footer.tsx`: light footer.
  - `components/ScrollReveal.tsx`: opacity-only reveals.
  - `MobileNav.tsx` was deleted.
- **Homepage** (`app/(site)/page.tsx`):
  - `HeroSlider` with looping slides and swipe.
  - `Statement`.
  - `HomeFeed`, an editorial mosaic capped to 4 rows plus 2 feature rows.
  - `StudioBlock` (the principal).
  - `ServicesStrip`, which reads `constants/services.ts`.
  - A closing `Statement`.
- **Project detail page** (`app/(site)/projects/[slug]/page.tsx`): cover, linen intro, image pairs, a pull quote (only when the copy supplies one), `ProjectCarousel`, a contact strip and a next-project panel. No gallery image repeats.
- **`lib/useSwipe.ts`**: shared swipe with momentum projection. Mouse drag is opt-in. The carousel can be clicked and dragged.
- **Projects listing after zha.com:**
  - `components/ProjectsBrowser.tsx`: multi-select filter dropdowns and a bento grid.
  - `components/ProjectGridCard.tsx` and `components/FilterDropdown.tsx`.
  - `components/CardGlow.tsx`: a WebGL (`ogl`) liquid-fill hover in a random pastel each new hover.
- **`docs/client-questions.md`**: about 40 numbered items.

**Uncommitted, since the push:**
- **Ken Burns slow zoom on the hero** (`HeroSlider.tsx` plus the `ken-burns` keyframe in `tailwind.config.ts`). Each slide drifts in its own direction over 8s, and the outgoing slide keeps zooming while it fades. Not yet checked in the browser.
- **Name:** "Creative Studio India" everywhere. It sits inline on one line in the header and stacks over three lines in the footer.
- **`--menu-x: max(27vw, 320px)`** in `globals.css`. From md up, the Menu button sits on the menu panel's edge. The menu rows align with it at md.
- **`PRODUCT.md`** (from `/impeccable init`), **`DESIGN.md`** and `.impeccable/design.json` (from `/impeccable document`), and `.impeccable/config.json` (`buildPath: comp`).
- **`AGENTS.md`**: updated code map, the superseded-decision notes, and pointers to `PRODUCT.md` and `DESIGN.md`.
- **`public/fonts/*.zip`**: two font zips Dev dropped in. Not used, and not reviewed.

## Decisions made

- **Design references:**
  - henninglarsen.com is the reference for layout and motion.
  - zha.com/projects is the reference for the projects listing.
  - Spec 0002 overrides the older locked decisions (footer, nav, mobile nav, section labels).
- **DESIGN.md rules** (from Dev's answers):
  - North Star: "The Drawing Board".
  - Red is a rare signal: at most once per screen.
  - Cormorant serif at most once per page, at 40px or larger.
  - DM Mono only for facts about the work.
  - Photographs are the only large areas of colour.
- **Five glow pastels** (`--glow-*` in `globals.css`) were approved by Dev and are used only by the /projects card hover.
- **Hero video is deferred.** Spec 0001 bans hosting video on Sanity. Footage, host (Vercel Blob or Mux), and single-vs-slider are all undecided. The slow zoom is the stand-in for now.
- **WhatsApp corner:** no interactive control sits at the far bottom right of a section, because the floating WhatsApp button covers it. Controls start at the halfway column instead.
- **Remaining pages are built comp-first:** a mockup image to DESIGN.md first, then code.

## Problems solved

- **next/image loader:** a `loader` can't be passed to next/image from a Server Component. Use `components/SanityImage.tsx`, which is a client component.
- **Tailwind easing clash:** `ease-[cubic-bezier(...)]` is ambiguous with tailwindcss-animate. Use `[transition-timing-function:...]`.
- **Spacing scale:** the spacing scale only overrides 4/8/16/24/32/48/64/96/128. Any other key falls back to Tailwind's default, so `gap-12` is 48px, not 12px.
- **Dropped fast drags:** fast drags were lost because the swipe pointer state lived in React state (a stale closure). It now lives in a ref.
- **`npm run build` while `next dev` is running** overwrites `.next` and sends every route to a 500. Check port 3000 first.
- **Logo and Menu collision:** the one-line logo hit the Menu button below xl. Fixed with the 320px floor on `--menu-x`.

## Current state

- **Projects listing and project detail:** done in the new style and live on the preview.
- **Homepage:** done in the new style and live on the preview. The slow zoom is the only part not yet on the preview.
- **`/about`, `/services`, `/sketches`, `/contact`:** they exist, but they were built before the redesign and don't follow `DESIGN.md` yet.
- **`/about` "Now" section:** shows four invented news items (client question 1.1). Recommended to hide it, but Dev hasn't decided.
- **`lib/demoData.ts`:** still in the repo. Check whether anything still imports it before relying on it.
- **Facts still unconfirmed:**
  - years of practice: 35 or 25+ (client question 1.2)
  - the "700+ projects" figure (1.3)
  - which contact details are correct (1.4)
- **Typecheck/lint:** last run passed for the committed work. They haven't been rerun since the uncommitted edits.

## Next session starts with

1. Check the Ken Burns zoom in the browser on `/`. Dev's dev server is usually already on port 3000, so don't start or build without asking.
2. Ask Dev which navbar and burger-menu tweaks they want. They said they have more but haven't named them.
3. Ask which remaining page to design first (Studio, Services, Sketches or Contact). Then make the comp from `DESIGN.md` before writing any code.
4. Commit and push only when Dev says so.

## Open questions

- Which navbar and menu tweaks does Dev want?
- What order should the remaining pages go in?
- Should the fake "Now" section on `/about` be hidden?
- Hero video: footage, host and format are all open.
- What are the two font zips in `public/fonts/` for, and should they be committed?
- Commit `memory.md` or add it to `.gitignore`? Still undecided.
