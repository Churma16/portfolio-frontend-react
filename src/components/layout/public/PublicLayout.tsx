import Navbar from "@/components/layout/public/Navbar/Navbar.tsx";
import Footer from "@/components/layout/public/Footer/Footer.tsx";
import {ReactNode} from "react";

export default function PublicLayout({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen flex flex-col bg-background text-foreground font-body">
            {/* Accessible Skip Link for Keyboard Navigation */}
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
                Skip to main content
            </a>

            <Navbar />

            <main id="main-content" className="flex-grow w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
                {children}
            </main>

            <Footer />
        </div>
    );
}
