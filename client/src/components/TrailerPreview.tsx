import { useState } from "react";
import { EditorialImage } from "./EditorialImage";
import records from "../../../shared/youtubePreviews.json";

type Preview = (typeof records)[keyof typeof records];
const trailers: Readonly<Record<string, Preview | undefined>> = records;

export function TrailerMedia({ path, className, children }: {
  path: string;
  className: string;
  children: React.ReactNode;
}) {
  const trailer = trailers[path];
  const [failed, setFailed] = useState("");
  if (!trailer) return <>{children}</>;
  const { youtubeId, thumbnail, channel, title } = trailer;
  return (
    <a className={className + " nx-trailer-preview"} href={"https://www.youtube.com/watch?v=" + youtubeId}
       aria-label={title + " — trejler na YouTube-u, " + channel}>
      {failed !== thumbnail && <EditorialImage src={thumbnail} alt="" kind={className.includes("nx-hero-photo") ? "hero" : "card"} onError={() => setFailed(thumbnail)} />}
      <span>Trejler na YouTube-u · {channel}</span>
    </a>
  );
}
