import ArchitectureDiagram from "./components/ArchitectureDiagram.tsx";
import LiveMetrics from "./components/LiveMetrics.tsx";

export default function ArchitectureSection() {
    return (
        <section className="relative py-24 overflow-hidden scroll-mt-20" id="architecture">
            {/* --- REVISI BACKGROUND: SPOTLIGHT EFFECT --- */}

            {/* Layer 1: Grid Pattern dengan Masking Radial */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div
                    className="absolute inset-0 opacity-[0.15]"
                    style={{
                        backgroundImage: `
                    linear-gradient(to right, #808080 1px, transparent 1px),
                    linear-gradient(to bottom, #808080 1px, transparent 1px)
                `,
                        backgroundSize: "40px 40px",
                        maskImage:
                            "radial-gradient(ellipse 80% 50% at 50% 50%, black 0%, transparent 100%)",
                        WebkitMaskImage:
                            "radial-gradient(ellipse 80% 50% at 50% 50%, black 0%, transparent 100%)",
                    }}
                />
            </div>

            {/* Layer 2: Glow Biru Samar di Tengah */}
            <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-1/2 bg-primary/5 blur-[120px] rounded-full -z-10"/>

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
                        Under the <span className="text-primary">Hood</span>.
                    </h2>
                    <p className="text-muted-foreground text-lg">
                        Transparency is key. Here is a live look at the{" "}
                        <span className="text-foreground font-medium">architecture</span>{" "}
                        powering this portfolio.
                    </p>
                </div>
                <ArchitectureDiagram />
                <LiveMetrics />
            </div>
        </section>
    );
}
