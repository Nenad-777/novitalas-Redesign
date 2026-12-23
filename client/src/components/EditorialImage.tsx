import { useEffect, useRef, useState, type CSSProperties, type ReactEventHandler } from "react";
import { editorialImage, editorialSrcSet, EDITORIAL_SIZES } from "../../../shared/editorialImages";

type Kind = keyof typeof EDITORIAL_SIZES;
const transparent = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

export function EditorialImage({ src, alt, kind = "card", style, onError }: {
  src?: string;
  alt: string;
  kind?: Kind;
  style?: CSSProperties;
  onError?: ReactEventHandler<HTMLImageElement>;
}) {
  const urgent = kind === "hero" || kind === "lead";
  const ref = useRef<HTMLImageElement>(null);
  const [near, setNear] = useState(urgent);
  const [failedVariant, setFailedVariant] = useState<string>();
  const entry = editorialImage(src);
  const originalFailed = failedVariant === src;
  const srcSet = !originalFailed ? editorialSrcSet(src) : undefined;
  // IntersectionObserver respects the clipping of horizontal carousels as well
  // as the vertical viewport. Do not give hidden slides an actual network URL.
  useEffect(() => {
    if (urgent || near) return;
    const node = ref.current;
    if (!node || !("IntersectionObserver" in window)) {
      setNear(true);
      return;
    }
    const observer = new IntersectionObserver(([record]) => {
      if (record.isIntersecting) {
        setNear(true);
        observer.disconnect();
      }
    }, { rootMargin: "240px 100px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, [urgent, near]);

  const active = urgent || near;
  if (!src) return null;
  return <img
    ref={ref}
    alt={alt}
    style={style}
    width={entry?.width}
    height={entry?.height}
    decoding={urgent ? "auto" : "async"}
    loading="eager"
    fetchPriority={urgent ? "high" : "low"}
    srcSet={active ? srcSet : undefined}
    sizes={active && srcSet ? EDITORIAL_SIZES[kind] : undefined}
    src={active ? src : transparent}
    onError={event => {
      if (!active) return;
      if (srcSet && !originalFailed) {
        // The source is still the original; removing srcSet retries it.
        setFailedVariant(src);
      } else {
        onError?.(event);
      }
    }}
  />;
}
