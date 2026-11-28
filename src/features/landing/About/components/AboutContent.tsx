import { motion, AnimatePresence } from "framer-motion";
import DOMPurify from "dompurify";
import PixelButton from "../../../../components/common/PixelButton.tsx";
import { PixelDownload } from "@/components/common/PixelIcon.tsx";
import { trackEvent } from "@/lib/telemetry";

interface AboutContentProps {
    bioLong?: string;
    cvFileUrl?: string;
    isLoading?: boolean;
}

export default function AboutContent({ bioLong, cvFileUrl, isLoading }: AboutContentProps) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
        >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
                Beyond the <span className="text-primary">Code</span>.
            </h2>

            <AnimatePresence mode="wait">
                {isLoading ? (
                    <motion.div
                        key="bio-skeleton"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-3"
                    >
                        <div className="h-4 bg-muted/40 rounded animate-pulse w-full"></div>
                        <div className="h-4 bg-muted/40 rounded animate-pulse w-5/6"></div>
                        <div className="h-4 bg-muted/40 rounded animate-pulse w-full"></div>
                        <div className="h-4 bg-muted/40 rounded animate-pulse w-4/6"></div>
                    </motion.div>
                ) : bioLong && bioLong.trim() ? (
                    <motion.div
                        key="bio-loaded"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.5 }}
                        dangerouslySetInnerHTML={{
                            __html: DOMPurify.sanitize(bioLong),
                        }}
                        className="space-y-4 text-muted-foreground font-body text-lg leading-relaxed"
                    />
                ) : (
                    <motion.div
                        key="bio-fallback"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.5 }}
                        className="space-y-4 text-muted-foreground font-body text-lg leading-relaxed"
                    >
                        <p>
                            I am a software engineer focused on architecting resilient backend systems, designing clean APIs, and delivering high-performance full-stack web applications.
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Tombol Download CV */}
            <div className="pt-4">
                {cvFileUrl ? (
                    <PixelButton
                        variant="primary"
                        href={cvFileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackEvent("cv_download")}
                        ariaLabel="Download Resume"
                    >
                        <PixelDownload className="w-5 h-5" />
                        Download Resume
                    </PixelButton>
                ) : (
                    <PixelButton
                        variant="primary"
                        disabled
                        ariaLabel="Resume not available"
                        className="opacity-60 cursor-not-allowed"
                    >
                        <PixelDownload className="w-5 h-5" />
                        Download Resume
                    </PixelButton>
                )}
            </div>
        </motion.div>
    );
}
