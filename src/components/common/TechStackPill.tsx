import TechIcon from "@/components/common/TechIcon.tsx";

interface TechStackPillProps {
    name: string;
    icon?: string;
    className?: string;
}

export default function TechStackPill({ name, icon, className = "" }: TechStackPillProps) {
    return (
        <div
            className={`flex items-center gap-1.5 bg-white/5 border border-white/10 px-2.5 py-1 rounded-full ${className}`}
        >
            <TechIcon
                name={name}
                icon={icon}
                className="w-3.5 h-3.5 text-primary"
            />
            <span className="text-[11px] sm:text-xs text-foreground/80 font-medium">
                {name}
            </span>
        </div>
    );
}
