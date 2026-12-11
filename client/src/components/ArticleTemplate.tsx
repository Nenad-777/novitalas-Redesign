import InstagramStoryShare from "./InstagramStoryShare";
import EditorialVideo from "./EditorialVideo";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ImageCaption from "@/components/ImageCaption";
import ShareButton from "@/components/ShareButton";
import SeoMeta from "@/components/SeoMeta";
import { useTheme } from "@/contexts/ThemeContext";
import { Children, isValidElement, useContext, useEffect, useRef, type ReactNode } from "react";
import { EditionEmbedContext } from "@/contexts/EditionEmbedContext";

type ArticleInlineImage = {
  type: "image";
  src: string;
  alt: string;
  credit?: ReactNode;
  heightClass?: string;
};

type ArticleSectionHeading = {
  type: "heading";
  text: string;
};

type ArticleRichParagraph = {
  type: "paragraph";
  content: ReactNode;
};

type ArticleInlineVideo = { type: "youtube"; youtubeId: string; title: string; credit?: string };

type ArticleParagraph =
  | string
  | ArticleInlineImage
  | ArticleSectionHeading
  | ArticleRichParagraph
  | ArticleInlineVideo;

function creditText(node: ReactNode): string {
  return Children.toArray(node).map(child => typeof child === "string" || typeof child === "number" ? String(child) : isValidElement<{children?: ReactNode}>(child) ? creditText(child.props.children) : "").join("");
}

const EM_DASH_REPLACEMENT = ",";

function normalizeEmDashes(text: string): string {
  return text.replace(/—/g, EM_DASH_REPLACEMENT);
}

type InfoBox = {
  title: string;
  items: string[];
};

type ArticleTemplateProps = {
  /** Route path used for SEO meta tags, e.g. "/geopolitika/ormuz". */
  path?: string;
  sectionLabel: string;
  title: string;
  dateLabel?: string;
  authorLabel?: string;
  deck?: string;
  imageSrc?: string;
  imageAlt?: string;
  imageCredit?: ReactNode;
  imageHeightClass?: string;
  /** Optional portrait-document rendering controls, default unchanged for all other articles. */
  imageMaxWidthPx?: number;
  imageObjectFit?: "cover" | "contain";
  imageFirst?: boolean;
  imageBeforeDeck?: boolean;
  deckBeforeImage?: boolean;
  localVideo?: { src: string; poster: string; title: string };
  videoHero?: { youtubeId: string; title: string; credit?: string; placement?: "afterDeck" };
  paragraphs: ArticleParagraph[];
  infoBox?: InfoBox;
  backHref: string;
  backLabel: string;
};

export default function ArticleTemplate({
  path,
  sectionLabel,
  title,
  dateLabel,
  authorLabel,
  deck,
  imageSrc,
  imageAlt = "",
  imageCredit,
  imageHeightClass = "h-[260px] md:h-[420px]",
  imageMaxWidthPx,
  imageObjectFit = "cover",
  imageFirst = false,
  imageBeforeDeck = false,
  deckBeforeImage = false,
  videoHero,
  localVideo,
  paragraphs,
  infoBox,
  backHref,
  backLabel,
}: ArticleTemplateProps) {
  const { theme } = useTheme();
  const embedded = useContext(EditionEmbedContext);
  const isDark = theme === "dark";
  const story = { title, section: sectionLabel, path: path || window.location.pathname,
    imageSrc: imageSrc || localVideo?.poster,
    credit: creditText(imageCredit) || videoHero?.credit };
  const storyButton = <InstagramStoryShare article={story} />;
  const progressRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (embedded) return;
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const distance = document.documentElement.scrollHeight - window.innerHeight;
        const progress = distance > 0 ? Math.max(0, Math.min(1, window.scrollY / distance)) : 0;
        if (progressRef.current) progressRef.current.style.transform = "scaleX(" + progress + ")";
      });
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      cancelAnimationFrame(frame);
    };
  }, [embedded]);

  const deckElement = deck ? (
            <p
              className="nt-article-deck mt-6 text-[18px] md:text-[20px] leading-[1.75]"
              style={{
                fontFamily: "'Lora', serif",
                color: isDark ? "#cfcac0" : "#222",
              }}
            >
              {normalizeEmDashes(deck)}
            </p>
          ) : null;

  return (
    <div
      className={embedded ? "min-h-screen flex flex-col transition-colors duration-300" : "nx-article-layout min-h-screen flex flex-col transition-colors duration-300"}
      style={{ backgroundColor: isDark ? "#101721" : "#f8f6f1" }}
    >
      {!embedded && <div ref={progressRef} className="nx-reading-progress" aria-hidden="true" />}
      {path && !embedded && (
        <SeoMeta
          path={path}
          title={title}
          description={deck}
          imageSrc={imageSrc}
        />
      )}
      {!embedded && <Header />}

      <main
        className={embedded ? "py-12 md:py-16 flex-1" : "nx-article-main py-12 md:py-16 flex-1"}
        style={{ backgroundColor: isDark ? "#101721" : "#f8f6f1" }}
      >
        <article lang="sr" data-story-article="true" className={embedded ? "max-w-[860px] mx-auto px-5" : "nx-reading-article max-w-[860px] mx-auto px-5"}>
          {localVideo && <div className="mb-8"><EditorialVideo {...localVideo}/></div>}
          {/* Video hero */}
          {imageFirst && videoHero && videoHero.placement !== "afterDeck" ? (
            <div className="mb-8">
              <div className="relative w-full aspect-video min-h-[202px] overflow-hidden border" style={{ borderColor: isDark ? "#2a2a2e" : "#eee", backgroundColor: "#000" }}>
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${videoHero.youtubeId}?rel=0`}
                  title={videoHero.title}
                  className="absolute inset-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
              {videoHero.credit ? <ImageCaption credit={videoHero.credit} /> : null}
              
            </div>
          ) : null}
          {/* Slika pre naslova */}
          {imageFirst && imageSrc && !videoHero && !localVideo ? (
            <div className="mb-5">
              <div
                className="border overflow-hidden"
                style={{
                  maxWidth: imageMaxWidthPx ? `${imageMaxWidthPx}px` : undefined,
                  marginInline: imageMaxWidthPx ? "auto" : undefined,
                  borderColor: isDark ? "#2a2a2e" : "#eee",
                  backgroundColor: isDark ? "#1a1c22" : "#f7f7f7",
                }}
              >
                <img
                  src={imageSrc}
                  alt={imageAlt}
                  className={`w-full ${imageHeightClass} ${imageObjectFit === "contain" ? "object-contain" : "object-cover"} object-center block`}
                  decoding="async"
                />
              </div>
              <ImageCaption credit={imageCredit} />
              
            </div>
          ) : null}
          {/* Rubrika */}
          <span className="kicker">{sectionLabel}</span>

          {/* Naslov */}
          <h1
            className="mt-3 text-[30px] md:text-[44px] font-bold leading-[1.1]"
            style={{
              fontFamily: "'Playfair Display', serif",
              color: isDark ? "#e0ddd5" : "#111",
            }}
          >
            {title}
          </h1>

          {/* Datum / autor */}
          {authorLabel ? (
            <div
              className="mt-3 flex items-center gap-2 text-[13px]"
              style={{
                fontFamily: "'Source Sans 3', sans-serif",
                color: isDark ? "#7a7872" : "#888",
              }}
            >
              <span
                className="font-semibold uppercase tracking-[0.05em]"
                style={{ color: isDark ? "#9a978f" : "#555" }}
              >
                {authorLabel}
              </span>
              {dateLabel ? (
                <>
                  <span>&bull;</span>
                  <span>{dateLabel}</span>
                </>
              ) : null}
            </div>
          ) : dateLabel ? (
            <p
              className="mt-3 uppercase"
              style={{
                fontFamily: "'Source Sans 3', sans-serif",
                fontSize: "12px",
                letterSpacing: "0.16em",
                color: isDark ? "#7f7a72" : "#888",
              }}
            >
              {dateLabel}
            </p>
          ) : null}

          {deckBeforeImage && deckElement}

          {videoHero?.placement === "afterDeck" ? (
            <figure className="mt-7 mb-3">
              <div className="relative w-full aspect-video overflow-hidden border" style={{ borderColor: isDark ? "#2a2a2e" : "#eee", backgroundColor: "#000" }}>
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${videoHero.youtubeId}?rel=0`}
                  title={videoHero.title}
                  className="absolute inset-0 w-full h-full"
                  allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
              <ImageCaption credit={<>{videoHero.credit} · <a className="underline" href={`https://www.youtube.com/watch?v=${videoHero.youtubeId}`}>Otvori na YouTube-u</a></>} />
              {imageCredit ? <ImageCaption credit={imageCredit} /> : null}
            </figure>
          ) : null}

          {/* Glavna ilustracija */}
          {!imageFirst && imageSrc && !videoHero && !localVideo ? (
            <figure className="mt-7 mb-7">
              <div className="border overflow-hidden" style={{ borderColor: isDark ? "#2a2a2e" : "#eee", backgroundColor: isDark ? "#1a1c22" : "#f7f7f7" }}>
                <img src={imageSrc} alt={imageAlt} className={`w-full ${imageHeightClass} ${imageObjectFit === "contain" ? "object-contain" : "object-cover"} object-center block`} decoding="async" />
              </div>
              <ImageCaption credit={imageCredit} />
              
            </figure>
          ) : null}

          {/* Jedinstvena grupa za deljenje, odmah ispod glavne fotografije. */}
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
            <ShareButton />
            {storyButton}
          </div>

          {!deckBeforeImage && deckElement}

          {/* Tekst */}
          <div className="mt-8">
            {paragraphs.map((p, idx) => (
              <div key={idx}>
                {typeof p === "string" ? (
                  <p
                    className={
                      idx === 0
                        ? // ✅ DROP CAP (prvo slovo velikoooo, magazinski)
                          "nt-article-paragraph nt-article-first-paragraph text-[18px] md:text-[20px] leading-[1.75] first-letter:text-[64px] first-letter:font-bold first-letter:mr-2 first-letter:float-left first-letter:leading-[0.9]"
                        : "nt-article-paragraph mt-5 text-[17px] md:text-[18px] leading-[1.8]"
                    }
                    style={{
                      fontFamily: "'Lora', serif",
                      color: isDark
                        ? idx === 0
                          ? "#cfcac0"
                          : "#b7b2aa"
                        : idx === 0
                          ? "#222"
                          : "#333",
                    }}
                  >
                    {normalizeEmDashes(p)}
                  </p>
                ) : p.type === "heading" ? (
                  <h2
                    className="mt-10 text-[26px] md:text-[32px] font-bold leading-[1.2]"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      color: isDark ? "#e0ddd5" : "#111",
                    }}
                  >
                    {p.text}
                  </h2>
                ) : p.type === "youtube" ? (
                  <figure className="mt-8 mb-8">
                    <div className="relative w-full aspect-video overflow-hidden border" style={{borderColor: isDark ? "#2a2a2e" : "#eee", backgroundColor: "#000"}}>
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${p.youtubeId}?rel=0`}
                        title={p.title}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        referrerPolicy="strict-origin-when-cross-origin"
                      />
                    </div>
                    <a
                      href={`https://www.youtube.com/watch?v=${p.youtubeId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-block text-[14px] underline underline-offset-4"
                      style={{ color: isDark ? "#d9bf7a" : "#8B0000", fontFamily: "'Source Sans 3', sans-serif" }}
                    >
                      Pogledajte trejler na YouTube-u
                    </a>
                    {p.credit ? <ImageCaption credit={p.credit}/> : null}
                  </figure>
                ) : p.type === "paragraph" ? (
                  <p
                    className={
                      idx === 0
                        ? "nt-article-paragraph nt-article-first-paragraph text-[18px] md:text-[20px] leading-[1.75] first-letter:text-[64px] first-letter:font-bold first-letter:mr-2 first-letter:float-left first-letter:leading-[0.9]"
                        : "nt-article-paragraph mt-5 text-[17px] md:text-[18px] leading-[1.8]"
                    }
                    style={{
                      fontFamily: "'Lora', serif",
                      color: isDark
                        ? idx === 0
                          ? "#cfcac0"
                          : "#b7b2aa"
                        : idx === 0
                          ? "#222"
                          : "#333",
                    }}
                  >
                    {p.content}
                  </p>
                ) : (
                  <figure
                    className="mt-5 border overflow-hidden"
                    style={{
                      borderColor: isDark ? "#2a2a2e" : "#eee",
                      backgroundColor: isDark ? "#1a1c22" : "#f7f7f7",
                    }}
                  >
                    <img
                      src={p.src}
                      alt={p.alt}
                      className={`w-full ${p.heightClass ?? "h-[240px] md:h-[420px]"} object-cover object-center block`}
                      loading="lazy"
                      decoding="async"
                    />
                    {p.credit ? (
                      <figcaption className="photo-credit px-2 pb-2">
                        {p.credit}
                      </figcaption>
                    ) : null}
                  </figure>
                )}


              </div>
            ))}
          </div>

          {/* Info Box */}
          {infoBox ? (
            <div
              className="mt-10 p-5 border-l-4"
              style={{
                borderLeftColor: isDark ? "#d9bf7a" : "#8B0000",
                backgroundColor: isDark ? "#1a1c22" : "#f5f0e8",
              }}
            >
              <p
                className="text-[13px] font-bold uppercase tracking-[0.12em] mb-3"
                style={{
                  fontFamily: "'Source Sans 3', sans-serif",
                  color: isDark ? "#d9bf7a" : "#8B0000",
                }}
              >
                {infoBox.title}
              </p>
              <ul className="list-none p-0 m-0 space-y-2">
                {infoBox.items.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-[16px] leading-[1.6]"
                    style={{
                      fontFamily: "'Lora', serif",
                      color: isDark ? "#b7b2aa" : "#333",
                    }}
                  >
                    <span
                      style={{ color: isDark ? "#d9bf7a" : "#8B0000" }}
                      className="mt-[2px] shrink-0"
                    >
                      ▪
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {/* Back is controlled by the edition shell when embedded. */}
          {!embedded && <div className="mt-12">
            <a
              href={backHref}
              className="inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.08em] uppercase no-underline"
              style={{
                fontFamily: "'Source Sans 3', sans-serif",
                color: isDark ? "#d9bf7a" : "#8B0000",
              }}
            >
              {backLabel}
            </a>
          </div>}
        </article>
      </main>

      {!embedded && <Footer />}
    </div>
  );
}
