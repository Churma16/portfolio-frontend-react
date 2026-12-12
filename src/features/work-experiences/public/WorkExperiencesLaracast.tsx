import {AnimatePresence} from "framer-motion";
import {useWorkExperiences} from "../hooks/useWorkExperiences.ts";
import WorkExperiencesBody from "@/features/work-experiences/public/components/WorkExperiencesBody.tsx";
import WorkExperiencesSkeleton from "@/features/work-experiences/public/components/WorkExperiencesSkeleton.tsx";
import EmptyState from "@/components/common/EmptyState.tsx";

export default function WorkExperiencesLaracast() {
    const {data: workExperiences = [], isLoading} = useWorkExperiences();

    return (
        <section
            className="py-24 min-h-screen text-muted-foreground relative overflow-hidden scroll-mt-20"
            id="experiences"
        >
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
                    My <span className="text-primary">Journey</span>.
                </h2>
                <p className="text-muted-foreground text-lg">
                    <span className="text-foreground font-medium">Tracing growth</span>{" "}
                    from the beginning to where I am today. Here are the milestones
                    that shaped my career.
                </p>
            </div>

            <AnimatePresence mode="wait">
                {isLoading ? (
                    <WorkExperiencesSkeleton/>
                ) : workExperiences.length === 0 ? (
                    <div className="container mx-auto px-4 max-w-2xl relative z-10">
                        <EmptyState
                            audience="public"
                            resourceName="work experiences"
                            title="Career Timeline in Progress"
                            description="Professional history and milestone details will be published here shortly."
                            isCard={true}
                        />
                    </div>
                ) : (
                    <WorkExperiencesBody workExperiences={workExperiences}/>
                )}
            </AnimatePresence>
        </section>
    );
}