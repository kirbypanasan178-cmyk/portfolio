import { useEffect, useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  X,
} from "lucide-react";
import { GithubIcon } from "../components/icons/HeroIcon";
import { Reveal } from "../components/shared/Reveal";
import { projectsData } from "../data/projectsData";

export const ProjectDetails = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? projectsData[slug] : undefined;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLightboxIndex(null);
  }, [slug]);

  const screenshots = project?.screenshots ?? [];

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % screenshots.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + screenshots.length) % screenshots.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [lightboxIndex, screenshots.length]);

  if (!project) return <Navigate to="/" replace />;

  return (
    <div className="editorial-bg min-h-screen text-zinc-100">
      {/* Sticky Top Case-Study Bar */}
      <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#09090B]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-xs text-zinc-400 transition-colors hover:text-emerald-400"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Projects</span>
          </Link>

          <div className="flex items-center gap-2.5">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-[#111113] px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">View Code</span>
              </a>
            )}
            {project.website && (
              <a
                href={project.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3.5 py-1.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-emerald-400"
              >
                <span>Live Demo</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        {/* Case Study Hero Card */}
        <section className="reveal-on-mount rounded-2xl border border-zinc-800/90 bg-[#111113] p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" />
              [ PASS · {project.qaBadge} ]
            </span>
            <span className="rounded-md border border-zinc-800 bg-[#18181B] px-2.5 py-1 font-mono text-[11px] text-zinc-400">
              {project.subtitle}
            </span>
          </div>

          <h1 className="mt-4 text-2xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
            {project.title}
          </h1>

          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            {project.overview}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-zinc-800 bg-[#18181B] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </section>

        {/* 3-Column Stat Strip */}
        <Reveal className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard label="MY ROLE" value={project.role.title} />
          <StatCard label="ARCHITECTURE" value={project.architectureSummary} />
          <StatCard label="VERIFICATION" value={project.verificationSummary} accent />
        </Reveal>

        {/* Purpose & Role Summary */}
        <Reveal className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-zinc-800/90 bg-[#111113] p-6">
            <h2 className="font-mono text-xs font-semibold tracking-widest text-emerald-400">
              PURPOSE
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">{project.purpose}</p>
          </div>

          <div className="rounded-2xl border border-zinc-800/90 bg-[#111113] p-6">
            <h2 className="font-mono text-xs font-semibold tracking-widest text-emerald-400">
              ROLE &amp; OWNERSHIP
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">{project.role.summary}</p>
          </div>
        </Reveal>

        {/* Technical Challenges & QA Edge Cases + Tech Stack Breakdown */}
        <Reveal className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          <div className="rounded-2xl border border-zinc-800/90 bg-[#111113] p-6 lg:col-span-3">
            <h2 className="font-mono text-xs font-semibold tracking-widest text-emerald-400">
              TECHNICAL CHALLENGES &amp; QA EDGE CASES
            </h2>
            <div className="mt-4 space-y-4">
              {project.technicalChallenges.map((challenge) => (
                <div
                  key={challenge.title}
                  className="flex gap-3 rounded-xl border border-zinc-800/80 bg-[#151518] p-4"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-100">{challenge.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                      {challenge.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-800/90 bg-[#111113] p-6 lg:col-span-2">
            <h2 className="font-mono text-xs font-semibold tracking-widest text-emerald-400">
              TECH STACK BREAKDOWN
            </h2>
            <div className="mt-4 space-y-5">
              <StackGroup label="Frontend" items={project.techStack.frontend} />
              <StackGroup label="Backend" items={project.techStack.backend} />
              <StackGroup label="QA & Deployment" items={project.techStack.qaAndDeployment} accent />
            </div>

            {project.architecture.length > 0 && (
              <div className="mt-6 border-t border-zinc-800/80 pt-5">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                  Architecture Highlights
                </p>
                <ul className="mt-2.5 space-y-1.5 text-xs text-zinc-400">
                  {project.architecture.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Reveal>

        {/* Key Features */}
        <Reveal className="rounded-2xl border border-zinc-800/90 bg-[#111113] p-6">
          <h2 className="font-mono text-xs font-semibold tracking-widest text-emerald-400">
            KEY FEATURES
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {project.keyFeatures.map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-2.5 rounded-xl border border-zinc-800/80 bg-[#151518] px-3.5 py-2.5 text-xs text-zinc-300"
              >
                <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Screenshots Gallery with Lightbox */}
        {screenshots.length > 0 && (
          <Reveal className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-mono text-xs font-semibold tracking-widest text-emerald-400">
                SCREENSHOTS
              </h2>
              <span className="font-mono text-[11px] text-zinc-500">
                Click any screen to inspect
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {screenshots.map((shot, index) => (
                <button
                  key={shot.label}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#111113] text-left transition-all hover:border-emerald-500/40"
                >
                  <div className="relative flex h-48 w-full items-center justify-center overflow-hidden bg-[#0B0B0E] p-3">
                    <img
                      src={shot.src}
                      alt={shot.label}
                      loading="lazy"
                      className="h-full w-full rounded object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-700/80 bg-zinc-900/80 text-zinc-300 opacity-0 transition-opacity group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-t border-zinc-800/80 px-4 py-2.5">
                    <span className="font-mono text-xs text-zinc-300">{shot.label}</span>
                    <span className="font-mono text-[10px] text-zinc-500">
                      0{index + 1}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </Reveal>
        )}

        {/* What I Learned & Future Improvements */}
        <Reveal className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-zinc-800/90 bg-[#111113] p-6">
            <h2 className="font-mono text-xs font-semibold tracking-widest text-emerald-400">
              WHAT I LEARNED
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">{project.whatILearned}</p>
          </div>

          <div className="rounded-2xl border border-zinc-800/90 bg-[#111113] p-6">
            <h2 className="font-mono text-xs font-semibold tracking-widest text-emerald-400">
              FUTURE IMPROVEMENTS
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-zinc-400">
              {project.futureImprovements.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </main>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && screenshots[lightboxIndex] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={screenshots[lightboxIndex].label}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-[#111113] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-3">
              <span className="font-mono text-xs text-zinc-200">
                {screenshots[lightboxIndex].label}{" "}
                <span className="text-zinc-500">
                  ({lightboxIndex + 1} / {screenshots.length})
                </span>
              </span>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center bg-[#09090B] p-4">
              <img
                src={screenshots[lightboxIndex].src}
                alt={screenshots[lightboxIndex].label}
                className="max-h-[75vh] w-auto rounded object-contain"
              />

              {screenshots.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous screenshot"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + screenshots.length) % screenshots.length
                      )
                    }
                    className="absolute left-3 flex h-10 w-10 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900/90 text-zinc-200 transition-colors hover:border-emerald-500/50 hover:text-emerald-400"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next screenshot"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % screenshots.length)}
                    className="absolute right-3 flex h-10 w-10 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900/90 text-zinc-200 transition-colors hover:border-emerald-500/50 hover:text-emerald-400"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const StatCard = ({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) => (
  <div className="rounded-2xl border border-zinc-800/90 bg-[#111113] p-5">
    <p className="font-mono text-[11px] font-semibold tracking-widest text-zinc-500">{label}</p>
    <p
      className={`mt-1.5 text-sm font-semibold ${accent ? "text-emerald-400" : "text-zinc-100"}`}
    >
      {value}
    </p>
  </div>
);

const StackGroup = ({
  label,
  items,
  accent,
}: {
  label: string;
  items: string[];
  accent?: boolean;
}) => {
  if (items.length === 0) return null;
  return (
    <div>
      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
        {label}
      </p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {items.map((item) => (
          <span
            key={item}
            className={`rounded-md border px-2.5 py-1 font-mono text-[11px] ${
              accent
                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                : "border-zinc-800 bg-[#18181B] text-zinc-300"
            }`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};
