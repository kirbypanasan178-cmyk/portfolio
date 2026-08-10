import { TechBadge } from "./TechBadge";
import "../../css/TechStack.css"

type TechCategoryProps = {
    label: string;
    items: string[];
    delayIndex?: number;
};

export const TechCategory = ({ label, items, delayIndex = 0 }: TechCategoryProps) => {
    return (
        <div
            className="tech-category"
            style={{ "--tech-cat-delay": `${delayIndex * 0.12}s` } as React.CSSProperties}
        >
            <p className="mb-1.5 text-xs font-medium uppercase tracking-wide text-gray-400 dark:text-gray-500">
                {label}
            </p>

            <div className="flex flex-wrap gap-1.5">
                {items.map((item, i) => (
                    <TechBadge key={item} label={item} delayIndex={i} />
                ))}
            </div>
        </div>
    );
};