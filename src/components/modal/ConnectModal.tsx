"use client";

import { useEffect, useCallback, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import {
  MailIcon,
  GithubIcon,
  LinkedinIcon,
  FacebookIcon,
  InstagramIcon,
} from "../icons/HeroIcon";

// -----------------------------------------------------------------------------
// EDIT THESE with your real info
// -----------------------------------------------------------------------------
const CONTACT_LINKS = {
  email: "kirbypanasan178@gmail.com",
  emailSubject: "Let's Connect",
  emailBody: "Hi, I'd like to get in touch about...",
  linkedin: "https://www.linkedin.com/in/kirby-john-panasan-a67172339/",
  github: "https://github.com/kirbypanasan178-cmyk",
  facebook: "https://web.facebook.com/kirbyjohn.panasan.3",
  instagram: "https://instagram.com/your-actual-username", // <-- fill in your real Instagram handle
};

interface ConnectOption {
  name: string;
  href: string;
  icon: React.ElementType;
  hoverColor: string;
}

function buildEmailLink() {
  // Opens Gmail's web compose directly in a new tab instead of triggering
  // the OS "choose an app" dialog that mailto: causes when no default
  // mail client is set.
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: CONTACT_LINKS.email,
    su: CONTACT_LINKS.emailSubject,
    body: CONTACT_LINKS.emailBody,
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

const OPTIONS: ConnectOption[] = [
  {
    name: "Email",
    href: buildEmailLink(),
    icon: MailIcon,
    hoverColor: "hover:bg-emerald-500 hover:text-white",
  },
  {
    name: "LinkedIn",
    href: CONTACT_LINKS.linkedin,
    icon: LinkedinIcon,
    hoverColor: "hover:bg-[#0A66C2] hover:text-white",
  },
  {
    name: "GitHub",
    href: CONTACT_LINKS.github,
    icon: GithubIcon,
    hoverColor: "hover:bg-neutral-900 hover:text-white dark:hover:bg-white dark:hover:text-neutral-900",
  },
  {
    name: "Facebook",
    href: CONTACT_LINKS.facebook,
    icon: FacebookIcon,
    hoverColor: "hover:bg-[#1877F2] hover:text-white",
  },
  {
    name: "Instagram",
    href: CONTACT_LINKS.instagram,
    icon: InstagramIcon,
    hoverColor:
      "hover:bg-gradient-to-tr hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7] hover:text-white",
  },
];

interface ConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ConnectModal({ isOpen, onClose }: ConnectModalProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const closeModal = useCallback(() => onClose(), [onClose]);

  // Close on Escape key + lock body scroll while open
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", handleKeyDown);

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, closeModal]);

  if (!isOpen || !mounted) return null;

  const handleOptionClick = (href: string) => {
    // All links (including email, now a Gmail compose URL) open in a new tab.
    window.open(href, "_blank", "noopener,noreferrer");
    closeModal();
  };

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="connect-modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]"
        onClick={closeModal}
      />

      {/* Panel */}
      <div className="relative z-10 w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl animate-[scaleIn_0.2s_ease-out] dark:bg-neutral-900 dark:border dark:border-neutral-800">
        {/* Close button */}
        <button
          onClick={closeModal}
          aria-label="Close"
          className="absolute right-4 top-4 rounded-full p-1.5 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-700 dark:hover:bg-neutral-800 dark:hover:text-neutral-200"
        >
          <X size={18} />
        </button>

        <h2
          id="connect-modal-title"
          className="mb-1 text-xl font-semibold text-neutral-900 dark:text-white"
        >
          Let&apos;s Connect
        </h2>
        <p className="mb-6 text-sm text-neutral-500 dark:text-neutral-400">
          Reach out through any of these platforms.
        </p>

        <div className="grid grid-cols-1 gap-3">
          {OPTIONS.map(({ name, href, icon: Icon, hoverColor }) => (
            <button
              key={name}
              onClick={() => handleOptionClick(href)}
              className={`flex items-center gap-3 rounded-xl border border-neutral-200 px-4 py-3 text-left text-sm font-medium text-neutral-700 transition-colors dark:border-neutral-700 dark:text-neutral-200 ${hoverColor}`}
            >
              <Icon className="h-4.5 w-4.5" />
              {name}
            </button>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.95) translateY(4px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
      `}</style>
    </div>,
    document.body
  );
}