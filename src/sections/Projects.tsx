// ProjectsHome.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "../css/Projects.css";
import { projectImages } from "../data/projectImages";

const FolderIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
  </svg>
);

const ArrowRightIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const ExternalLinkIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <path d="M15 3h6v6M10 14 21 3" />
  </svg>
);

const GithubIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.46-1.19-1.11-1.51-1.11-1.51-.91-.63.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.13-4.56-5.03 0-1.11.39-2.02 1.03-2.73-.1-.26-.45-1.31.1-2.72 0 0 .84-.27 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.71 1.03 1.62 1.03 2.73 0 3.91-2.34 4.77-4.57 5.02.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.6.69.49A10.26 10.26 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z" />
  </svg>
);

type FeaturedProject = {
  slug: string;
  title: string;
  subtitle?: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
  thumbnail?: string;
};

// NOTE: verify these slugs/thumbnail keys match your actual projectImages
// object and the slugs used wherever /project-details/:slug is generated.
const projects: FeaturedProject[] = [
  {
    slug: "pharmacy-e-commerce-system",
    title: "Pharmacy e-commerce system",
    subtitle: "(Commission-Based Contract)",
    description:
      "A full-stack pharmacy e-commerce and admin platform with inventory management, real payments (PayPal, PayMongo/GCash), and analytics dashboard.",
    tags: ["MERN", "TypeScript", "Redux Toolkit", "JWT", "REST API", "Redis", "PayMongo", "Jest"],
    liveUrl: "https://pharmacy-system-nine.vercel.app",
    repoUrl: "https://github.com/YOUR_USERNAME/pharmacare",
    thumbnail: projectImages.ecommerce?.thumbnail,
  },
  {
    slug: "coffee-shop-pos-inventory-system",
    title: "Coffee Shop POS & Inventory System",
    subtitle: "(Client Project)",
    description:
      "A point-of-sale and inventory management system for a coffee shop, covering order processing, stock tracking, and sales reporting.",
    tags: ["WinForms", "C#", "MySQL"],
    liveUrl: "",
    repoUrl: "https://github.com/YOUR_USERNAME/coffee-shop-pos",
    thumbnail: projectImages.coffeeShop?.thumbnail,
  },
  {
    slug: "smart-irrigation-monitoring-system",
    title: "Smart Irrigation & Monitoring System",
    subtitle: "(Thesis Project)",
    description:
      "An IoT-connected irrigation system with real-time monitoring and automated watering based on sensor data.",
    tags: ["IoT", "C#", ".NET MAUI", "Firebase"],
    liveUrl: "",
    repoUrl: "https://github.com/YOUR_USERNAME/smart-irrigation",
    thumbnail: projectImages.monitoring?.thumbnail,
  },
];

export const Projects = () => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = cardRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -80px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      id="projects"
      className={`projects-home-card rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 sm:p-6 ${
        isVisible ? "phc--visible" : ""
      }`}
    >
      <div className="phc-header mb-4 flex items-center gap-2">
        <FolderIcon className="phc-header-icon h-4 w-4 text-emerald-600 dark:text-emerald-400" />
        <p className="font-bold text-gray-900 dark:text-gray-50">Projects</p>
      </div>

      <div className="flex flex-col gap-5">
        {projects.map((project, index) => (
          <div
            key={project.slug}
            className="phc-row flex flex-col gap-5 border-b border-gray-100 pb-5 last:border-b-0 last:pb-0 dark:border-gray-800 sm:flex-row"
            style={{ transitionDelay: isVisible ? `${0.15 + index * 0.12}s` : "0s" }}
          >
            <Link
              to={`/project-details/${project.slug}`}
              className="phc-thumb h-44 w-full shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-gray-100 dark:border-gray-800 dark:bg-gray-800 sm:h-auto sm:w-70"
            >
              {project.thumbnail ? (
                <span className="phc-thumb-inner block h-full w-full">
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="phc-thumb-img h-full w-full object-contain!"
                  />
                </span>
              ) : (
                <div className="flex h-full w-full items-center justify-center text-xs text-gray-500">
                  Preview unavailable
                </div>
              )}
            </Link>

            <div className="flex flex-1 flex-col">
              <Link to={`/project-details/${project.slug}`} className="phc-title-link w-fit">
                <p className="text-base font-bold text-gray-900 dark:text-gray-50">
                  {project.title}
                  {project.subtitle && (
                    <span className="ml-1 font-normal text-gray-500 dark:text-gray-400">
                      {project.subtitle}
                    </span>
                  )}
                </p>
              </Link>

              <p className="mt-2 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                {project.description}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.tags.map((tag, tagIndex) => (
                  <span
                    key={tag}
                    className="phc-tag rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400"
                    style={{
                      transitionDelay: isVisible
                        ? `${0.3 + index * 0.12 + tagIndex * 0.035}s`
                        : "0s",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <Link
                  to={`/project-details/${project.slug}`}
                  className="phc-cta inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3.5 py-2 text-sm font-medium text-gray-900 dark:border-gray-700 dark:text-gray-100"
                >
                  <span className="phc-cta-label">View Details</span>
                  <ArrowRightIcon className="phc-cta-arrow h-3.5 w-3.5" />
                </Link>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="phc-link flex items-center gap-1.5 text-sm font-medium text-gray-500 dark:text-gray-400"
                  >
                    <span className="phc-link-label">Live Demo</span>
                    <ExternalLinkIcon className="phc-link-icon-external h-3.5 w-3.5" />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="phc-link flex items-center gap-1.5 text-sm font-medium text-gray-500 dark:text-gray-400"
                  >
                    <GithubIcon className="phc-link-icon-github h-4 w-4" />
                    <span className="phc-link-label">View Code</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};