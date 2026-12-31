// sections/Hero.tsx
"use client";

import profilePicture from "../assets/Profile_Picture.png";
import { FileIcon, GithubIcon, LinkedinIcon, MailIcon, MapPinIcon } from "../components/icons/HeroIcon";
import "../css/Hero.css";

// Same Gmail compose link used in ConnectModal, so "Email Me" behaves
// consistently everywhere instead of triggering the OS mailto app-picker.
const EMAIL_LINK =
  "https://mail.google.com/mail/?view=cm&fs=1&to=kirbypanasan178%40gmail.com&su=Let%27s+Connect&body=Hi%2C+I%27d+like+to+get+in+touch+about...";

export const Hero = () => {
  return (
    <div className="hero-card reveal-on-mount flex flex-col items-center gap-8 rounded-3xl border border-gray-200 bg-white p-8 dark:border-gray-800 dark:bg-gray-900 sm:flex-row sm:items-center sm:p-12 lg:p-14">
      <div className="hero-avatar-wrap relative shrink-0">
        <span className="hero-dot-pattern" aria-hidden="true" />
        <span className="hero-glow" aria-hidden="true" />
        <div className="relative h-36 w-36 overflow-hidden rounded-full border-4 border-white shadow-md dark:border-gray-800 sm:h-44 sm:w-44">
          <img
            src={profilePicture}
            alt="Kirby John Panasan"
            className="h-full w-full object-cover object-top"
          />
        </div>
        <span className="absolute bottom-2 right-2 h-5 w-5 rounded-full border-4 border-white bg-emerald-500 dark:border-gray-900" />
      </div>

      <div className="flex flex-col items-center gap-3 text-center sm:items-start sm:text-left">
        <h1 className="hero-row hero-row-d1 text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-50 sm:text-4xl lg:text-5xl">
          Kirby John Panasan
        </h1>
        <p className="hero-row hero-row-d2 text-lg font-semibold text-emerald-600 dark:text-emerald-400 sm:text-xl">
          Full-stack Developer
        </p>
        <p className="hero-row hero-row-d3 max-w-lg text-base leading-relaxed text-gray-500 dark:text-gray-400">
          I build fast, secure, and scalable web applications using the
          MERN stack. Passionate about clean code, performance, and
          creating real-world solutions that make an impact.
        </p>

        <div className="hero-row hero-row-d4 flex flex-wrap items-center justify-center gap-4 text-sm text-gray-500 dark:text-gray-400">
          <span className="flex items-center gap-1.5">
            <MapPinIcon className="h-4 w-4" />
            Davao City, Philippines
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Open to work
          </span>
        </div>

        <div className="hero-row hero-row-d5 mt-2 flex flex-wrap items-center justify-center gap-3">
          <a
            href={EMAIL_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-cta inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-medium text-white"
          >
            <MailIcon className="h-4 w-4" />
            Email Me
          </a>
          <a
            href="https://github.com/kirbypanasan178-cmyk"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub (kirbypanasan178-cmyk)"
            className="hero-icon-btn flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 text-gray-600 dark:border-gray-700 dark:text-gray-400"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <a
            href="https://github.com/KiyoshiGamer"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub (KiyoshiGamer)"
            className="hero-icon-btn flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 text-gray-600 dark:border-gray-700 dark:text-gray-400"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/kirby-panasan-45b2a437b/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hero-icon-btn flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 text-gray-600 dark:border-gray-700 dark:text-gray-400"
          >
            <LinkedinIcon className="h-4 w-4" />
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Resume"
            className="hero-icon-btn flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 text-gray-600 dark:border-gray-700 dark:text-gray-400"
          >
            <FileIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
};