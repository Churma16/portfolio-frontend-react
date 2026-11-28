import ProjectBody from "@/features/projects/public/components/ProjectBody.tsx";

export default function ProjectSection() {
    return (
        <section id="projects" className="py-24 bg-background relative scroll-mt-20">
            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
                        Featured <span className="text-primary">Projects</span>.
                    </h2>
                    <p className="text-muted-foreground text-lg">
                        <span className="text-foreground font-medium">Solving problems</span>{" "}
                        through code. Here are some of the highlights from my journey as
                        a developer.
                    </p>
                </div>
                <ProjectBody />
            </div>
        </section>
    );
}
