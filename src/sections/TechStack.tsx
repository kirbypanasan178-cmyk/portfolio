// sections/TechStack.tsx
import "../css/TechStack.css";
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
} from "react-icons/si";

const CodeTagIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);

type Tech = {
  name: string;
  Icon: React.ComponentType<{ style?: React.CSSProperties; className?: string }>;
  color: string;
};

const techStack: Tech[] = [
  { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
  { name: "Express.js", Icon: SiExpress, color: "#000000" },
  { name: "React", Icon: SiReact, color: "#61DAFB" },
  { name: "Node.js", Icon: SiNodedotjs, color: "#339933" },
  { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  { name: "Redux Toolkit", Icon: SiRedux, color: "#764ABC" },
  { name: "Redis", Icon: SiRedis, color: "#DC382D" },
  { name: "Jest", Icon: SiJest, color: "#C21325" },
  { name: "C#", Icon: SiSharp, color: "#239120" },
  { name: ".NET MAUI", Icon: SiDotnet, color: "#512BD4" },
];

export const TechStack = () => {
  return (
    <div className="techstack-card techstack-card--intro rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 sm:p-6">
      <p className="mb-4 flex items-center gap-2 font-bold text-gray-900 dark:text-gray-50">
        <CodeTagIcon className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
        Tech Stack
      </p>

      <div className="grid grid-cols-4 gap-3 sm:grid-cols-8">
        {techStack.map((tech, index) => (
          <div
            key={tech.name}
            className="techstack-item techstack-item--intro flex flex-col items-center justify-center gap-2 rounded-xl border border-gray-100 bg-white px-2 py-4 dark:border-gray-800 dark:bg-gray-800/50"
            style={{ animationDelay: `${120 + index * 45}ms` }}
          >
            <tech.Icon className="techstack-icon h-6 w-6" style={{ color: tech.color }} />
            <span className="text-center text-[11px] font-medium leading-tight text-gray-600 dark:text-gray-400">
              {tech.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};