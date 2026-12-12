import {AnimatePresence, motion} from "framer-motion";

interface HeroBadgeProps {
    isHireable?: boolean;
}

export default function HeroBadge({ isHireable }: HeroBadgeProps) {
    return (
        <AnimatePresence mode="wait">
            {isHireable ? (
                <motion.div
                    key="available"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mx-auto lg:mx-0"
                >
                    <span className="relative flex h-2 w-2">
                        <span
                            className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                    </span>
                    <span>Available for Hire</span>
                </motion.div>
            ) : (
                <motion.div
                    key="not-available"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted/20 border border-border text-muted-foreground text-xs font-bold uppercase tracking-wider mx-auto lg:mx-0"
                >
                    <span className="relative flex h-2 w-2">
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-muted-foreground" />
                    </span>
                    <span>Not Available</span>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
