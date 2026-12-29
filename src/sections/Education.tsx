import { GraduationCap } from "lucide-react";
import { Reveal } from "../components/shared/Reveal";

type Entry = {
  period: string;
  title: string;
  subtitle: string;
  description: string;
  current?: boolean;
};

const education: Entry[] = [
  {
    period: "2022 — Present",
    title: "BS in Computer Engineering",
    subtitle: "University of Mindanao — Matina Campus",
    description: "Dean's Lister, 2024–2025 (1st & 2nd Semester).",
    current: true,
  },
];

export const Education = () => {
  return (
    <Reveal className="h-full rounded-2xl border border-zinc-800/90 bg-[#111113] p-5 sm:p-6">
      <div className="mb-4 flex items-center gap-2">
        <GraduationCap className="h-4 w-4 text-emerald-400" />
        <h3 className="font-mono text-xs font-semibold tracking-widest text-zinc-200">
          EDUCATION
        </h3>
      </div>

      <div className="space-y-4">
        {education.map((entry, idx) => (
          <div key={entry.title} className="flex gap-3.5">
            <div className="flex flex-col items-center">
              <span
                className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${
                  entry.current
                    ? "bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.8)]"
                    : "bg-zinc-700"
                }`}
              />
              {idx < education.length - 1 && <span className="mt-1.5 w-px flex-1 bg-zinc-800" />}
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
