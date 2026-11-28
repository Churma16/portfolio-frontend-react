import { HiOutlineGlobeAlt, HiOutlineMagnifyingGlassPlus } from "react-icons/hi2";
import TechStackPill from "@/components/common/TechStackPill.tsx";
import { TechStack } from "@/types";

interface ProjectBrowserMockupProps {
    thumbnailUrl: string;
    title: string;
    addressBarUrl: string;
    techStack?: TechStack[];
    onZoomClick: () => void;
}

export default function ProjectBrowserMockup({
    thumbnailUrl,
    title,
    addressBarUrl,
    techStack,
    onZoomClick,
}: ProjectBrowserMockupProps) {
    return (
        <div className="hidden lg:flex lg:w-1/2 p-6 lg:p-8 bg-black/20 flex-col items-center justify-center gap-5 border-r border-white/10 shrink-0 overflow-y-auto">
            <div className="w-full rounded-xl overflow-hidden border border-white/15 shadow-2xl bg-slate-950/80 ring-1 ring-white/5 group">
                {/* Browser Top Bar */}
                <div className="h-8 bg-white/5 border-b border-white/10 flex items-center px-3 gap-2 shrink-0">
                    {/* Traffic Light Dots */}
                    <div className="flex items-center gap-1.5 shrink-0">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]/90 border border-[#e0443e]/50" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]/90 border border-[#dea123]/50" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]/90 border border-[#1aab29]/50" />
                    </div>

                    {/* Address Bar */}
                    <div className="flex-1 max-w-[220px] mx-auto h-5 bg-white/10 rounded-md px-2 flex items-center justify-center gap-1 text-[10px] text-muted-foreground font-mono truncate">
                        <HiOutlineGlobeAlt className="w-3 h-3 shrink-0 opacity-70" />
                        <span className="truncate">{addressBarUrl}</span>
                    </div>

                    {/* Spacer for visual symmetry */}
                    <div className="w-9 shrink-0" />
                </div>

                {/* Viewport Image 16:9 (Click to Zoom) */}
                <div
                    onClick={onZoomClick}
                    className="relative aspect-video w-full bg-slate-900 overflow-hidden cursor-zoom-in group/image"
                    title="Klik untuk memperbesar gambar"
                >
                    <img
                        src={thumbnailUrl}
                        alt={title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover/image:scale-105"
                    />
                    {/* Zoom Hint Icon */}
                    <div className="absolute bottom-2.5 right-2.5 p-1.5 bg-black/60 rounded-md opacity-0 group-hover/image:opacity-100 transition-opacity duration-200 backdrop-blur-sm border border-white/10 pointer-events-none flex items-center gap-1">
                        <HiOutlineMagnifyingGlassPlus className="w-3.5 h-3.5 text-white" />
                        <span className="text-[10px] text-white/90 font-medium pr-0.5">Zoom</span>
                    </div>
                </div>
            </div>

            {/* Built With (Desktop - Di bawah Mockup) */}
            {techStack && techStack.length > 0 && (
                <div className="w-full border-t border-white/10 pt-5">
                    <h4 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2.5">
                        Built With
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                        {techStack.map((stack, stackIndex) => (
                            <TechStackPill
                                key={stackIndex}
                                name={stack.name}
                                icon={stack.icon}
                            />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
