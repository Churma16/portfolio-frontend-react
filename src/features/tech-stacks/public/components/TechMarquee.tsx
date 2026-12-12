import {motion} from "framer-motion";
import TechIcon from "../../../../components/common/TechIcon.tsx";
import {TechStack} from "@/types";

interface TechMarqueeDesktopProps {
    techStacks: TechStack[];
    variant?: "default" | "decorative";
}

export default function TechMarquee({techStacks, variant = "default"}: TechMarqueeDesktopProps) {
    const isDecorative = variant === "decorative";

    return (
        <motion.div
            initial={{opacity: 0, filter: "blur(10px)"}}
            animate={{opacity: 1, filter: "blur(0px)"}}
            transition={{duration: 0.8}}
            className={`hidden md:flex overflow-hidden relative items-center w-full ${
                isDecorative ? "min-h-[80px] opacity-30" : "min-h-[120px]"
            }`}
        >
            {/* Gradient Masking */}
            <div
                className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none"/>
            <div
                className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none"/>

            {/* Marquee List 1 */}
            <div className={`inline-flex gap-16 items-center pr-16 motion-reduce:animate-none hover:[animation-play-state:paused] focus-within:[animation-play-state:paused] ${isDecorative ? "animate-infinite-scroll-slow" : "animate-infinite-scroll"}`}>
                {techStacks.map((tech, index) => (
                    <div
                        key={`list1-${index}`}
                        className="flex items-center gap-3 shrink-0 group/item cursor-default"
                    >
                        <TechIcon
                            name={tech.name}
                            icon={tech.icon}
                            className={`w-8 h-8 text-muted-foreground transition-all duration-500 grayscale ${
                                !isDecorative && "group-hover/item:grayscale-0 group-hover/item:scale-110 group-hover/item:text-primary"
                            }`}
                        />
                        {!isDecorative && (
                            <span
                                className="text-xl font-heading font-bold text-muted-foreground transition-colors duration-300 group-hover/item:text-foreground whitespace-nowrap">
                                {tech.name}
                            </span>
                        )}
                    </div>
                ))}
            </div>

            {/* Marquee List 2 - Duplicate for seamless loop */}
            <div
                className={`inline-flex gap-16 items-center pr-16 motion-reduce:animate-none hover:[animation-play-state:paused] focus-within:[animation-play-state:paused] ${isDecorative ? "animate-infinite-scroll-slow" : "animate-infinite-scroll"}`}
                aria-hidden="true"
            >
                {techStacks.map((tech, index) => (
                    <div
                        key={`list2-${index}`}
                        className="flex items-center gap-3 shrink-0 group/item cursor-default"
                    >
                        <TechIcon
                            name={tech.name}
                            icon={tech.icon}
                            className={`w-8 h-8 text-muted-foreground transition-all duration-500 grayscale ${
                                !isDecorative && "group-hover/item:grayscale-0 group-hover/item:scale-110 group-hover/item:text-primary"
                            }`}
                        />
                        {!isDecorative && (
                            <span
                                className="text-xl font-heading font-bold text-muted-foreground transition-colors duration-300 group-hover/item:text-foreground whitespace-nowrap">
                                {tech.name}
                            </span>
                        )}
                    </div>
                ))}
            </div>
        </motion.div>
    );
}

