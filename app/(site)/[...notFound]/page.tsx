import { notFound } from "next/navigation";

/**
 * Any URL no other route claims lands here, so the 404 renders inside the
 * site layout (header, footer, WhatsApp) instead of Next's bare default.
 */
export default function UnknownRoute() {
  notFound();
}
