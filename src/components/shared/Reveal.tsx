import { useInView } from "../../hooks/useInView"
interface RevealProps {
    children: React.ReactNode;
    className?: string;
    delay?: number;
    threshold?: number;
    rootMargin?: string;
}

/** Fades/slides content in the first time it scrolls into view. */
export const Reveal = ({
    children,
    className = "",
    delay = 0,
    threshold,
    rootMargin,
}: RevealProps) => {
    const { ref, isInView } = useInView<HTMLDivElement>({ threshold, rootMargin });
    return (
        <div
            ref={ref}
            className={`scroll-reveal ${isInView ? "scroll-reveal-visible" : ""} ${className}`}
            style={{ transitionDelay: isInView ? `${delay}ms` : "0ms" }}
        >
            {children}
        </div>
    );
};