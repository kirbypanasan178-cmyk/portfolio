import { Briefcase } from "lucide-react";
import { Reveal } from "../components/shared/Reveal";

type Entry = {
  period: string;
  title: string;
  subtitle: string;
  description: string;
  current?: boolean;
};

const experience: Entry[] = [
  {
    period: "June 2026 — Present",
    title: "Full-Stack Web Developer & QA",
    subtitle: "Commission-Based Contract",
    description:
      "Designing, building, and testing production-ready client web applications with automated Jest suites and Postman API verification.",
    current: true,
  },
  {
    period: "September 2026 — December 2026",
    title: "QA Tester",
    subtitle: "Internship",
    description:
      "Executed manual and regression test cases, reported and tracked defects, and verified bug fixes and edge cases across web features.",
    current: false,
  },
];

export const Experience = () => {
  return (
    <Reveal className="h-full rounded-2xl border border-zinc-800/90 bg-[#111113] p-5 sm:p-6">
      <div className="mb-4 flex items-center gap-2">
        <Briefcase className="h-4 w-4 text-emerald-400" />
        <h3 className="font-mono text-xs font-semibold tracking-widest text-zinc-200">
          EXPERIENCE
        </h3>
      </div>

      <div className="space-y-4">
        {experience.map((entry, idx) => (
          <div key={entry.title} className="flex gap-3.5">
            <div className="flex flex-col items-center">
              <span
                className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${
                  entry.current
                    ? "bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.8)]"
                    : "bg-zinc-700"
                }`}
              />
              {idx < experience.length - 1 && <span className="mt-1.5 w-px flex-1 bg-zinc-800" />}
            </div>

            <div>
              <span className="font-mono text-[11px] font-medium text-emerald-400">
                {entry.period}
              </span>
              <p className="mt-0.5 text-sm font-semibold text-zinc-100">{entry.title}</p>
              <p className="text-xs text-zinc-400">{entry.subtitle}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">{entry.description}</p>
            </div>
          </div>
        ))}
      </div>
    </Reveal>
  );
};
