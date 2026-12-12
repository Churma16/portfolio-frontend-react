import { motion } from "framer-motion";
import PixelButton from "../../../../components/common/PixelButton.tsx";
import { PixelChat, PixelDownload, PixelPlay } from "@/components/common/PixelIcon.tsx";
import { trackEvent } from "@/lib/telemetry";

interface HeroButtonsProps {
    cvFileUrl?: string;
}

export default function HeroButtons({ cvFileUrl }: HeroButtonsProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 pt-6 justify-center lg:justify-start"
        >
            <PixelButton variant="dark" href="#projects" ariaLabel="Discover Projects">
                <PixelPlay className="w-5 h-5" />
                Discover
            </PixelButton>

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
                    Resume
                </PixelButton>
            ) : (
                <PixelButton
                    variant="primary"
                    disabled
                    ariaLabel="Resume not available"
                    className="opacity-60 cursor-not-allowed"
                >
                    <PixelDownload className="w-5 h-5" />
                    Resume
                </PixelButton>
            )}

            <PixelButton variant="dark" href="#contact" ariaLabel="Contact Me">
                <PixelChat className="w-5 h-5" />
                Contact
            </PixelButton>
        </motion.div>
    );
}
