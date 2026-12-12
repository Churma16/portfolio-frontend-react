export default function FooterBrand() {
    return (
        <div className="flex flex-col gap-2">
            <span className="text-xl font-heading font-bold text-foreground tracking-tight">
                Churma<span className="text-primary">.codes</span>
            </span>
            <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
                Backend-focused software engineer building reliable systems. Based in Indonesia.
            </p>
        </div>
    );
}
