import "../../css/TechStack.css";
import { getTechColors } from "../../lib/getTechColors";
import { getTechIcons } from "../../lib/getTechIcons";

type TechBadgeProps = {
  label: string;
  delayIndex?: number;
};

export const TechBadge = ({ label, delayIndex = 0 }: TechBadgeProps) => {
  const Icon = getTechIcons(label);
  const color = getTechColors(label);

  return (
    <span
      className="tech-badge inline-flex items-center gap-1.5 rounded-full border border-gray-200 px-3 py-1 text-sm text-gray-700 dark:border-gray-700 dark:text-gray-300"
      style={
        { "--tech-badge-delay": `${delayIndex * 0.04}s` } as React.CSSProperties
      }
    >
      <Icon className="h-3.5 w-3.5 shrink-0" style={{ color }} />
      {label}
    </span>
  );
};
