import { Link } from "react-router-dom";

export default function FooterCopyright() {
    const currentYear = new Date().getFullYear();

    return (
        <div className="flex items-center justify-between w-full md:w-auto md:gap-6">
            <p className="text-muted-foreground text-xs font-mono">
                &copy; {currentYear}{" "}
                <span className="text-foreground font-medium">Churma.codes</span>
            </p>
            <Link
                to="/privacy-policy"
                className="text-xs font-mono text-muted-foreground hover:text-foreground underline underline-offset-4 decoration-border/60 hover:decoration-foreground transition-colors"
            >
                Privacy Policy
            </Link>
        </div>
    );
}
