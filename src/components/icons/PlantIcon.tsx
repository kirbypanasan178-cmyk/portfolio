export const PlantIcon = ({ className }: { className?: string }) => {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 20h10" />
            <path d="M12 20v-8" />
            <path d="M12 12C10 8 5 8 5 4c4 0 7 2 7 8Z" />
            <path d="M12 12c2-4 7-4 7-8-4 0-7 2-7 8Z" />
        </svg>
    );
};