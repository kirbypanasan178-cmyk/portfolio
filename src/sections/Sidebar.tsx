import { useState } from "react";
import { Menu, X, Send, MapPin } from "lucide-react";
import profilePicture from "../assets/Profile_Picture.png";
import { FileIcon, GithubIcon, LinkedinIcon, MailIcon } from "../components/icons/HeroIcon";
import { NAV_ITEMS } from "../data/navItems";

const EMAIL_LINK =
  "https://mail.google.com/mail/?view=cm&fs=1&to=kirbypanasan178%40gmail.com&su=Let%27s+Connect&body=Hi+Kirby%2C+I%27d+like+to+get+in+touch+about...";

interface SidebarProps {
  activeSection: string;
  onOpenConnect: () => void;
}

export const Sidebar = ({ activeSection, onOpenConnect }: SidebarProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* Mobile sticky top bar (< lg) */}
      <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#09090B]/90 backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#top" className="flex items-center gap-2.5">
            <div className="relative h-8 w-8 overflow-hidden rounded-full ring-1 ring-emerald-500/60">
              <img
                src={profilePicture}
                alt="Kirby John Panasan"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div>
              <p className="text-sm font-bold leading-none text-zinc-100">Kirby Panasan</p>
              <p className="mt-0.5 font-mono text-[10px] tracking-wider text-emerald-400">
                FULL-STACK · QA
              </p>
            </div>
          </a>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenConnect}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-emerald-400"
            >
              <Send className="h-3.5 w-3.5" />
              Connect
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-[#111113] text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile slide-down nav */}
        {mobileMenuOpen && (
          <nav className="border-t border-zinc-800/80 bg-[#111113] px-4 py-3 sm:px-6">
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 font-mono text-xs tracking-wider transition-colors ${
                        isActive
                          ? "bg-emerald-500/10 text-emerald-400"
                          : "text-zinc-400 hover:bg-zinc-800/60 hover:text-zinc-100"
                      }`}
                    >
                      <span className="text-zinc-600">{item.index}</span>
                      <span>{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </header>

      {/* Desktop sticky left sidebar (lg+) + Mobile intro card (< lg) */}
      <aside className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[340px] lg:shrink-0 lg:flex-col lg:justify-between lg:py-14 xl:w-[360px]">
        <div className="reveal-on-mount rounded-2xl border border-zinc-800/80 bg-[#111113]/80 p-6 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0">
          {/* Avatar + Status */}
          <div className="flex items-center gap-4 lg:flex-col lg:items-start lg:gap-5">
            <div className="relative shrink-0">
              <div className="h-16 w-16 overflow-hidden rounded-full ring-2 ring-emerald-500/50 ring-offset-2 ring-offset-[#09090B] lg:h-20 lg:w-20">
                <img
                  src={profilePicture}
                  alt="Kirby John Panasan"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <span
                title="Open to work"
                className="absolute bottom-0.5 right-0.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#09090B] bg-emerald-500"
              >
                <span className="h-1.5 w-1.5 animate-ping rounded-full bg-emerald-200" />
              </span>
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
                Kirby John Panasan
              </h1>
              <p className="mt-1 font-mono text-xs font-medium tracking-widest text-emerald-400">
                FULL-STACK DEV · QA ANALYST
              </p>
            </div>
          </div>

          <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-400">
            Building production MERN applications &amp; verifying every edge case with Jest, Postman, and structured QA.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-zinc-500">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-zinc-500" />
              Davao City, PH
            </span>
            <span className="inline-flex items-center gap-1.5 text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Open to work
            </span>
          </div>

          {/* Desktop vertical scroll-spy navigation */}
          <nav aria-label="Section navigation" className="mt-10 hidden lg:block">
            <ul className="space-y-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      className={`group flex items-center gap-3 py-1.5 font-mono text-xs tracking-widest transition-colors ${
                        isActive ? "text-emerald-400" : "text-zinc-500 hover:text-zinc-200"
                      }`}
                    >
                      <span
                        className={`h-px transition-all duration-200 ${
                          isActive
                            ? "w-8 bg-emerald-400"
                            : "w-4 bg-zinc-700 group-hover:w-6 group-hover:bg-zinc-400"
                        }`}
                      />
                      <span className={isActive ? "text-emerald-400/80" : "text-zinc-600"}>
                        {item.index}
                      </span>
                      <span>{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Mobile quick action icons */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5 lg:hidden">
            <button
              type="button"
              onClick={onOpenConnect}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-emerald-400"
            >
              <Send className="h-3.5 w-3.5" />
              Let&apos;s Connect
            </button>
            <SocialIconLink href="https://github.com/kirbypanasan178-cmyk" label="GitHub (kirbypanasan178-cmyk)">
              <GithubIcon className="h-4 w-4" />
            </SocialIconLink>
            <SocialIconLink href="https://github.com/KiyoshiGamer" label="GitHub (KiyoshiGamer)">
              <GithubIcon className="h-4 w-4" />
            </SocialIconLink>
            <SocialIconLink
              href="https://www.linkedin.com/in/kirby-panasan-45b2a437b/"
              label="LinkedIn"
            >
              <LinkedinIcon className="h-4 w-4" />
            </SocialIconLink>
            <SocialIconLink href={EMAIL_LINK} label="Email">
              <MailIcon className="h-4 w-4" />
            </SocialIconLink>
            <SocialIconLink href="/resume.pdf" label="Resume">
              <FileIcon className="h-4 w-4" />
            </SocialIconLink>
          </div>
        </div>

        {/* Desktop sidebar footer actions */}
        <div className="hidden lg:block">
          <button
            type="button"
            onClick={onOpenConnect}
            className="mb-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition-all hover:bg-emerald-400 hover:shadow-[0_0_24px_rgba(16,185,129,0.28)]"
          >
            <Send className="h-4 w-4" />
            Let&apos;s Connect
          </button>

          <div className="flex items-center gap-2.5">
            <SocialIconLink href="https://github.com/kirbypanasan178-cmyk" label="GitHub (kirbypanasan178-cmyk)">
              <GithubIcon className="h-4 w-4" />
            </SocialIconLink>
            <SocialIconLink href="https://github.com/KiyoshiGamer" label="GitHub (KiyoshiGamer)">
              <GithubIcon className="h-4 w-4" />
            </SocialIconLink>
            <SocialIconLink
              href="https://www.linkedin.com/in/kirby-panasan-45b2a437b/"
              label="LinkedIn"
            >
              <LinkedinIcon className="h-4 w-4" />
            </SocialIconLink>
            <SocialIconLink href={EMAIL_LINK} label="Email">
              <MailIcon className="h-4 w-4" />
            </SocialIconLink>
            <SocialIconLink href="/resume.pdf" label="Resume">
              <FileIcon className="h-4 w-4" />
            </SocialIconLink>
          </div>
        </div>
      </aside>
    </>
  );
};

const SocialIconLink = ({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    title={label}
    className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-[#111113] text-zinc-400 transition-colors hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-400"
  >
    {children}
  </a>
);
