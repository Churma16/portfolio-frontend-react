import { useState } from "react";
import { motion } from "framer-motion";
import { WorkExperience } from "@/types";
import WorkExperienceTimelineItem from "./WorkExperienceTimelineItem.tsx";

export default function WorkExperiencesBody({ workExperiences }: { workExperiences: WorkExperience[] }) {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const [clickedIndex, setClickedIndex] = useState<number | null>(null);

    const calculateHeight = (index: number) => {
        const total = workExperiences.length;
        if (total === 0) return "0%";
        const percentage = ((total - index) / total) * 100;
        return `${percentage}%`;
    };

    return (
        <motion.div
            key="body"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
        >
            <div className="container mx-auto lg:px-6 relative z-10 max-w-4xl">
                <div className="relative space-y-12">
                    {/* === SISTEM GARIS TIMELINE === */}
                    <div className="absolute left-[19px] top-2 bottom-0 w-[2px] bg-border rounded-full md:left-[27px] overflow-hidden">
                        <motion.div
                            className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-primary via-accent to-primary shadow-lg shadow-primary/50"
                            initial={{ height: "0%" }}
                            animate={{
                                height: hoveredIndex !== null ? calculateHeight(hoveredIndex) : "0%",
                            }}
                            transition={{ type: "spring", stiffness: 60, damping: 15 }}
                        />
                    </div>

                    {workExperiences.map((workExperience: WorkExperience, index: number) => (
                        <WorkExperienceTimelineItem
                            key={workExperience.id}
                            workExperience={workExperience}
                            index={index}
                            isHovered={hoveredIndex === index}
                            isHighlighted={hoveredIndex !== null && index >= hoveredIndex}
                            isClicked={clickedIndex === index}
                            onMouseEnter={() => setHoveredIndex(index)}
                            onMouseLeave={() => setHoveredIndex(null)}
                            onToggleClick={() => setClickedIndex(clickedIndex === index ? null : index)}
                        />
                    ))}
                </div>
            </div>
        </motion.div>
    );
}