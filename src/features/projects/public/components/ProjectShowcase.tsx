import {useEffect, useState} from "react";
import {Project} from "@/types";
import ProjectCard from "./ProjectCard.tsx";
import ProjectCollapsibleCard from "./ProjectCollapsibleCard.tsx";
import ProjectModal from "@/features/projects/public/components/ProjectModal.tsx";
import {useStoragePath} from "@/hooks/useStoragePath.ts";
import EmptyState from "@/components/common/EmptyState.tsx";
import {trackEvent} from "@/lib/telemetry";

interface ProjectShowcaseProps {
    projects: Project[];
}

export default function ProjectShowcase({projects}: ProjectShowcaseProps) {
    const [selectedId, setSelectedId] = useState<number | null>(null);
    const [expandedId, setExpandedId] = useState<number | null>(() => projects[0]?.id ?? null);

    const selectedProject: Project | undefined = projects.find((p) => p.id === selectedId);
    const storagePath = useStoragePath();

    useEffect(() => {
        if (selectedId) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
        return () => {
            document.body.style.overflow = "auto";
        };
    }, [selectedId]);

    const handleOpenDetails = (project: Project) => {
        trackEvent("project_view", {
            project: project.title,
            project_id: String(project.id),
        });
        setSelectedId(project.id);
    };

    if (projects.length === 0) {
        return (
            <div className="container mx-auto lg:px-4 max-w-3xl">
                <EmptyState
                    audience="public"
                    resourceName="projects"
                    title="No Featured Projects Yet"
                    description="Check back soon! New case studies, technical builds, and interactive demos are being prepared."
                    isCard={true}
                />
            </div>
        );
    }

    return (
        <div className="container mx-auto lg:px-4">
            {/* MOBILE: Collapsible Cards View (< md) */}
            <div className="flex flex-col gap-3.5 md:hidden">
                {projects.map((project, index) => (
                    <ProjectCollapsibleCard
                        key={project.id}
                        index={index}
                        project={project}
                        isExpanded={expandedId === project.id}
                        onToggle={() =>
                            setExpandedId((prev) => (prev === project.id ? null : project.id))
                        }
                        onViewDetails={() => handleOpenDetails(project)}
                    />
                ))}
            </div>

            {/* DESKTOP / TABLET: Grid View (md+) */}
            <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, index) => (
                    <ProjectCard
                        key={project.id}
                        index={index}
                        project={project}
                        onClick={() => handleOpenDetails(project)}
                    />
                ))}
            </div>

            {/* --- MODAL POP-UP --- */}
            <ProjectModal
                selectedId={selectedId}
                selectedProject={selectedProject}
                setSelectedId={setSelectedId}
                storagePath={storagePath}
            />
        </div>
    );
}
