// AboutMe.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import "../css/About.css";

const UserIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" />
  </svg>
);

export const About = () => {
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
      { threshold: 0.2, rootMargin: "0px 0px -60px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      id="about"
      ref={cardRef}
      className={`about-card h-full rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 sm:p-6 ${
        isVisible ? "about-card--visible" : ""
      }`}
    >
      <p className="mb-3 flex items-center gap-2 font-bold text-gray-900 dark:text-gray-50">
        <UserIcon className="about-icon h-4 w-4 text-emerald-600 dark:text-emerald-400" />
        About Me
      </p>

      <div className="space-y-3 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
        <p className="about-para">
          I'm a full-stack developer working mainly in the MERN stack. Most
          of my recent work has gone into{" "}
          <span className="font-medium text-gray-900 dark:text-gray-100">
            Pharmacare
          </span>{" "}
          — a pharmacy e-commerce and admin platform with real inventory,
          real payments, and real edge cases to handle.
        </p>
        <p className="about-para">
          On the backend that's Express and MongoDB/Mongoose, Redis for
          caching frequently-hit data, and PayPal and PayMongo/GCash wired
          up side by side with proper webhook handling. On the frontend,
          React with Redux Toolkit and RTK Query. I write Jest tests as I
          go, not after.
        </p>
        <p className="about-para">
          As a Computer Engineering student, I'm always looking for
          opportunities to grow as a software developer and
          to meaningful projects. I'm eager to collaborate with teams,
          learn from experienced professionals, and create applications
          that deliver real value to users and businesses.
        </p>
      </div>
    </div>
  );
};