import { useEffect, useRef, useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { projectsData } from "../data/projectsData";
import { Reveal } from "../components/shared/Reveal";
import "../css/ProjectDetails.css"

type AccentVariant = { bg: string; text: string; border: string };
type AccentPair = { light: AccentVariant; dark: AccentVariant };
type AccentColor = "blue" | "green" | "coral";

const colorAccent: Record<AccentColor, AccentPair> = {
    blue: {
        light: { bg: "#E6F1FB", text: "#0C447C", border: "#378ADD" },
        dark: { bg: "#14273A", text: "#7EB6F0", border: "#4A9AE8" },
    },
    green: {
        light: { bg: "#EAF3DE", text: "#27500A", border: "#639922" },
        dark: { bg: "#1A2415", text: "#A3D67A", border: "#7CB342" },
    },
    coral: {
        light: { bg: "#FAECE7", text: "#712B13", border: "#D85A30" },
        dark: { bg: "#2A1A15", text: "#F0A080", border: "#E67A50" },
    },
};

/**
 * Exposes an accent color pair as CSS custom properties so
 * ProjectDetails.css can switch between light/dark via the .dark class
 * (the same toggle Hero.tsx sets on <html>). Pulled out of the component
 * body so ProjectDetails itself isn't doing object-literal construction
 * inline — same behavior, easier to scan.
 */
const getAccentVars = (color: AccentColor): React.CSSProperties => {
    const accent = colorAccent[color];
    return {
        "--pd-accent-bg-light": accent.light.bg,
        "--pd-accent-text-light": accent.light.text,
        "--pd-accent-border-light": accent.light.border,
        "--pd-accent-bg-dark": accent.dark.bg,
        "--pd-accent-text-dark": accent.dark.text,
        "--pd-accent-border-dark": accent.dark.border,
    } as React.CSSProperties;
};

export const ProjectDetails = () => {
    const { slug } = useParams<{ slug: string }>();
    const project = slug ? projectsData[slug] : undefined;

    // isLoading/scroll-reset must run every render (rules of hooks), so this
    // sits above the `if (!project)` early return below.
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setIsLoading(true);
        window.scrollTo(0, 0);
        // Simulated load — projectsData is a static import so there's no real
        // async fetch to key off. Replace this timeout with your actual
        // loading flag if project data ever comes from an API.
        const timer = setTimeout(() => setIsLoading(false), 400);
        return () => clearTimeout(timer);
    }, [slug]);

    if (!project) return <Navigate to="/" replace />;

    if (isLoading) {
        return <ProjectDetailsSkeleton />;
    }

    const {
        title, subtitle, description, tags, color,
        overview, purpose, role, techStack,
        keyFeatures, technicalChallenges, architecture,
        screenshots, whatILearned, futureImprovements,
    } = project;

    const allTechItems = [...techStack.frontend, ...techStack.backend, ...techStack.deployment];
    const accentVars = getAccentVars(color);

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
        <div className="pd-page mx-auto max-w-250 px-5 pt-6 pb-10 sm:px-8 sm:pt-8 sm:pb-14 lg:px-12 lg:pt-10 lg:pb-16 xl:px-0" style={accentVars}>
            <Link to="/" className="pd-back">
                <i className="ti ti-arrow-left" aria-hidden="true"></i>
                Back to projects
            </Link>

            <div className="pd-hero rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
                <div className="pd-hero-top">
                    <div>
                        <h1 className="pd-title">{title}</h1>
                        {(overview || description) && (
                            <p className="pd-summary">{overview || description}</p>
                        )}
                    </div>
                    {subtitle && (
                        <span className="pd-badge">
                            {subtitle}
                        </span>
                    )}
                </div>

                {tags.length > 0 && (
                    <div className="pd-pills">
                        {tags.map((tag) => (
                            <span key={tag} className="pd-pill">{tag}</span>
                        ))}
                    </div>
                )}
            </div>

            {(role.title || architecture.length > 0) && (
                <Reveal className="pd-stat-grid">
                    {role.title && (
                        <div className="pd-stat">
                            <p className="pd-stat-label">My role</p>
                            <p className="pd-stat-value">{role.title}</p>
                        </div>
                    )}
                    {architecture.length > 0 && (
                        <div className="pd-stat">
                            <p className="pd-stat-label">Architecture</p>
                            {/* BUG (pre-existing, unchanged): architecture[1] assumes the
                                array has at least 2 items. If it has 0 or 1 items this
                                silently renders "undefined". Consider architecture[0] or
                                a dedicated summary field instead. */}
                            <p className="pd-stat-value">{architecture[1]}</p>
                        </div>
                    )}
                </Reveal>
            )}

            {purpose && (
                <Section title="Purpose">
                    <p className="pd-prose">{purpose}</p>
                </Section>
            )}

            {role.summary && (
                <Section title="My role">
                    <p className="pd-prose">{role.summary}</p>
                </Section>
            )}

            {allTechItems.length > 0 && (
                <Section title="Tech stack">
                    <div className="pd-stack-grid">
                        <StackColumn label="Frontend" items={techStack.frontend} />
                        <StackColumn label="Backend" items={techStack.backend} />
                        <StackColumn label="Deployment" items={techStack.deployment} />
                    </div>
                </Section>
            )}

            {keyFeatures.length > 0 && (
                <Section title="Key features">
                    <div className="pd-feature-grid">
                        {keyFeatures.map((f) => (
                            <div key={f} className="pd-feature">
                                <i
                                    className="ti ti-check pd-feature-icon"
                                    aria-hidden="true"
                                ></i>
                                <span>{f}</span>
                            </div>
                        ))}
                    </div>
                </Section>
            )}

            {technicalChallenges.length > 0 && (
                <Section title="Technical challenges">
                    <div className="pd-challenge-list">
                        {technicalChallenges.map((c) => (
                            <div key={c.title} className="pd-challenge">
                                <p className="pd-challenge-title">{c.title}</p>
                                <p className="pd-challenge-desc">{c.description}</p>
                            </div>
                        ))}
                    </div>
                </Section>
            )}

            {architecture.length > 0 && (
                <Section title="Architecture">
                    <ul className="pd-bullet-list">
                        {architecture.map((a) => (
                            <li key={a}>{a}</li>
                        ))}
                    </ul>
                </Section>
            )}

            {screenshots && screenshots.length > 0 && (
                <Section title="Screenshots">
                    <div className="pd-screenshot-grid">
                        {screenshots.map((s) => (
                            <ScreenshotImage key={s.label} src={s.src} label={s.label} />
                        ))}
                    </div>
                </Section>
            )}

            {whatILearned && (
                <Section title="What I learned">
                    <p className="pd-prose">{whatILearned}</p>
                </Section>
            )}

            {futureImprovements.length > 0 && (
                <Section title="Future improvements">
                    <ul className="pd-bullet-list pd-bullet-list-2col">
                        {futureImprovements.map((f) => (
                            <li key={f}>{f}</li>
                        ))}
                    </ul>
                </Section>
            )}
        </div>
        </div>
    );
};

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <Reveal className="pd-section">
        <h2 className="pd-section-title">{title}</h2>
        {children}
    </Reveal>
);

const StackColumn = ({ label, items }: { label: string; items: string[] }) => {
    if (items.length === 0) return null;
    return (
        <div>
            <p className="pd-stack-label">{label}</p>
            <ul className="pd-stack-items">
                {items.map((i) => (
                    <li key={i}>{i}</li>
                ))}
            </ul>
        </div>
    );
};

/** Single screenshot with its own loading skeleton, cached-image handling,
 *  and a fallback if the image URL fails to load.
 *  Sizing (capping tall portrait mobile-app screenshots to a fixed height
 *  with object-fit: contain) lives entirely in ProjectDetails.css on
 *  .pd-screenshot-img-wrap / .pd-screenshot img — no JS sizing logic needed
 *  here, so this component only tracks load/error state. */
const ScreenshotImage = ({ src, label }: { src: string; label: string }) => {
    const [loaded, setLoaded] = useState(false);
    const [errored, setErrored] = useState(false);
    const imgRef = useRef<HTMLImageElement>(null);

    useEffect(() => {
        // Edge case: if the image was already cached by the browser, it can
        // finish loading before React attaches the onLoad handler, leaving
        // the skeleton stuck on screen. `.complete` catches that case.
        if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
            setLoaded(true);
        }
    }, [src]);

    return (
        <figure className="pd-screenshot">
            <div className="pd-screenshot-img-wrap">
                {!loaded && !errored && (
                    <div className="pd-skel pd-screenshot-skel" aria-hidden="true" />
                )}
                {errored ? (
                    <div className="pd-screenshot-fallback">
                        <i className="ti ti-photo-off" aria-hidden="true"></i>
                    </div>
                ) : (
                    <img
                        ref={imgRef}
                        src={src}
                        alt={label}
                        loading="lazy"
                        onLoad={() => setLoaded(true)}
                        onError={() => setErrored(true)}
                        className={loaded ? "pd-img-loaded" : "pd-img-loading"}
                    />
                )}
            </div>
            <figcaption>{label}</figcaption>
        </figure>
    );
};

/** Layout-matching placeholder shown while the project "loads". */
const ProjectDetailsSkeleton = () => (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
        <div
            className="pd-page mx-auto max-w-250 px-5 pt-6 pb-10 sm:px-8 sm:pt-8 sm:pb-14 lg:px-12 lg:pt-10 lg:pb-16 xl:px-0"
            role="status"
            aria-busy="true"
            aria-label="Loading project details"
        >
            <span className="pd-back" style={{ visibility: "hidden" }}>
                <i className="ti ti-arrow-left" aria-hidden="true"></i>
                Back to projects
            </span>

            <div className="pd-hero rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
                <div className="pd-hero-top">
                    <div style={{ flex: 1 }}>
                        <div className="pd-skel pd-skel-title" />
                        <div className="pd-skel pd-skel-summary" />
                        <div className="pd-skel pd-skel-summary-short" />
                    </div>
                    <div className="pd-skel pd-skel-badge" />
                </div>
                <div className="pd-pills">
                    <div className="pd-skel pd-skel-pill" />
                    <div className="pd-skel pd-skel-pill" />
                    <div className="pd-skel pd-skel-pill" />
                </div>
            </div>

            <div className="pd-stat-grid">
                <div className="pd-stat">
                    <p className="pd-stat-label">My role</p>
                    <div className="pd-skel pd-skel-stat-value" />
                </div>
                <div className="pd-stat">
                    <p className="pd-stat-label">Architecture</p>
                    <div className="pd-skel pd-skel-stat-value" />
                </div>
            </div>

            <div className="pd-section">
                <div className="pd-skel pd-skel-section-title" />
                <div className="pd-skel pd-skel-line" />
                <div className="pd-skel pd-skel-line" />
                <div className="pd-skel pd-skel-line" />
            </div>

            <div className="pd-section">
                <div className="pd-skel pd-skel-section-title" />
                <div className="pd-feature-grid">
                    <div className="pd-skel pd-skel-feature" />
                    <div className="pd-skel pd-skel-feature" />
                    <div className="pd-skel pd-skel-feature" />
                    <div className="pd-skel pd-skel-feature" />
                </div>
            </div>

            <div className="pd-section">
                <div className="pd-skel pd-skel-section-title" />
                <div className="pd-screenshot-grid">
                    <div className="pd-skel pd-skel-screenshot" />
                    <div className="pd-skel pd-skel-screenshot" />
                </div>
            </div>
        </div>
    </div>
);