import { motion } from "framer-motion";
import { TechStack, WorkExperience } from "@/types";
import TechIcon from "@/components/common/TechIcon.tsx";

interface WorkExperienceTimelineItemProps {
    workExperience: WorkExperience;
    index: number;
    isHovered: boolean;
    isHighlighted: boolean;
    isClicked: boolean;
    onMouseEnter: () => void;
    onMouseLeave: () => void;
    onToggleClick: () => void;
}

export default function WorkExperienceTimelineItem({
    workExperience,
    index,
    isHovered,
    isHighlighted,
    isClicked,
    onMouseEnter,
    onMouseLeave,
    onToggleClick,
}: WorkExperienceTimelineItemProps) {
    const achievements = workExperience.achievements || [];

    return (
        <div
            role="button"
            tabIndex={0}
            aria-expanded={isClicked}
            className="relative pl-12 md:pl-20 group cursor-pointer rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            onClick={onToggleClick}
            onKeyDown={(keyboardEvent) => {
                if (keyboardEvent.key === "Enter" || keyboardEvent.key === " ") {
                    keyboardEvent.preventDefault();
                    onToggleClick();
                }
            }}
        >
            {/* DOT PENANDA */}
            <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className={`
                    absolute left-0 top-1 w-10 h-10 md:w-14 md:h-14 
                    rounded-full flex items-center justify-center z-10 
                    border-4 transition-colors duration-300
                    ${isHighlighted
                        ? "bg-background border-primary shadow-lg shadow-primary/30"
                        : "bg-background border-border"
                    }
                `}
            >
                <div
                    className={`
                        w-3 h-3 md:w-4 md:h-4 rounded-full transition-colors duration-300
                        ${isHighlighted
                            ? "bg-primary shadow-[0_0_10px_theme(colors.primary.DEFAULT)]"
                            : "bg-muted-foreground"
                        }
                    `}
                />
            </motion.div>

            {/* KARTU VISUAL */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className={`
                    relative p-6 md:p-8 rounded-3xl border transition-all duration-300 ease-out backdrop-blur-sm
                    ${isClicked
                        ? "bg-card border-primary/60 shadow-2xl shadow-primary/20 -translate-y-3 scale-[1.02]"
                        : isHovered
                            ? "bg-card border-primary/50 shadow-2xl shadow-primary/15 -translate-y-2"
                            : "bg-card border-border/60 shadow-lg shadow-black/30 hover:border-border"
                    }
                `}
            >
                {/* Header Card */}
                <div className="flex flex-col items-start md:flex-row md:justify-between md:items-start mb-4 gap-3">
                    <div className="flex-1">
                        <h3
                            className={`text-xl md:text-2xl font-bold transition-colors break-words ${
                                isClicked
                                    ? "text-primary drop-shadow-[0_0_8px_theme(colors.primary.DEFAULT)]"
                                    : isHovered
                                        ? "text-primary"
                                        : "text-foreground"
                            }`}
                        >
                            {workExperience.position}
                        </h3>

                        <div className="text-muted-foreground font-medium mt-1 flex items-center gap-2 text-sm md:text-base">
                            <span>{workExperience.company}</span>
                            <span className="w-1 h-1 rounded-full bg-muted-foreground" />
                            <span className="text-muted-foreground/80 text-xs">
                                {workExperience?.location || "Full-time"}
                            </span>
                        </div>
                    </div>

                    {/* Badge Waktu */}
                    <span
                        className={`
                            w-fit inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border transition-colors whitespace-nowrap flex-shrink-0
                            ${isClicked
                                ? "bg-primary/20 text-primary border-primary/50"
                                : isHovered
                                    ? "bg-primary/10 text-primary border-primary/30"
                                    : "bg-muted text-muted-foreground border-border"
                            }
                        `}
                    >
                        {workExperience.start_date} — {workExperience.end_date || "Present"}
                    </span>
                </div>

                <p className="text-muted-foreground mb-4 leading-relaxed text-sm md:text-base italic border-l-2 border-border pl-3">
                    {workExperience.description}
                </p>

                {/* Achievements List */}
                {achievements.length > 0 && (
                    <ul className="space-y-3 mb-6">
                        {achievements.map((achievementItem, achievementIndex) => (
                            <li
                                key={achievementIndex}
                                className="flex items-start gap-3 text-sm md:text-base text-foreground/80"
                            >
                                <span className="flex-shrink-0 text-primary mt-0.5">
                                    <svg
                                        className="w-5 h-5"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.5"
                                        viewBox="0 0 24 24"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                        />
                                    </svg>
                                </span>
                                <span>{achievementItem}</span>
                            </li>
                        ))}
                    </ul>
                )}

                {/* Tech Stack Tags */}
                {workExperience.tech_stack && workExperience.tech_stack.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-border/50">
                        {workExperience.tech_stack.map((stack: TechStack) => (
                            <div
                                key={stack.id}
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-primary/[0.08] border border-primary/20 text-primary transition-all duration-300 hover:bg-primary/20 hover:border-primary/50 hover:shadow-md hover:shadow-primary/20"
                            >
                                <TechIcon
                                    name={stack.name}
                                    icon={stack.icon}
                                    className="w-3.5 h-3.5"
                                />
                                <span className="text-[11px] font-medium leading-none pb-[1px]">
                                    {stack.name}
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </motion.div>
        </div>
    );
}
