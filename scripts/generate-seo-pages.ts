/**
 * generate-seo-pages.ts
 *
 * Post-build script that:
 *   1. Pre-generates a static index.html for every article route with full
 *      OG / Twitter meta tags, canonical URL, and JSON-LD NewsArticle markup.
 *   2. Generates a complete sitemap.xml that includes all static pages AND
 *      every article registered in shared/seo.ts or shared/articleMeta.ts.
 *
 * Why this is needed:
 *   The project is deployed as a static SPA on Vercel. vercel.json rewrites
 *   all unmatched requests to the root index.html, which has empty og:image
 *   tags. Social crawlers (Viber, WhatsApp, etc.) therefore see no preview
 *   image when someone shares an article URL.
 *
 * How it works:
 *   After `vite build` produces dist/public/index.html, this script reads
 *   that template, injects route-specific OG / Twitter meta tags for each
 *   known article route, and writes the result to
 *   dist/public/<route>/index.html.
 *
 *   Vercel's static-file serving takes precedence over rewrites, so these
 *   pre-generated files are served directly to crawlers while the React SPA
 *   still loads correctly for regular users (all asset paths are absolute).
 *
 * Adding a new article:
 *   Add one entry to shared/articleMeta.ts (or shared/seo.ts for custom copy).
 *   On the next `npm run build` the article will automatically get:
 *     - A pre-rendered index.html with full SEO meta tags
 *     - An entry in sitemap.xml
 *   No other files need to be changed.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { seoData } from "../shared/seo.js";
import { editorialSrcSet, EDITORIAL_SIZES } from "../shared/editorialImages.js";
import {
  articleMeta,
  buildSEOFromArticleMeta,
  buildJsonLd,
} from "../shared/articleMeta.js";

const SITE_BASE = "https://novitalas.org";
const EVENING_IMAGE_DIMENSIONS: Record<string, readonly [number, number]> = {
  "https://novitalas.org/news/izraelski-obavestajni-podaci-kuba.webp": [1920, 1080],
  "https://novitalas.org/news/kuba-medjunarodno-pravo-reakcije-sveta.webp": [1920, 1080],
  "https://novitalas.org/news/sad-vojni-napad-na-kubu.webp": [1672, 941],
  "https://novitalas.org/news/kuba-americki-brod.jpg": [1920, 1371],
  "https://novitalas.org/news/srbija-novi-ekonomski-model.jpg": [1920, 1080],
  "https://novitalas.org/news/ciklon-sobova.jpg": [1672, 941],
  "https://novitalas.org/news/catherine-pollard.jpg": [1920, 1080],
  "https://novitalas.org/news/aristotel-aleksandar-mieza.webp": [1920, 1080],
  "https://novitalas.org/news/evropa-novi-bezbednosni-poredak.jpg": [1920, 1080],
  "https://novitalas.org/news/koreja-saveznistvo-na-niti.jpg": [1920, 1080],
  "https://novitalas.org/news/nemacka-obavestajne-sluzbe.jpg": [1920, 1080],
  "https://novitalas.org/news/grad-koji-prepoznaje-svako-lice.jpg": [1920, 1080],
  "https://novitalas.org/news/baric-eksplozija.jpg": [1920, 1080],
  "https://novitalas.org/news/akira-digitalni-kriminal.jpg": [1920, 1080],
  "https://novitalas.org/news/leonid-sejka.jpg": [1920, 1080],
  "https://novitalas.org/news/g20-samit-2026.jpg": [1920, 1080],
  "https://novitalas.org/news/baric-arhivska-2015.jpg": [4608, 2592],
  "https://novitalas.org/news/ink-premijera-toronto.jpg": [1600, 900],
  "https://novitalas.org/news/izrael-posle-netanjahua.jpg": [1664, 936],
  "https://novitalas.org/news/military-schengen.jpg": [1664, 936],
  "https://novitalas.org/news/landtag-saksonija-anhalt.webp": [1920, 1282],
  "https://novitalas.org/news/ice-age-birds-share.jpg": [1200, 630],
  "https://novitalas.org/news/geografija-skrivene-pretnje.jpg": [1600, 900],
  "https://novitalas.org/news/sporni-transkript-moskva.png": [1672, 941],
  "https://novitalas.org/news/pancevo-marek-slusarczyk.jpg": [1000, 666],
  "https://novitalas.org/news/dom-narodne-skupstine.jpg": [4000, 3000],
  "https://novitalas.org/news/benu-nasa.jpg": [1920, 1440],
};
const ORIGINAL_ILLUSTRATION_ALTS = [
  ["https://novitalas.org/news/izraelski-obavestajni-podaci-kuba.webp","Konceptualna ilustracija obaveštajnog dosijea sa senkama američke i izraelske zastave i geografskom kartom Kube."],
  ["https://novitalas.org/news/kuba-medjunarodno-pravo-reakcije-sveta.webp","Sala Saveta bezbednosti Ujedinjenih nacija u Njujorku, 6. septembra 2024. godine, arhivska fotografija."],
  ["https://novitalas.org/news/sad-vojni-napad-na-kubu.webp","Crveno-crna grafička ilustracija aviona iznad obale Havane."],
  ["https://novitalas.org/news/kuba-americki-brod.jpg","Američki vojni brod USS Hershel „Woody“ Williams na Atlantiku 17. oktobra 2020. godine, arhivska fotografija."],
  ["https://novitalas.org/news/srbija-novi-ekonomski-model.jpg","Otvorena knjiga iz čijih stranica izrastaju krovovi fabričkih hala."],
  ["https://novitalas.org/news/ciklon-sobova.jpg","Umetnička rekonstrukcija stada sobova koje se kreće u kružnoj formaciji u snežnom arktičkom pejzažu."],
  ["https://novitalas.org/news/catherine-pollard.jpg","Ketrin Polard, diplomatkinja iz Gvajane i dugogodišnja zvaničnica Ujedinjenih nacija."],
  ["https://novitalas.org/news/aristotel-aleksandar-mieza.webp","Rimska staklena kameja plave boje sa portretom Aleksandra Makedonskog u lavljoj koži."],
  ["https://novitalas.org/news/evropa-novi-bezbednosni-poredak.jpg","Stilizovana mapa Evrope u obliku pregovaračkog stola preko kojeg se pružaju tri ljudske senke."],
  ["https://novitalas.org/news/koreja-saveznistvo-na-niti.jpg","Tamna silueta Korejskog poluostrva iznad jedne zategnute crvene niti."],
  ["https://novitalas.org/news/nemacka-obavestajne-sluzbe.jpg","Monumentalna ljudska senka pruža se preko kamenog platoa prema Brandenburškoj kapiji u Berlinu."],
  ["https://novitalas.org/news/grad-koji-prepoznaje-svako-lice.jpg","Na crno-beloj ilustraciji londonske ulice tanki tamnocrveni kvadrat izdvaja jedno lice u gomili."],
  ["https://novitalas.org/news/baric-eksplozija.jpg","Grafička ilustracija velikog crnog oblaka eksplozije na crvenoj podlozi."],
  ["https://novitalas.org/news/akira-digitalni-kriminal.jpg","Mreža tankih crnih linija i čvorišta sa dva tamnocrvena kraja u središtu."],
  ["https://novitalas.org/news/leonid-sejka.jpg","Odbačeni predmeti i komad luka u prvom planu, s obrisom zamka u daljini."],
  ["https://novitalas.org/news/g20-samit-2026.jpg","Kružni konferencijski sto sa obrisima kontinenata, posmatran odozgo."],
  ["https://novitalas.org/news/baric-arhivska-2015.jpg","Pogled iz vazduha na Barič, Savu i fabrički kompleks „Prve iskre“, 2015."],
  ["https://novitalas.org/news/ink-premijera-toronto.jpg","Gaj Pirs, Džek O’Konel i Deni Bojl na premijeri filma „Ink“ u Torontu. Foto: Gabriel Hutchinson / Wikimedia Commons, CC BY-SA 4.0."],
  ["https://novitalas.org/news/izrael-posle-netanjahua.jpg","Prazna tamnoplava stolica i senka profila Benjamina Netanjahua na zidu."],
  ["https://novitalas.org/news/military-schengen.jpg","Zlatna linija prolazi kroz poravnate otvore četiri svetle pregrade na tamnoplavoj pozadini."],
  ["https://novitalas.org/news/landtag-saksonija-anhalt.webp","Prazna plenarna sala pokrajinskog parlamenta Saksonije-Anhalt u Magdeburgu. Foto: © ltlsa/stb."],
  ["https://novitalas.org/news/ice-age-birds-share.jpg","Dve ptičje figurine od mamutove kljove iz pećine Hohle Fels na crnoj pozadini. Foto: © Universität Tübingen – Ralf Ehmann / Grafik: urmu"],
  ["https://novitalas.org/news/geografija-skrivene-pretnje.jpg","Karta Evrope sa Srbijom u bordo boji i simboličnom tamnom senkom"],
  ["https://novitalas.org/news/sporni-transkript-moskva.png", "Prazan papir na diplomatskom stolu između obrisa Londona, Pariza i Moskve."],
  ["https://novitalas.org/news/pancevo-marek-slusarczyk.jpg", "Arhivski snimak Rafinerije nafte u Pančevu iz vazduha."],
  ["https://novitalas.org/news/dom-narodne-skupstine.jpg", "Arhivska fotografija Doma Narodne skupštine u Beogradu."],
  ["https://novitalas.org/news/benu-nasa.jpg", "Kamenčići i prašina asteroida Benu u otvorenom sakupljaču sonde OSIRIS-REx."],
  ["https://novitalas.org/news/vise-oslonaca-studentski-pokret.png","Crvena pletena mreža na odvojenim kamenim osloncima iznad stilizovanog ušća Save u Dunav."],
  ["https://novitalas.org/news/spanija-posle-izbora.png","Grafička ilustracija madridskog trga Puerta del Sol prekrivenog španskim zastavama."],
  ["https://novitalas.org/news/vukovi-po-meri-proslosti.webp","Savremeni vuk uz otisak fosilne lobanje."],
  ["https://novitalas.org/news/marijanski-rov-vulkanski-tragovi.webp","Snop svetla robotske ronilice otkriva kamene naslage na padini rova."],
  ["https://novitalas.org/news/terra-poslednji-pogled.webp","Mali satelit Terra iznad tamnog Zemljinog horizonta, oivičenog tankom plavom linijom atmosfere."],
  ["https://novitalas.org/news/europe-energy-crisis.jpg", "Zaleđena karta Evrope preko koje prolazi gasovod sa narandžastim plamenom."],
  ["https://www.novitalas.org/og/kineska-flota-5b388e5.png", "AI generisana ilustracija kineske pomorske formacije na otvorenom moru."],
  ["https://www.novitalas.org/og/three-leaders-df41892.png", "Urednička AI ilustracija Donalda Trampa, Si Đinpinga i Vladimira Putina iznad mape sveta, sa dugim senkama preko kontinenata."],
] as const;

/** Static pages that are always included in the sitemap regardless of article registries. */
const STATIC_SITEMAP_ENTRIES: Array<{
  loc: string;
  lastmod?: string;
  changefreq: string;
  priority: string;
}> = [
  { loc: "/", changefreq: "daily", priority: "1.0" },
  { loc: "/geopolitika", changefreq: "daily", priority: "0.8" },
  { loc: "/srbija", changefreq: "daily", priority: "0.8" },
  { loc: "/nasa-planeta", changefreq: "daily", priority: "0.8" },
  { loc: "/nasa-planeta/artemis-live", changefreq: "monthly", priority: "0.7" },
  { loc: "/obavestajni-izvori", changefreq: "daily", priority: "0.8" },
  { loc: "/kultura", changefreq: "weekly", priority: "0.8" },
];

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function injectSEO(
  html: string,
  route: string,
  seo?: ReturnType<typeof buildSEOFromArticleMeta>
): string {
  const resolvedSeo = seo ?? seoData[route];
  if (!resolvedSeo) return html;

  let result = html
    .replace(
      /<title>.*?<\/title>/,
      `<title>${escapeHtml(resolvedSeo.title)}</title>`
    )
    .replace(
      /(<meta\s+name="description"\s+content=")[^"]*(")/,
      `$1${escapeHtml(resolvedSeo.description)}$2`
    )
    .replace(
      /(<meta\s+name="keywords"\s+content=")[^"]*(")/,
      `$1${escapeHtml(resolvedSeo.keywords ?? "")}$2`
    )
    .replace(/(<meta\s+property="og:type"\s+content=")[^"]*(")/, `$1article$2`)
    .replace(
      /(<meta\s+property="og:title"\s+content=")[^"]*(")/,
      `$1${escapeHtml(resolvedSeo.ogTitle)}$2`
    )
    .replace(
      /(<meta\s+property="og:description"\s+content=")[^"]*(")/,
      `$1${escapeHtml(resolvedSeo.ogDescription)}$2`
    )
    .replace(
      /(<meta\s+property="og:url"\s+content=")[^"]*(")/,
      `$1${escapeHtml(resolvedSeo.ogUrl)}$2`
    )
    .replace(
      /(<meta\s+property="og:image"\s+content=")[^"]*(")/,
      `$1${escapeHtml(resolvedSeo.ogImage)}$2`
    )
    .replace(
      /(<meta\s+name="twitter:card"\s+content=")[^"]*(")/,
      `$1summary_large_image$2`
    )
    .replace(
      /(<meta\s+name="twitter:title"\s+content=")[^"]*(")/,
      `$1${escapeHtml(resolvedSeo.twitterTitle)}$2`
    )
    .replace(
      /(<meta\s+name="twitter:description"\s+content=")[^"]*(")/,
      `$1${escapeHtml(resolvedSeo.twitterDescription)}$2`
    )
    .replace(
      /(<meta\s+name="twitter:image"\s+content=")[^"]*(")/,
      `$1${escapeHtml(resolvedSeo.twitterImage)}$2`
    );

  // Derive the MIME type from the image URL's file extension.
  const ext = resolvedSeo.ogImage.split(".").pop()?.toLowerCase() ?? "jpg";
  const mimeTypes: Record<string, string> = {
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    png: "image/png",
    webp: "image/webp",
    gif: "image/gif",
  };
  const ogImageMime = mimeTypes[ext] ?? "image/jpeg";
  const eveningImageDimensions = EVENING_IMAGE_DIMENSIONS[resolvedSeo.ogImage];
  const originalIllustrationAlt = ORIGINAL_ILLUSTRATION_ALTS.find(([url]) => resolvedSeo.ogImage === url)?.[1];

  // Insert extra OG image tags for Viber/WhatsApp compatibility right after
  // the og:image tag.  These are not present in the base index.html template.
  // Dimensions default to the widely-supported 1200×630 recommendation; all
  // OG images in this project are expected to match those proportions.
  const gardijanImage = resolvedSeo.ogImage.endsWith("/news/gardijan-studentski-pokret-2026-10-21.png");
  const restoredFullResolutionImage = resolvedSeo.ogImage.endsWith("/news/aramco-dhahran-2026-10-23.png") || gardijanImage || resolvedSeo.ogImage.endsWith("/news/shakespeare-shadow-2026-10-20.png") || /\/news\/(?:(?:odihr|kekova)-approved-full\.webp|ko-ce-pobediti-na-izborima-2026-10-19\.png)$/.test(resolvedSeo.ogImage);
  const slomCivilizacijeImage = resolvedSeo.ogImage.endsWith("/news/slom-civilizacije.jpg");
  const albanijaProtestiImage = resolvedSeo.ogImage.endsWith("/news/albanija-protesti.jpg");
  const krajRataImage = resolvedSeo.ogImage.endsWith("/news/kraj-rata-ukrajina.jpg");
  const abuDabiImage = resolvedSeo.ogImage.endsWith("/news/abu-dabi-pregovori.jpg");
  const frankfurtImage = resolvedSeo.ogImage.endsWith("/news/frankfurt-nova-generacija.jpg");
  const sestDanaImage = resolvedSeo.ogImage.endsWith("/news/sest-dana-srbija-analiza.jpg");
  const putinEvropaImage = resolvedSeo.ogImage.endsWith("/news/putin-odnosi-evropa.jpg");
  const pompejaImage = resolvedSeo.ogImage.endsWith("/news/pompeja-otkrice.jpg");
  const ed138Image = resolvedSeo.ogImage.endsWith("/news/ed138-2026-10-29.webp");
  const postElectionOdihrImage = resolvedSeo.ogImage.endsWith("/news/odihr-izbori-problemi-2026-10-27.jpg");
  const internationalObserversImage = resolvedSeo.ogImage.endsWith("/news/medjunarodni-posmatraci-izbori-2026-10-20.jpg");
  if (frankfurtImage || sestDanaImage || putinEvropaImage || pompejaImage || ed138Image || postElectionOdihrImage || resolvedSeo.ogImage.endsWith("/news/srbija-primer-evropi-2026-10-26-og.jpg") || resolvedSeo.ogImage.endsWith("/news/aramco-dhahran-2026-10-23.png") || gardijanImage || internationalObserversImage || resolvedSeo.ogImage.endsWith("/news/shakespeare-shadow-2026-10-20.png")) {
    result = result.replace(/<meta\s+property="og:image:(?:secure_url|type|width|height|alt)"[^>]*>\s*/g, "");
  }
  // Remove the homepage preview metadata before inserting article-specific tags.
  // Duplicate OG image tags caused messaging crawlers to pick the generic image.
  result = result.replace(/<meta\s+property="og:image:(?:secure_url|type|width|height|alt)"[^>]*>\s*/g, "");
  const extraOgImageTags = [
    `    <meta property="og:image:secure_url" content="${escapeHtml(resolvedSeo.ogImage)}" />`,
    `    <meta property="og:image:type" content="${ogImageMime}" />`,
    `    <meta property="og:image:width" content="${eveningImageDimensions?.[0] ?? (slomCivilizacijeImage ? 1671 : (albanijaProtestiImage || krajRataImage) ? 1536 : abuDabiImage ? 1536 : frankfurtImage ? 1536 : sestDanaImage ? 1536 : putinEvropaImage ? 1880 : pompejaImage ? 1920 : ed138Image ? 1672 : postElectionOdihrImage ? 1536 : internationalObserversImage ? 1536 : (restoredFullResolutionImage || originalIllustrationAlt) ? 1672 : 1200)}" />`,
    `    <meta property="og:image:height" content="${eveningImageDimensions?.[1] ?? (slomCivilizacijeImage ? 941 : (albanijaProtestiImage || krajRataImage) ? 864 : abuDabiImage ? 1024 : frankfurtImage ? 864 : sestDanaImage ? 864 : putinEvropaImage ? 1160 : pompejaImage ? 1014 : ed138Image ? 941 : postElectionOdihrImage ? 1024 : internationalObserversImage ? 864 : (restoredFullResolutionImage || originalIllustrationAlt) ? 941 : 630)}" />`,
    ...(originalIllustrationAlt ? [
      `    <meta property="og:image:alt" content="${escapeHtml(originalIllustrationAlt)}" />`,
      `    <meta name="twitter:image:alt" content="${escapeHtml(originalIllustrationAlt)}" />`,
    ] : []),
  ].join("\n");

  result = result.replace(
    /(<meta\s+property="og:image"[^>]*>)/,
    `$1\n${extraOgImageTags}`
  );

  // Add og:article:published_time when a publish date is available.
  if (resolvedSeo.datePublished) {
    const publishedTimeTag = `    <meta property="og:article:published_time" content="${escapeHtml(resolvedSeo.datePublished)}T00:00:00+01:00" />`;
    result = result.replace(/(<\/head>)/, `${publishedTimeTag}\n  $1`);
  }

  // Add a canonical link element so crawlers know the authoritative URL.
  const canonicalTag = `    <link rel="canonical" href="${escapeHtml(resolvedSeo.ogUrl)}" />`;
  result = result.replace(/(<\/head>)/, `${canonicalTag}\n  $1`);

  // Inject NewsArticle JSON-LD structured data before </body>.
  const jsonLdData = buildJsonLd({
    title: resolvedSeo.ogTitle,
    description: resolvedSeo.description,
    ogUrl: resolvedSeo.ogUrl,
    ogImage: resolvedSeo.ogImage,
    datePublished: resolvedSeo.datePublished,
    author: resolvedSeo.author,
    section: resolvedSeo.section,
  });
  const jsonLdScript = `  <script type="application/ld+json">\n    ${JSON.stringify(jsonLdData, null, 2).replace(/\n/g, "\n    ")}\n  </script>`;
  result = result.replace(/(<\/body>)/, `${jsonLdScript}\n  $1`);

  // Video-led articles can deliberately opt out of a separate preview image.
  if (!resolvedSeo.ogImage) {
    result = result.replace(/<meta\s+property="og:image(?::[^"]+)?"[^>]*>\s*/g, "");
  }
  if (!resolvedSeo.twitterImage) {
    result = result
      .replace(/<meta\s+name="twitter:image(?::[^"]+)?"[^>]*>\s*/g, "")
      .replace(/(<meta\s+name="twitter:card"\s+content=")summary_large_image(")/, "$1summary$2");
  }

  return result;
}

/**
 * Generate a sitemap.xml that covers both static category pages and every
 * article registered in shared/seo.ts or shared/articleMeta.ts.
 *
 * The file is written to dist/public/sitemap.xml so it is served by the
 * static file server (Vercel, Express) and discovered by search engines.
 * Adding a new article to either registry automatically includes it here
 * on the next build — no manual editing required.
 */
function generateSitemap(
  distPublicPath: string,
  mergedSeoData: Record<string, ReturnType<typeof buildSEOFromArticleMeta>>
): void {
  const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD

  const urlElements: string[] = [];

  // 1. Static / category pages
  for (const entry of STATIC_SITEMAP_ENTRIES) {
    urlElements.push(
      [
        `  <url>`,
        `    <loc>${SITE_BASE}${entry.loc}</loc>`,
        `    <lastmod>${entry.lastmod ?? today}</lastmod>`,
        `    <changefreq>${entry.changefreq}</changefreq>`,
        `    <priority>${entry.priority}</priority>`,
        `  </url>`,
      ].join("\n")
    );
  }

  // 2. Individual article pages (sorted by datePublished descending, then path)
  const articleEntries = Object.entries(mergedSeoData).sort(([, a], [, b]) => {
    const dateA = a.datePublished ?? "0000-00-00";
    const dateB = b.datePublished ?? "0000-00-00";
    return dateB.localeCompare(dateA);
  });

  for (const [route, seo] of articleEntries) {
    const lastmod = seo.datePublished ?? today;
    urlElements.push(
      [
        `  <url>`,
        `    <loc>${escapeHtml(seo.ogUrl ?? `${SITE_BASE}${route}`)}</loc>`,
        `    <lastmod>${lastmod}</lastmod>`,
        `    <changefreq>monthly</changefreq>`,
        `    <priority>0.7</priority>`,
        `  </url>`,
      ].join("\n")
    );
  }

  const xml = [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...urlElements,
    `</urlset>`,
    ``,
  ].join("\n");

  const sitemapPath = path.join(distPublicPath, "sitemap.xml");
  fs.writeFileSync(sitemapPath, xml, "utf-8");
  console.log(
    `\n✅ Sitemap written to dist/public/sitemap.xml (${articleEntries.length} articles + ${STATIC_SITEMAP_ENTRIES.length} static pages)`
  );
}

async function main() {
  const distPublicPath = path.resolve(__dirname, "../dist/public");
  const indexHtmlPath = path.join(distPublicPath, "index.html");

  if (!fs.existsSync(indexHtmlPath)) {
    console.error(
      "ERROR: dist/public/index.html not found. Run `vite build` first."
    );
    process.exit(1);
  }

  const template = fs.readFileSync(indexHtmlPath, "utf-8");

  // Merge seo.ts routes with articleMeta routes.
  // seo.ts entries (explicit) take priority; articleMeta provides the rest.
  const mergedSeoData: Record<
    string,
    ReturnType<typeof buildSEOFromArticleMeta>
  > = {};

  // 1. Seed with auto-derived articleMeta entries
  for (const meta of articleMeta) {
    mergedSeoData[meta.path] = buildSEOFromArticleMeta(meta);
  }

  // 2. Override with explicit seo.ts entries (higher priority)
  for (const [route, data] of Object.entries(seoData)) {
    mergedSeoData[route] = data;
  }

  const routes = Object.keys(mergedSeoData);
  console.log(`Generating ${routes.length} pre-rendered SEO pages…`);

  for (const route of routes) {
    const seo = mergedSeoData[route];
    // Build a temporary per-route seoData object for injectSEO
    const injectedHtml = injectSEO(template, route, seo);

    // Strip leading slash and create the target directory.
    const routeSegment = route.replace(/^\//, "");
    const routeDir = path.join(distPublicPath, routeSegment);

    fs.mkdirSync(routeDir, { recursive: true });

    const outputPath = path.join(routeDir, "index.html");
    fs.writeFileSync(outputPath, injectedHtml, "utf-8");

    console.log(`  ✓ ${route}`);
  }

  console.log(`\n✅ Done — ${routes.length} SEO pages written to dist/public/`);

  // Only the actual homepage preloads its current hero. The article templates
  // above are intentionally generated from the original HTML without that hint.
  const heroDeclaration = fs.readFileSync(path.resolve(__dirname, "../client/src/pages/Home.tsx"), "utf-8")
    .match(/^export const HERO_ARTICLE = (.+);$/m);
  if (heroDeclaration) {
    try {
      const hero = JSON.parse(heroDeclaration[1]) as { href: string; imageSrc: string };
      const previews = JSON.parse(fs.readFileSync(path.resolve(__dirname, "../shared/youtubePreviews.json"), "utf-8"));
      const srcset = editorialSrcSet(hero.imageSrc);
      if (srcset && !previews[hero.href]) {
        // The path guard also covers routes served through the SPA fallback.
        // No fallback href: older browsers that do not support responsive
        // preload simply honor the hero's fetchPriority, without two downloads.
        const hint = '<script>if(location.pathname==="/"){var l=document.createElement("link");if("imageSrcset" in l){l.rel="preload";l.as="image";l.setAttribute("imagesrcset",'+JSON.stringify(srcset)+');l.setAttribute("imagesizes",'+JSON.stringify(EDITORIAL_SIZES.hero)+');l.setAttribute("fetchpriority","high");document.head.appendChild(l)}}</script>';
        const rootHtml = fs.readFileSync(indexHtmlPath, "utf-8");
        fs.writeFileSync(indexHtmlPath, rootHtml.replace("<head>", "<head>\n    " + hint), "utf-8");
      }
    } catch (error) {
      console.warn("Homepage image preload skipped; the hero remains eager.", error);
    }
  }

  // Generate the dynamic sitemap covering all known article routes.
  generateSitemap(distPublicPath, mergedSeoData);
}

main().catch(err => {
  console.error("generate-seo-pages failed:", err);
  process.exit(1);
});
