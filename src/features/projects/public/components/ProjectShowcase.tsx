import {useEffect, useState} from "react";
import {Project} from "@/types";
import ProjectCard from "./ProjectCard.tsx";
import ProjectModal from "@/features/projects/public/components/ProjectModal.tsx";
import {useStoragePath} from "@/hooks/useStoragePath.ts";
import EmptyState from "@/components/common/EmptyState.tsx";
import {trackEvent} from "@/lib/telemetry";

interface ProjectShowcaseProps {
    projects: Project[];
}

export default function ProjectShowcase({projects}: ProjectShowcaseProps) {
    const [selectedId, setSelectedId] = useState<number | null>(null);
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
            {/* GRID PROJECT */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, index) => (
                    <ProjectCard
                        key={project.id}
                        index={index}
                        project={project}
                        onClick={() => {
                            trackEvent("project_view", {
                                project: project.title,
                                project_id: String(project.id),
                            });
                            setSelectedId(project.id);
                        }}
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