import { useEffect } from "react";
import { motion } from "framer-motion";
import { HiXMark } from "react-icons/hi2";

interface ProjectImageLightboxProps {
    isOpen: boolean;
    imageUrl: string;
    altText: string;
    onClose: () => void;
}

export default function ProjectImageLightbox({
    isOpen,
    imageUrl,
    altText,
    onClose,
}: ProjectImageLightboxProps) {
    useEffect(() => {
        const handleKeyDown = (keyboardEvent: KeyboardEvent) => {
            if (keyboardEvent.key === "Escape") {
                onClose();
            }
        };

        if (isOpen) {
            document.addEventListener("keydown", handleKeyDown);
        }

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <>
            {/* Lightbox Backdrop */}
            <motion.div
                key="lightbox-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={onClose}
                className="fixed inset-0 bg-black/95 z-[80] cursor-zoom-out"
            />

            {/* Lightbox Image Container */}
            <motion.div
                key="lightbox-image"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="fixed inset-0 z-[90] flex items-center justify-center p-6 md:p-12 pointer-events-none"
            >
                <div className="relative pointer-events-auto max-h-full max-w-full flex items-center justify-center">
                    <img
                        src={imageUrl}
                        alt={altText}
                        className="max-h-[85vh] max-w-[90vw] object-contain rounded-xl shadow-2xl ring-1 ring-white/15"
                    />

                    {/* Close Button Lightbox */}
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Tutup zoom gambar"
                        className="absolute -top-3 -right-3 md:top-2 md:right-2 p-2.5 bg-black/70 text-foreground rounded-full hover:bg-destructive hover:text-foreground transition-all backdrop-blur-md border border-white/15 shadow-lg active:scale-95 z-10"
                    >
                        <HiXMark className="w-6 h-6" />
                    </button>
                </div>
            </motion.div>
        </>
    );
}
