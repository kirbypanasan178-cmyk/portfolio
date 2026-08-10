import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { ProjectTag } from "./ProjectTag";
import { projectImages } from "../../data/projectImages";
import "../../css/Projects.css"

type ProjectGroupProps = {
    slug: string;
    title: string;
    website?: string;
    subtitle?: string;
    description?: string;
    color: "blue" | "green" | "coral";
    tags: string[];
    delayIndex?: number;
    initialVisible?: number;
};

type Screenshot = { src: string; label: string };

// Keyed by project slug — must match projectsData.ts exactly
const screenshotsBySlug: Record<string, Screenshot[]> = {
  "pharmacy-e-commerce-system": [
    { src: projectImages.ecommerce.product, label: "Product section" },
    { src: projectImages.ecommerce.checkout, label: "Checkout section" },
    { src: projectImages.ecommerce.dashboard, label: "Dashboard section" },
  ],

  "coffee-shop-pos-inventory-system": [
    { src: projectImages.coffeeShop.menu, label: "Menu section" },
    { src: projectImages.coffeeShop.inventory, label: "Inventory section" },
    { src: projectImages.coffeeShop.history, label: "History section" },
  ],

  "smart-irrigation-monitoring-system": [
    { src: projectImages.monitoring.home, label: "Home section" },
    { src: projectImages.monitoring.waterUsage, label: "Water usage section" },
    {
      src: projectImages.monitoring.cabbageHistory,
      label: "Cabbage history section",
    },
  ],
};

export const ProjectGroup = ({
    slug,
    title,
    website,
    subtitle,
    description,
    color,
    tags,
    delayIndex = 0,
    initialVisible = 6,
}: ProjectGroupProps) => {
    const visibleTags = tags.slice(0, initialVisible);
    const [zoomedImg, setZoomedImg] = useState<Screenshot | null>(null);
    // BUG: images that fail to load (bad import path, 404, etc.) were rendering
    // as a broken-image icon or, in some browsers/layouts, effectively
    // collapsing to nothing. Track failures per-src so we can show a visible
    // fallback instead of a silent gap.
    const [failedSrcs, setFailedSrcs] = useState<Set<string>>(new Set());
    const screenshots = screenshotsBySlug[slug] ?? [];

    // Close the zoom modal on Escape so keyboard users aren't trapped,
    // and lock body scroll while it's open.
    useEffect(() => {
        if (!zoomedImg) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setZoomedImg(null);
        };

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [zoomedImg]);

    return (
        <div
            className="proj-group"
            style={{ "--proj-delay": `${delayIndex * 0.12}s` } as React.CSSProperties}
        >
            <div className="mb-2 flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
                <div className="flex flex-col gap-0.5">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-50">
                        {title}
                    </h3>

                    {website && (
                        <a
                            href={website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex w-fit items-center gap-0.5 text-sm text-blue-600 hover:underline dark:text-blue-400"
                        >
                            {website.replace(/^https?:\/\//, "")}
                            <span aria-hidden="true">↗</span>
                        </a>
                    )}
                </div>

                {subtitle && (
                    <span className="shrink-0 rounded-full border border-gray-200 px-2.5 py-0.5 text-xs font-medium text-gray-500 dark:border-gray-800 dark:text-gray-400">
                        {subtitle}
                    </span>
                )}
            </div>

            {description && (
                <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
                    {description}
                </p>
            )}
            {!description && <div className="mb-4" />}

            {/*
              Was a fixed grid-cols-1 sm:2 lg:4 layout, which left a dangling
              2-tag row whenever tags.length wasn't a multiple of 4 (this is
              what produced the uneven last row). flex-wrap sizes each tag to
              its content and reflows naturally regardless of count.
            */}
            <div className="flex flex-wrap gap-2">
                {visibleTags.map((tag, i) => (
                    <ProjectTag key={tag} label={tag} color={color} delayIndex={i} />
                ))}
            </div>

            {screenshots.length > 0 && (
                /*
                  min-w-0 on the grid + each figure stops CSS Grid's default
                  "min-width: auto" from letting a wide/uncompressed image
                  push a track past its column, which is a common cause of
                  images appearing to vanish or get clipped at small widths.
                  grid-cols-2 (was grid-cols-1) keeps two screenshots visible
                  even on narrow phones instead of one huge stacked column.
                */
                <div className="mt-4 grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
                    {screenshots.map((shot) => (
                        <figure key={shot.label} className="m-0 min-w-0">
                            {/*
                              BUG (fixed): this used to be aspect-video (16:9) with
                              object-cover, which crops a tall portrait mobile
                              screenshot down the middle — hence UI text getting
                              sliced off top/bottom. A shorter fixed height +
                              object-contain shows the whole screenshot, scaled
                              down to fit, with empty side bars instead of a crop.
                            */}
                            <div className="flex h-36 w-full items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-gray-100 sm:h-40 dark:border-gray-800 dark:bg-gray-800">
                                {!failedSrcs.has(shot.src) ? (
                                    <img
                                        src={shot.src}
                                        alt={`${title} - ${shot.label}`}
                                        loading="lazy"
                                        decoding="async"
                                        onClick={() => setZoomedImg(shot)}
                                        onError={() =>
                                            setFailedSrcs((prev) => new Set(prev).add(shot.src))
                                        }
                                        className="h-full w-full cursor-zoom-in object-contain transition hover:opacity-90"
                                    />
                                ) : (
                                    // Visible fallback instead of a silent blank tile when a src 404s.
                                    <div className="flex h-full w-full items-center justify-center px-2 text-center text-xs text-gray-400 dark:text-gray-500">
                                        {shot.label} unavailable
                                    </div>
                                )}
                            </div>
                            <figcaption className="mt-1.5 text-xs text-gray-500 dark:text-gray-400">
                                {shot.label}
                            </figcaption>
                        </figure>
                    ))}
                </div>
            )}

            <Link
                to={`/project-details/${slug}`}
                className="mt-4 flex w-fit items-center gap-1 text-sm font-medium text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
            >
                View all
                <span aria-hidden="true">↓</span>
            </Link>

            {zoomedImg &&
                createPortal(
                    /*
                      BUG (fixed): this modal used to render inline here, inside
                      .proj-group / .proj-card. .proj-card:hover applies
                      `transform: translateY(-2px)`, and any ancestor with a
                      non-none `transform` becomes the containing block for
                      `position: fixed` descendants — so the "fullscreen"
                      overlay was actually positioned relative to the hovered
                      card, not the viewport. That's why it appeared squeezed
                      into the top of the card with no reachable close button,
                      while body scroll stayed locked with no way out.
                      Portaling straight to document.body sidesteps any
                      transformed ancestor entirely.
                    */
                    <div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
                        onClick={() => setZoomedImg(null)}
                        role="dialog"
                        aria-modal="true"
                        aria-label={`${title} - ${zoomedImg.label}`}
                    >
                        <img
                            src={zoomedImg.src}
                            alt={`Zoomed: ${title} - ${zoomedImg.label}`}
                            className="max-h-full max-w-full cursor-zoom-out rounded-lg object-contain"
                            onClick={(e) => e.stopPropagation()}
                        />
                        <button
                            onClick={() => setZoomedImg(null)}
                            className="absolute right-4 top-4 text-2xl font-bold text-white hover:text-gray-300"
                            aria-label="Close"
                        >
                            ×
                        </button>
                    </div>,
                    document.body
                )}
        </div>
    );
};