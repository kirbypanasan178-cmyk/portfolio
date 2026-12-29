import { useEffect, useState } from "react";
import ConnectModal from "../components/modal/ConnectModal";
import { About } from "../sections/About";
import { ContactFooter } from "../sections/ContactFooter";
import { Education } from "../sections/Education";
import { Experience } from "../sections/Experience";
import { Projects } from "../sections/Projects";
import { QAShowcase } from "../sections/QAShowcase";
import { NAV_ITEMS } from "../data/navItems";
import { Sidebar } from "../sections/Sidebar";
import { TechStack } from "../sections/TechStack";

const STATUS_CHECKS = [
  "Full-Stack MERN & TS",
  "Jest Unit & API Testing",
  "Postman & Regression QA",
];

export const Home = () => {
  const [activeSection, setActiveSection] = useState<string>("about");
  const [isConnectOpen, setIsConnectOpen] = useState(false);

  useEffect(() => {
    const ids = NAV_ITEMS.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div id="top" className="editorial-bg min-h-screen text-zinc-100">
      <div className="mx-auto flex max-w-7xl flex-col lg:flex-row lg:gap-12 lg:px-8 xl:gap-16">
        <Sidebar
          activeSection={activeSection}
          onOpenConnect={() => setIsConnectOpen(true)}
        />

        <main className="min-w-0 flex-1 space-y-12 px-4 py-8 sm:px-6 lg:px-0 lg:py-14">
          {/* Top Test-Runner Status Bar */}
          <div className="reveal-on-mount flex flex-wrap items-center gap-2.5 rounded-2xl border border-zinc-800/90 bg-[#111113]/90 p-3.5 font-mono text-xs">
            {STATUS_CHECKS.map((check) => (
              <div
                key={check}
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-[#18181B] px-3 py-1.5"
              >
                <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-emerald-400">
                  PASS
                </span>
                <span className="text-zinc-300">{check}</span>
              </div>
            ))}
          </div>

          {/* 01 / About + Experience & Education */}
          <section id="about" className="scroll-mt-20 space-y-4">
            <About />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Experience />
              <Education />
            </div>
          </section>

          {/* 02 / QA & Testing Showcase */}
          <QAShowcase />

          {/* 03 / Selected Projects */}
          <Projects />

          {/* 04 / Dual Tech Stack */}
          <TechStack />

          {/* Contact Footer */}
          <ContactFooter onOpenConnect={() => setIsConnectOpen(true)} />
        </main>
      </div>

      <ConnectModal isOpen={isConnectOpen} onClose={() => setIsConnectOpen(false)} />
    </div>
  );
};
