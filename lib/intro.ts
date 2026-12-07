/**
 * Picks the intro poster's version before first paint: the full sequence on a
 * visitor's first load, the short one on every load after that. Inlined in
 * the site layout, ahead of the poster, so the CSS sees `data-intro` on <html>
 * before the poster is drawn. With no JS the attribute never appears and the
 * poster stays hidden (globals.css), so nothing can be stuck behind it.
 *
 * Kept outside the "use client" poster module: a server component can't read
 * a plain string exported from a client module.
 */
const KEY = "csi-intro-seen";

export const INTRO_SCRIPT = `try{var d=document.documentElement;d.dataset.intro=localStorage.getItem("${KEY}")?"short":"full";localStorage.setItem("${KEY}","1")}catch(e){document.documentElement.dataset.intro="short"}`;
