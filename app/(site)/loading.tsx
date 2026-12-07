/**
 * Shown while a page's content is still on its way. It holds the place the
 * inner-page banner will take: the charcoal fill that sits behind full-bleed
 * photography while it loads (DESIGN.md), with "Loading" lettered where the
 * page title will land. Charcoal also keeps the transparent header's
 * off-white text readable on the routes that open on an image.
 */
export default function Loading() {
  return (
    <div role="status" className="min-h-svh">
      <div className="relative flex h-[62svh] min-h-[420px] items-end overflow-hidden bg-charcoal px-gutter pb-32 md:pb-48">
        <p className="font-mono text-[12px] leading-[1.3] tracking-[0.01em] text-offwhite/80">
          Loading
        </p>
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-offwhite/15">
          <span className="loading-rule absolute inset-y-0 left-0 w-1/3 bg-offwhite/70" />
        </span>
      </div>
    </div>
  );
}
