import { useEffect, useCallback, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, Check, Copy, Download, X } from "lucide-react";
import { FileIcon, GithubIcon, LinkedinIcon, MailIcon } from "../icons/HeroIcon";

const CONTACT_LINKS = {
  email: "kirbypanasan178@gmail.com",
  emailSubject: "Let's Connect",
  emailBody: "Hi Kirby, I'd like to get in touch about...",
  linkedin: "https://www.linkedin.com/in/kirby-panasan-45b2a437b/",
  github: "https://github.com/kirbypanasan178-cmyk",
  githubAlt: "https://github.com/KiyoshiGamer",
  resume: "/resume.pdf",
};

function buildEmailLink() {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: CONTACT_LINKS.email,
    su: CONTACT_LINKS.emailSubject,
    body: CONTACT_LINKS.emailBody,
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

interface ConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ConnectModal({ isOpen, onClose }: ConnectModalProps) {
  const [mounted, setMounted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => setMounted(true), []);

  const closeModal = useCallback(() => onClose(), [onClose]);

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

  const handleCopyEmail = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(CONTACT_LINKS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.open(buildEmailLink(), "_blank", "noopener,noreferrer");
    }
  };

  if (!isOpen || !mounted) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="connect-modal-title"
    >
      {/* Dimmed Backdrop */}
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-sm animate-[modal-fade-in_0.18s_ease-out]"
        onClick={closeModal}
      />

      {/* Obsidian Modal Panel */}
      <div className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-zinc-800 bg-[#111113] shadow-[0_24px_80px_rgba(0,0,0,0.75)] animate-[modal-scale-in_0.2s_ease-out]">
        {/* Subtle emerald top edge highlight */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-emerald-500/60 to-transparent" />

        <div className="p-6">
          <button
            type="button"
            onClick={closeModal}
            aria-label="Close modal"
            className="absolute right-4 top-4 rounded-lg p-1.5 text-zinc-500 transition-colors hover:bg-zinc-800 hover:text-zinc-200"
          >
            <X className="h-4 w-4" />
          </button>

          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            AVAILABLE FOR FULL-STACK &amp; QA ROLES
          </span>

          <h2
            id="connect-modal-title"
            className="mt-3 text-xl font-bold tracking-tight text-zinc-50"
          >
            Let&apos;s Connect
          </h2>
          <p className="mt-1 text-sm text-zinc-400">
            Reach out for Full-Stack Developer or QA Analyst opportunities.
          </p>

          <div className="mt-5 space-y-2.5">
            {/* Email Row with Copy Shortcut */}
            <div className="group flex items-center justify-between gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/[0.06] px-3.5 py-3 transition-colors hover:border-emerald-500/50 hover:bg-emerald-500/10">
              <a
                href={buildEmailLink()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeModal}
                className="flex min-w-0 flex-1 items-center gap-3"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                  <MailIcon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-zinc-100">Email</p>
                  <p className="truncate font-mono text-[11px] text-zinc-400">
                    {CONTACT_LINKS.email}
                  </p>
                </div>
              </a>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 bg-[#18181B] px-2.5 py-1.5 font-mono text-[11px] text-zinc-300 transition-colors hover:border-emerald-500/50 hover:text-emerald-300"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* LinkedIn */}
            <ModalLinkRow
              href={CONTACT_LINKS.linkedin}
              title="LinkedIn"
              subtitle="linkedin.com/in/kirby-panasan-45b2a437b"
              icon={<LinkedinIcon className="h-4 w-4" />}
              onNavigate={closeModal}
            />

            {/* GitHub */}
            <ModalLinkRow
              href={CONTACT_LINKS.github}
              title="GitHub"
              subtitle="github.com/kirbypanasan178-cmyk"
              icon={<GithubIcon className="h-4 w-4" />}
              onNavigate={closeModal}
            />

            {/* GitHub (KiyoshiGamer) */}
            <ModalLinkRow
              href={CONTACT_LINKS.githubAlt}
              title="GitHub (KiyoshiGamer)"
              subtitle="github.com/KiyoshiGamer"
              icon={<GithubIcon className="h-4 w-4" />}
              onNavigate={closeModal}
            />

            {/* Resume */}
            <a
              href={CONTACT_LINKS.resume}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeModal}
              className="group flex items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-[#18181B] px-3.5 py-3 transition-colors hover:border-zinc-700 hover:bg-zinc-800/70"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-700/80 bg-[#111113] text-zinc-300 group-hover:text-emerald-400">
                  <FileIcon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-zinc-100">Download Resume</p>
                  <p className="truncate font-mono text-[11px] text-zinc-500">
                    Resume.pdf · Full-Stack &amp; QA
                  </p>
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-1 font-mono text-[10px] font-semibold text-emerald-400">
                <Download className="h-3 w-3" />
                PDF
              </span>
            </a>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-zinc-800/80 pt-3.5 font-mono text-[11px] text-zinc-500">
            <span>ESC to close</span>
            <span>Response time &lt; 24h</span>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

const ModalLinkRow = ({
  href,
  title,
  subtitle,
  icon,
  onNavigate,
}: {
  href: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  onNavigate: () => void;
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    onClick={onNavigate}
    className="group flex items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-[#18181B] px-3.5 py-3 transition-colors hover:border-zinc-700 hover:bg-zinc-800/70"
  >
    <div className="flex min-w-0 items-center gap-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-700/80 bg-[#111113] text-zinc-300 group-hover:text-emerald-400">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-zinc-100">{title}</p>
        <p className="truncate font-mono text-[11px] text-zinc-500">{subtitle}</p>
      </div>
    </div>
    <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-400" />
  </a>
);
