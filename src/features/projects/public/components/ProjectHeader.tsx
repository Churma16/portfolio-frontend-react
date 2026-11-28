export default function ProjectHeader() {
    return (
        <div className="max-w-3xl mx-auto mb-8 md:mb-16">
            {/* Mobile Header (< md) matching Figma design */}
            <div className="text-left space-y-1 block md:hidden">
                <h2 className="text-2xl font-heading font-bold text-foreground">
                    Projects
                </h2>
                <p className="text-xs text-muted-foreground">
                    Tap a project to see the details.
                </p>
            </div>

            {/* Desktop / Tablet Header (md+) */}
            <div className="text-center space-y-4 hidden md:block">
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
                    Featured <span className="text-primary">Projects</span>.
                </h2>
                <p className="text-lara-text-muted text-lg">
                    <span className="text-foreground font-medium">Solving problems</span>{" "}
                    through code. Here are some of the highlights from my journey as
                    a developer.
                </p>
            </div>
        </div>
    );
}
