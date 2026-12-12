import { useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { HiXMark } from "react-icons/hi2";
import { Project } from "@/types";
import ProjectBrowserMockup from "./ProjectBrowserMockup.tsx";
import ProjectDetailPanel from "./ProjectDetailPanel.tsx";
import ProjectImageLightbox from "./ProjectImageLightbox.tsx";

interface ProjectModalProps {
    selectedId: number | null;
    selectedProject: Project | undefined;
    setSelectedId: (id: number | null) => void;
    storagePath?: string;
}

const getFormattedUrl = (demoUrl?: string, projectSlug?: string): string => {
    if (demoUrl) {
        try {
            const parsedUrl = new URL(demoUrl.startsWith("http") ? demoUrl : `https://${demoUrl}`);
            return parsedUrl.hostname;
        } catch {
            return demoUrl.replace(/^https?:\/\//, "").split("/")[0];
        }
    }
    return `${projectSlug || "project"}.churma.codes`;
};

export default function ProjectModal({
    selectedId,
    selectedProject,
    setSelectedId,
    storagePath = "",
}: ProjectModalProps) {
    const [isImageZoomed, setIsImageZoomed] = useState<boolean>(false);

    if (!selectedId || !selectedProject) return null;

    const addressBarUrl = getFormattedUrl(selectedProject.demo_url, selectedProject.slug);
    const thumbnailUrl = `${storagePath}${selectedProject.thumbnail}`;

    return createPortal(
        <AnimatePresence>
            <>
                {/* Backdrop */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    onClick={() => setSelectedId(null)}
                    className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60]"
                />

                {/* Modal Wrapper */}
                <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 pointer-events-none">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        className="w-full max-w-xl lg:max-w-5xl bg-admin-card border border-white/10 rounded-2xl overflow-hidden shadow-2xl pointer-events-auto flex flex-col lg:flex-row max-h-[85dvh]"
                    >
                        {/* Mobile Header Image (< lg) */}
                        <div className="relative w-full aspect-video max-h-56 sm:max-h-64 shrink-0 bg-slate-950 overflow-hidden group block lg:hidden">
                            <img
                                src={thumbnailUrl}
                                alt={selectedProject.title}
                                className="w-full h-full object-cover object-top"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 pointer-events-none" />
                            {/* Close Button Mobile */}
                            <button
                                type="button"
                                onClick={() => setSelectedId(null)}
                                aria-label="Close modal"
                                className="absolute top-3 right-3 p-2 bg-black/60 text-white rounded-full hover:bg-red-500 hover:text-white transition-all backdrop-blur-md border border-white/20 active:scale-95 z-10"
                            >
                                <HiXMark className="w-5 h-5"/>
                            </button>
                        </div>

                        {/* Desktop Browser Showcase Panel (>= lg) */}
                        <ProjectBrowserMockup
                            thumbnailUrl={thumbnailUrl}
                            title={selectedProject.title}
                            addressBarUrl={addressBarUrl}
                            techStack={selectedProject.tech_stack}
                            onZoomClick={() => setIsImageZoomed(true)}
                        />

                        {/* Scrollable Content (Panel Kanan) */}
                        <ProjectDetailPanel
                            project={selectedProject}
                            onClose={() => setSelectedId(null)}
                        />
                    </motion.div>
                </div>

                {/* Lightbox Overlay (Desktop Only) */}
                <ProjectImageLightbox
                    isOpen={isImageZoomed}
                    imageUrl={thumbnailUrl}
                    altText={selectedProject.title}
                    onClose={() => setIsImageZoomed(false)}
                />
            </>
        </AnimatePresence>,
        document.body
    );
}
