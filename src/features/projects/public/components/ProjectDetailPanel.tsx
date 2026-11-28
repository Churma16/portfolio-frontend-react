import { HiOutlineGlobeAlt, HiXMark } from "react-icons/hi2";
import { SiGithub } from "react-icons/si";
import TechStackPill from "@/components/common/TechStackPill.tsx";
import { Project } from "@/types";

interface ProjectDetailPanelProps {
    project: Project;
    onClose: () => void;
}

export default function ProjectDetailPanel({ project, onClose }: ProjectDetailPanelProps) {
    return (
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 lg:p-8 bg-admin-card overscroll-contain relative lg:w-1/2">
            {/* Close Button Desktop */}
            <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="hidden lg:block absolute top-4 right-4 p-2 bg-black/40 text-foreground rounded-full hover:bg-destructive hover:text-foreground transition-all backdrop-blur-md border border-white/10 active:scale-95 z-10"
            >
                <HiXMark className="w-6 h-6" />
            </button>

            <div className="flex flex-wrap justify-between items-start gap-4 mb-5 lg:pr-10">
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-heading font-bold text-foreground leading-tight flex-1 min-w-[200px]">
                    {project.title}
                </h3>
                <div className="flex items-center gap-2 shrink-0">
                    {project.repo_url && (
                        <a
                            href={project.repo_url}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-2 px-3 py-1.5 bg-card hover:bg-muted text-foreground rounded-lg font-bold text-xs transition-colors border border-border"
                        >
                            <SiGithub className="w-4 h-4" />
                            GitHub
                        </a>
                    )}
                    {project.demo_url && (
                        <a
                            href={project.demo_url}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-2 px-3 py-1.5 bg-primary text-primary-foreground rounded-lg font-bold text-xs hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20"
                        >
                            <HiOutlineGlobeAlt className="w-4 h-4" />
                            Demo
                        </a>
                    )}
                </div>
            </div>

            <div className="prose prose-invert prose-sm max-w-none mb-6 text-muted-foreground leading-relaxed text-sm lg:text-base">
                <p>{project.content}</p>
            </div>

            {/* Technologies Used (Mobile Only) */}
            {project.tech_stack && project.tech_stack.length > 0 && (
                <div className="pt-4 border-t border-white/10 lg:hidden">
                    <h4 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-3">
                        Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-2">
                        {project.tech_stack.map((stack, stackIndex) => (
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
