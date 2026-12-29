import {
  SiMongodb,
  SiExpress,
  SiReact,
  SiNodedotjs,
  SiTypescript,
  SiRedux,
  SiRedis,
  SiJest,
  SiSharp,
  SiDotnet,
  SiPostman,
  SiMysql,
  SiFirebase,
} from "react-icons/si";
import { Bug, CheckCircle2, ClipboardCheck, ShieldCheck } from "lucide-react";
import { Reveal } from "../components/shared/Reveal";

type StackItem = {
  name: string;
  Icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  color?: string;
};

const FULLSTACK_ITEMS: StackItem[] = [
  { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
  { name: "Express.js", Icon: SiExpress, color: "#E4E4E7" },
  { name: "React", Icon: SiReact, color: "#61DAFB" },
  { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
  { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  { name: "Redux Toolkit", Icon: SiRedux, color: "#9A6CE8" },
  { name: "Redis", Icon: SiRedis, color: "#EF4444" },
  { name: "MySQL", Icon: SiMysql, color: "#38BDF8" },
  { name: "Firebase", Icon: SiFirebase, color: "#F59E0B" },
  { name: "C#", Icon: SiSharp, color: "#4ADE80" },
  { name: ".NET MAUI", Icon: SiDotnet, color: "#A78BFA" },
];

const QA_ITEMS: StackItem[] = [
  { name: "Jest", Icon: SiJest, color: "#F43F5E" },
  { name: "Postman", Icon: SiPostman, color: "#FB923C" },
  { name: "API Testing", Icon: CheckCircle2, color: "#10B981" },
  { name: "Regression QA", Icon: ShieldCheck, color: "#34D399" },
  { name: "Test Planning", Icon: ClipboardCheck, color: "#38BDF8" },
  { name: "Bug Reporting", Icon: Bug, color: "#FBBF24" },
];

export const TechStack = () => {
  return (
    <section id="stack" className="scroll-mt-20 space-y-4">
      <Reveal className="flex items-center justify-between">
        <h2 className="font-mono text-xs font-semibold tracking-widest text-emerald-400">
          04 / TECH STACK
        </h2>
        <span className="font-mono text-[11px] text-zinc-500">DEV &amp; QA TOOLKIT</span>
      </Reveal>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Full-Stack Development */}
        <Reveal className="rounded-2xl border border-zinc-800/90 bg-[#111113] p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-zinc-100">Full-Stack Development</h3>
            <span className="font-mono text-[11px] text-zinc-500">
              {FULLSTACK_ITEMS.length} tools
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {FULLSTACK_ITEMS.map(({ name, Icon, color }) => (
              <div
                key={name}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-[#18181B] px-3 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-700"
              >
                <Icon className="h-3.5 w-3.5 shrink-0" style={color ? { color } : undefined} />
                <span>{name}</span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* QA & Testing */}
        <Reveal className="rounded-2xl border border-zinc-800/90 bg-[#111113] p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-zinc-100">QA &amp; Testing Toolkit</h3>
            <span className="font-mono text-[11px] text-emerald-400">PASS</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {QA_ITEMS.map(({ name, Icon, color }) => (
              <div
                key={name}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-[#18181B] px-3 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-emerald-500/40"
              >
                <Icon className="h-3.5 w-3.5 shrink-0" style={color ? { color } : undefined} />
                <span>{name}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
