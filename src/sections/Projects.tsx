import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, ExternalLink, Star } from "lucide-react";
import { GithubIcon } from "../components/icons/HeroIcon";
import { Reveal } from "../components/shared/Reveal";
import { projectList, type ProjectCategory } from "../data/projectsData";

type ProjectFilter = "All" | "Featured" | ProjectCategory;

const FILTERS: ProjectFilter[] = [
  "All",
  "Featured",
  "Full-Stack Dev",
  "QA & Internship",
];

export const Projects = () => {
  const [selectedFilter, setSelectedFilter] = useState<ProjectFilter>("All");

  const filtered =
    selectedFilter === "All"
      ? projectList
      : selectedFilter === "Featured"
        ? projectList.filter((project) => project.featured)
        : projectList.filter((project) => project.category === selectedFilter);

  return (
    <section id="projects" className="scroll-mt-20 space-y-5">
      <Reveal className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-mono text-xs font-semibold tracking-widest text-emerald-400">
            03 / SELECTED PROJECTS
          </h2>
          <p className="mt-1 text-xs text-zinc-500">
            Full-stack systems &amp; QA internship projects — top 3 featured first.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-1.5">
          {FILTERS.map((filter) => {
            const active = selectedFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setSelectedFilter(filter)}
                className={`rounded-lg px-3 py-1.5 font-mono text-[11px] transition-colors ${
                  active
                    ? "border border-emerald-500/40 bg-emerald-500/15 font-semibold text-emerald-300"
                    : "border border-zinc-800 bg-[#111113] text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </Reveal>

      <div className="space-y-4">
        {filtered.map((project) => (
          <Reveal
            key={project.slug}
            className="group overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#111113] transition-all duration-200 hover:border-zinc-700 hover:bg-[#141417]"
          >
            <div className="flex flex-col gap-5 p-5 sm:flex-row sm:p-6">
              {/* Framed Thumbnail */}
              <Link
                to={`/project-details/${project.slug}`}
                className="relative flex aspect-video w-full shrink-0 flex-col overflow-hidden rounded-xl border border-zinc-800 bg-[#0B0B0E] sm:aspect-auto sm:w-60 md:w-64"
              >
                <div className="flex items-center gap-1.5 border-b border-zinc-800/80 bg-[#151518] px-3 py-1.5">
                  <span className="h-2 w-2 rounded-full bg-zinc-700" />
                  <span className="h-2 w-2 rounded-full bg-zinc-700" />
                  <span className="h-2 w-2 rounded-full bg-zinc-700" />
                  <span className="ml-1 truncate font-mono text-[10px] text-zinc-500">
                    {project.slug}
                  </span>
                </div>
                <div className="flex flex-1 items-center justify-center overflow-hidden p-2">
                  <img
                    src={project.thumbnail}
                    alt={project.shortTitle}
                    className="h-full max-h-40 w-full rounded object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
              </Link>

              {/* Details */}
              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      {project.featured && (
                        <span className="inline-flex items-center gap-1 rounded-md border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                          <Star className="h-2.5 w-2.5 fill-amber-300" />
                          Top Pick
                        </span>
                      )}
                      <span className="font-mono text-[11px] text-zinc-500">
                        {project.subtitle}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-400">
                      <CheckCircle2 className="h-3 w-3" />
                      {project.qaBadge}
                    </span>
                  </div>

                  <Link
                    to={`/project-details/${project.slug}`}
                    className="mt-1.5 inline-block text-lg font-bold text-zinc-100 transition-colors hover:text-emerald-400"
                  >
                    {project.shortTitle}
                  </Link>

                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {project.description}
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {project.shortTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-zinc-800 bg-[#18181B] px-2.5 py-0.5 font-mono text-[11px] text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-zinc-800/80 pt-4">
                  <Link
                    to={`/project-details/${project.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-[#18181B] px-3.5 py-1.5 text-xs font-semibold text-zinc-100 transition-colors hover:border-emerald-500/50 hover:bg-emerald-500/10 hover:text-emerald-300"
                  >
                    View Case Study
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>

                  {project.website && (
                    <a
                      href={project.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-emerald-400"
                    >
                      Live Demo
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-zinc-100"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};
