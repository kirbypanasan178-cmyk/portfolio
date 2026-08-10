// Experience.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import "../css/Timeline.css";

const CalendarIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path d="M16 2v4M8 2v4M3 10h18" />
  </svg>
);

type Entry = {
  period: string;
  title: string;
  subtitle?: string;
  description?: string;
  current?: boolean;
};

const experience: Entry[] = [
  {
    period: "June 2026 - present",
    title: "Full-stack Web Developer",
    subtitle: "Commission-based contract",
    description: "Started doing projects for clients and building production-ready web applications.",
    current: true,
  },
];

export const Experience = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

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
      { threshold: 0.2, rootMargin: "0px 0px -60px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      id="experience"
      ref={cardRef}
      className={`tl-card rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 sm:p-6 ${
        isVisible ? "tl-card--visible" : ""
      }`}
    >
      <p className="mb-4 flex items-center gap-2 font-bold text-gray-900 dark:text-gray-50">
        <CalendarIcon className="tl-icon h-4 w-4 text-emerald-600 dark:text-emerald-400" />
        Experience
      </p>

      {isLoading ? (
        <div className="space-y-2">
          <div className="tl-shimmer h-3 w-28 rounded" />
          <div className="tl-shimmer h-4 w-44 rounded" />
          <div className="tl-shimmer h-3 w-36 rounded" />
        </div>
      ) : (
        experience.map((entry, i) => (
          <div key={entry.title} className="tl-entry flex gap-3">
            <div className="flex flex-col items-center">
              <span className={`tl-dot mt-1.5 h-2 w-2 shrink-0 rounded-full ${entry.current ? "tl-dot-current bg-emerald-500" : "bg-gray-300 dark:bg-gray-700"}`} />
              {i < experience.length - 1 && (
                <span className="tl-line mt-1 w-px flex-1 bg-gray-200 dark:bg-gray-800" />
              )}
            </div>
            <div className={i < experience.length - 1 ? "pb-4" : ""}>
              <span className="tl-line-item text-xs font-medium text-emerald-600 dark:text-emerald-400">
                {entry.period}
              </span>
              <p className="tl-line-item mt-0.5 text-sm font-bold text-gray-900 dark:text-gray-50">
                {entry.title}
              </p>
              {entry.subtitle && (
                <p className="tl-line-item text-sm text-gray-500 dark:text-gray-400">{entry.subtitle}</p>
              )}
              {entry.description && (
                <p className="tl-line-item mt-1 text-sm text-gray-500 dark:text-gray-400">{entry.description}</p>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
};