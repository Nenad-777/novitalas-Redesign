import manifest from "./editorialImageVariants.json";

type Variant = { src: string; width: number };
type EditorialEntry = { width: number; height: number; variants: Variant[] };
const entries = manifest as Record<string, EditorialEntry>;
export const EDITORIAL_SIZES = {
  hero: "(max-width: 760px) 100vw, (max-width: 1179px) 46vw, 600px",
  card: "(max-width: 760px) 76vw, 330px",
  thumb: "65px",
  cover: "(max-width: 760px) 46vw, 330px",
  lead: "(max-width: 760px) 100vw, 600px",
} as const;

// A same-origin absolute image URL can use the same derivative as a relative
// path. Third-party photos/trailers and missing entries keep their original URL.
export function editorialImage(src?: string): EditorialEntry | undefined {
  if (!src) return undefined;
  try {
    const url = new URL(src, "https://novitalas.org");
    if (url.hostname !== "novitalas.org" && url.hostname !== "www.novitalas.org") return undefined;
    return entries[decodeURIComponent(url.pathname)];
  } catch {
    return undefined;
  }
}
export function editorialSrcSet(src?: string) {
  const entry = editorialImage(src);
  if (!entry || !src) return undefined;
  // The original is the src fallback, not a large jump in the srcSet ladder.
  return entry.variants.map(v => v.src + " " + v.width + "w").join(", ");
}
