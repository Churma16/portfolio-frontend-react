import ServiceSectionHeader from "./components/ServiceSectionHeader.tsx";
import ServiceGrid from "./components/ServiceGrid.tsx";
import { SERVICES } from "@/features/landing/Service/constants/services.ts";

export default function ServicesSection() {
    return (
        <section id="services" className="py-24 relative scroll-mt-20">
            <div className="container mx-auto px-4 relative z-10">
                <ServiceSectionHeader />
                <ServiceGrid services={SERVICES} />
            </div>
        </section>
    );
}
