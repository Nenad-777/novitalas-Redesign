// Usage: node scripts/prepare-youtube-preview.mjs /kultura/article-slug 'https://www.youtube.com/watch?v=...'
import { readFile, writeFile, rename } from "node:fs/promises";
const [path, source] = process.argv.slice(2);
if (!/^\/[a-z0-9-]+\/[a-z0-9-]+$/.test(path ?? "")) throw new Error("Expected an article path");
const input = new URL(source);
const id = ["www.youtube.com", "youtube.com", "m.youtube.com"].includes(input.hostname) && input.pathname === "/watch"
  ? input.searchParams.get("v") : input.hostname === "youtu.be" ? input.pathname.slice(1) : "";
if (!/^[\w-]{11}$/.test(id ?? "")) throw new Error("Expected a YouTube video URL");
const watch = "https://www.youtube.com/watch?v=" + id;
const endpoint = new URL("https://www.youtube.com/oembed");
endpoint.search = new URLSearchParams({ format: "json", url: watch }).toString();
const response = await fetch(endpoint, { signal: AbortSignal.timeout(15000) });
if (!response.ok) throw new Error("YouTube oEmbed returned " + response.status);
const data = await response.json();
const thumbnail = new URL(data.thumbnail_url);
if (data.type !== "video" || data.provider_name !== "YouTube" || !data.title || !data.author_name ||
    thumbnail.protocol !== "https:" || !["i.ytimg.com", "img.youtube.com"].includes(thumbnail.hostname)) {
  throw new Error("Incomplete YouTube video preview");
}
const file = new URL("../shared/youtubePreviews.json", import.meta.url);
const previews = JSON.parse(await readFile(file, "utf8"));
previews[path] = { youtubeId: id, title: data.title, channel: data.author_name, thumbnail: thumbnail.href };
const temp = new URL(file.href + "." + process.pid);
await writeFile(temp, JSON.stringify(previews, null, 2) + "\n");
await rename(temp, file);
