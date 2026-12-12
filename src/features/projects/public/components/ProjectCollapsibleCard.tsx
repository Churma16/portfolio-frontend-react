import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Project } from "@/types";
import TechIcon from "@/components/common/TechIcon.tsx";
import { useStoragePath } from "@/hooks/useStoragePath.ts";

interface ProjectCollapsibleCardProps {
    project: Project;
    index: number;
    isExpanded: boolean;
    onToggle: () => void;
    onViewDetails: () => void;
}

const getCategoryColor = (color?: string): string => {
    switch (color) {
        case "framework":
            return "text-cat-framework-light";
        case "technique":
            return "text-cat-technique-light";
        case "testing":
            return "text-cat-testing-light";
        case "language":
            return "text-cat-language-light";
        case "tooling":
            return "text-cat-tooling-light";
        case "devops":
            return "text-cat-devops-light";
        default:
            return "text-primary";
    }
};

export default function ProjectCollapsibleCard({
    project,
    index,
    isExpanded,
    onToggle,
    onViewDetails,
}: ProjectCollapsibleCardProps) {
    const storagePath = useStoragePath();
    const [prevThumbnail, setPrevThumbnail] = useState(project.thumbnail);
    const [imgError, setImgError] = useState(false);

    if (project.thumbnail !== prevThumbnail) {
        setPrevThumbnail(project.thumbnail);
        setImgError(false);
    }

    const MAX_TECH_DISPLAY = 3;
    const displayTechs = project.tech_stack?.slice(0, MAX_TECH_DISPLAY) || [];
    const extraTechCount = (project.tech_stack?.length || 0) - MAX_TECH_DISPLAY;

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                layout: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
                duration: 0.35,
                delay: index * 0.05,
            }}
            className={`relative rounded-2xl bg-card border transition-colors duration-300 overflow-hidden ${
                isExpanded
                    ? "border-primary/50 shadow-xl shadow-primary/10 ring-1 ring-primary/20"
                    : "border-border/60 hover:border-primary/40 hover:shadow-md"
            }`}
        >
            <AnimatePresence initial={false} mode="popLayout">
                {!isExpanded ? (
                    /* COLLAPSED STATE */
                    <motion.div
                        key="collapsed"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={onToggle}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                onToggle();
                            }
                        }}
                        tabIndex={0}
                        role="button"
                        aria-expanded={false}
                        aria-label={`Expand project ${project.title}`}
                        className="p-4 cursor-pointer flex flex-col gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 rounded-2xl"
                    >
                        {/* Top Row: Thumbnail + Category & Title + Chevron */}
                        <div className="flex items-center gap-3.5">
                            {/* Mini Square Thumbnail */}
                            <motion.div
                                layoutId={`project-image-${project.id}`}
                                transition={{ layout: { duration: 0.3, ease: [0.4, 0, 0.2, 1] } }}
                                className="w-14 h-14 rounded-xl overflow-hidden bg-secondary/40 border border-border/40 shrink-0 flex items-center justify-center"
                            >
                                {!imgError && project.thumbnail ? (
                                    <img
                                        src={`${storagePath}${project.thumbnail}`}
                                        alt={project.title}
                                        onError={() => setImgError(true)}
                                        className="w-full h-full object-cover object-top"
                                    />
                                ) : (
                                    <svg
                                        className="w-6 h-6 text-primary/50"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                                        <circle cx="8.5" cy="8.5" r="1.5" />
                                        <polyline points="21 15 16 10 5 21" />
                                    </svg>
                                )}
                            </motion.div>

                            {/* Category & Title */}
                            <div className="flex-1 min-w-0 pr-1">
                                {project.category && (
                                    <span
                                        className={`text-[11px] font-bold uppercase tracking-wider block leading-none mb-1.5 ${getCategoryColor(
                                            project.category.color
                                        )}`}
                                    >
                                        {project.category.name}
                                    </span>
                                )}
                                <h3 className="font-heading text-sm sm:text-base font-bold text-foreground line-clamp-2">
                                    {project.title}
                                </h3>
                            </div>

                            {/* Chevron Down */}
                            <div className="flex-shrink-0 text-slate-400 p-1">
                                <ChevronDown className="w-5 h-5 transition-transform duration-200" />
                            </div>
                        </div>

                        {/* Tech Stack Pills */}
                        {project.tech_stack && project.tech_stack.length > 0 && (
                            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                                {displayTechs.map((tech) => (
                                    <span
                                        key={tech.id}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-secondary/50 border border-border/60 text-slate-300"
                                    >
                                        {tech.icon && (
                                            <TechIcon
                                                name={tech.name}
                                                icon={tech.icon}
                                                className="w-3 h-3 opacity-80"
                                            />
                                        )}
                                        <span>{tech.name}</span>
                                    </span>
                                ))}
                                {extraTechCount > 0 && (
                                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium text-slate-400 border border-dashed border-border/80">
                                        +{extraTechCount}
                                    </span>
                                )}
                            </div>
                        )}
                    </motion.div>
                ) : (
                    /* EXPANDED STATE */
                    <motion.div
                        key="expanded"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="p-4 sm:p-5 flex flex-col gap-4"
                    >
                        {/* Header: Category at left, Chevron Up at right */}
                        <div
                            onClick={onToggle}
                            onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === " ") {
                                    e.preventDefault();
                                    onToggle();
                                }
                            }}
                            tabIndex={0}
                            role="button"
                            aria-expanded={true}
                            aria-label={`Collapse project ${project.title}`}
                            className="flex items-center justify-between cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 rounded-lg p-0.5"
                        >
                            {project.category ? (
                                <span
                                    className={`text-[11px] font-bold uppercase tracking-wider ${getCategoryColor(
                                        project.category.color
                                    )}`}
                                >
                                    {project.category.name}
                                </span>
                            ) : (
                                <span />
                            )}
                            <div className="flex-shrink-0 text-slate-400 p-1 hover:text-foreground transition-colors">
                                <ChevronUp className="w-5 h-5" />
                            </div>
                        </div>

                        {/* Full Title */}
                        <h3
                            onClick={onToggle}
                            className="font-heading text-lg sm:text-xl font-bold text-foreground leading-snug cursor-pointer -mt-1 hover:text-primary transition-colors"
                        >
                            {project.title}
                        </h3>

                        {/* Project Screenshot 16:9 */}
                        <motion.div
                            layoutId={`project-image-${project.id}`}
                            transition={{ layout: { duration: 0.3, ease: [0.4, 0, 0.2, 1] } }}
                            className="relative aspect-video w-full overflow-hidden rounded-xl bg-secondary/40 border border-border/40 flex items-center justify-center"
                        >
                            {!imgError && project.thumbnail ? (
                                <img
                                    src={`${storagePath}${project.thumbnail}`}
                                    alt={project.title}
                                    onError={() => setImgError(true)}
                                    className="w-full h-full object-cover object-top"
                                />
                            ) : (
                                <div className="flex flex-col items-center justify-center w-full h-full text-primary/50 gap-2">
                                    <svg
                                        className="w-12 h-12"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                                        <circle cx="8.5" cy="8.5" r="1.5" />
                                        <polyline points="21 15 16 10 5 21" />
                                    </svg>
                                    <span className="text-xs uppercase tracking-widest text-slate-500 font-mono">
                                        [PROJECT SCREENSHOT]
                                    </span>
                                </div>
                            )}
                        </motion.div>

                        {/* Description */}
                        {project.content && (
                            <p className="font-body text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-4">
                                {project.content}
                            </p>
                        )}

                        {/* Tech Stack Pills */}
                        {project.tech_stack && project.tech_stack.length > 0 && (
                            <div className="flex flex-wrap items-center gap-1.5">
                                {displayTechs.map((tech) => (
                                    <span
                                        key={tech.id}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-secondary/50 border border-border/60 text-slate-300"
                                    >
                                        {tech.icon && (
                                            <TechIcon
                                                name={tech.name}
                                                icon={tech.icon}
                                                className="w-3 h-3 opacity-80"
                                            />
                                        )}
                                        <span>{tech.name}</span>
                                    </span>
                                ))}
                                {extraTechCount > 0 && (
                                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium text-slate-400 border border-dashed border-border/80">
                                        +{extraTechCount}
                                    </span>
                                )}
                            </div>
                        )}

                        {/* Primary CTA Button: View project details */}
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                onViewDetails();
                            }}
                            className="w-full mt-1 py-3 px-4 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.99] shadow-md shadow-primary/20"
                        >
                            <span>View project details</span>
                            <svg
                                className="w-4 h-4 ml-1 transition-transform duration-200 group-hover:translate-x-1"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                                />
                            </svg>
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
