import { getTagIcon } from "../../lib/tagIcons";
import "../../css/ProjectTag.css"

type ProjectTagProps = {
    label: string;
    color: "blue" | "green" | "coral";
    delayIndex?: number;
};

// bg = pill fill, text = icon + label color. Kept in the same family
// per color so the pill reads as one tinted unit rather than a white
// card with a colored icon floating in it.
const tagColorStyles: Record<ProjectTagProps["color"], string> = {
    blue: "bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300",
    green: "bg-green-50 text-green-700 dark:bg-green-950/40 dark:text-green-300",
    coral: "bg-orange-50 text-orange-700 dark:bg-orange-950/40 dark:text-orange-300",
};

export const ProjectTag = ({ label, color, delayIndex = 0 }: ProjectTagProps) => {
    const Icon = getTagIcon(label);

    return (
        <div
            className={`ptag-pill ptag-${color} inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 ${tagColorStyles[color]}`}
            style={{ "--ptag-delay": `${delayIndex * 0.06}s` } as React.CSSProperties}
        >
            <Icon className="ptag-icon h-4 w-4 shrink-0" />
            <p className="text-sm font-medium leading-none tracking-tight">
                {label}
            </p>
        </div>
    );
};