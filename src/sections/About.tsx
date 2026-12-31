import { Reveal } from "../components/shared/Reveal";

export const About = () => {
  return (
    <Reveal className="rounded-2xl border border-zinc-800/90 bg-[#111113] p-6 sm:p-7">
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="font-mono text-xs font-semibold tracking-widest text-emerald-400">
          01 / ABOUT ME
        </h2>
        <span className="font-mono text-[11px] text-zinc-500">FULL-STACK · QA ANALYST · CpE</span>
      </div>

      <div className="space-y-3.5 text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
        <p>
          I&apos;m a <span className="font-medium text-zinc-100">Full-Stack Developer</span> and{" "}
          <span className="font-medium text-zinc-100">QA Analyst</span> focused on building
          reliable web applications and verifying every critical edge case before release. On the
          development side, I engineered{" "}
          <span className="font-medium text-zinc-100">PharmaLink (Pharmacare)</span> — a B2B
          pharmacy e-commerce platform using the MERN stack, TypeScript, Redis caching &amp; order
          idempotency, and PayPal/PayMongo webhooks, backed by Jest unit/API suites and Postman
          contract checks.
        </p>
        <p>
          On the quality side, I built{" "}
          <span className="font-medium text-zinc-100">QA-Office</span> during my internship — a
          PERN &amp; Next.js workspace orchestrating a 7-step Playwright E2E pipeline from test case
          generation to failure diagnostics — and served as QA Analyst for{" "}
          <span className="font-medium text-zinc-100">Infosoft Internship DTR</span>, validating
          Face ID clock-in flows, role-based access, and live regression stability.
        </p>
        <p>
          As a Computer Engineering student at the University of Mindanao, I&apos;ve also shipped
          IoT-connected mobile apps and desktop POS systems — combining hands-on full-stack
          engineering with structured QA analysis across web, API, database, and hardware layers.
        </p>
      </div>
    </Reveal>
  );
};
