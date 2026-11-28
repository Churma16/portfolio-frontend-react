import useHealth from "@/hooks/useHealth.ts";
import {AnimatePresence, motion} from "framer-motion";

export default function FooterStatus() {
    const {isError, isLoading} = useHealth();

    const statusVariants = {
        hidden: {opacity: 0, scale: 0.95},
        visible: {opacity: 1, scale: 1},
        exit: {opacity: 0, scale: 0.95},
    };

    const dotVariants = {
        hidden: {opacity: 0},
        visible: {opacity: 1},
    };

    return (
        <div className="flex flex-col items-start md:items-end gap-1 font-mono text-xs">
            <AnimatePresence mode="wait">
                <motion.div
                    key={isError ? "error" : isLoading ? "loading" : "success"}
                    className="flex items-center gap-2"
                    variants={statusVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    transition={{duration: 0.3}}
                >
                    {isError && (
                        <>
                            <motion.span
                                className="relative flex h-2 w-2 shrink-0"
                                variants={dotVariants}
                                transition={{delay: 0.1}}
                            >
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                            </motion.span>
                            <motion.span
                                className="text-red-500 font-medium"
                                variants={dotVariants}
                                transition={{delay: 0.15}}
                            >
                                System Offline
                            </motion.span>
                        </>
                    )}

                    {isLoading && (
                        <>
                            <motion.span
                                className="relative flex h-2 w-2 shrink-0"
                                variants={dotVariants}
                                transition={{delay: 0.1}}
                            >
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
                            </motion.span>
                            <motion.span
                                className="text-yellow-500 font-medium"
                                variants={dotVariants}
                                transition={{delay: 0.15}}
                            >
                                System Loading...
                            </motion.span>
                        </>
                    )}

                    {!isError && !isLoading && (
                        <>
                            <motion.span
                                className="relative flex h-2 w-2 shrink-0"
                                variants={dotVariants}
                                transition={{delay: 0.1}}
                            >
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                            </motion.span>
                            <motion.span
                                className="text-green-500 font-medium"
                                variants={dotVariants}
                                transition={{delay: 0.15}}
                            >
                                System Online
                            </motion.span>
                        </>
                    )}
                </motion.div>
            </AnimatePresence>
            <p className="text-muted-foreground">
                SGP1 / Powered by Tencent Cloud
            </p>
        </div>
    );
}
