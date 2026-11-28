import {ReactNode} from "react";
import {Link} from "react-router-dom";
import {cn} from "../../lib/utils";

interface PixelButtonProps {
    children: ReactNode;
    variant?: "primary" | "dark"; // Biru atau Gelap
    type?: "button" | "submit" | "reset";
    href?: string;
    target?: string;
    rel?: string;
    to?: string;
    className?: string;
    onClick?: () => void;
    disabled?: boolean;
    ariaLabel?: string;
}

export default function PixelButton({
    children,
    variant = "primary",
    type = "button",
    href,
    target,
    rel,
    to,
    className,
    onClick,
    disabled,
    ariaLabel,
}: PixelButtonProps) {
    // 1. Tentukan Warna
    const baseStyles =
        "inline-flex items-center gap-3 px-6 py-3 font-heading font-bold text-sm tracking-wide transition-transform active:translate-y-1";

    const variants = {
        // Style Utama (Primary)
        primary:
            "bg-primary text-primary-foreground shadow-[4px_4px_0_0_hsl(var(--primary-shadow))] hover:bg-primary-hover",

        // Style Gelap (Discover)
        dark: "bg-secondary text-secondary-foreground shadow-[4px_4px_0_0_hsl(var(--secondary)/0.5)] hover:bg-secondary/80",
    };

    // 2. Trik "Pixelated Corners" (Opsional: Kalau mau sudutnya benar-benar bergerigi)
    // Kita pakai clip-path sederhana atau border style.
    // Untuk kemudahan dan performa, kita pakai 'rounded-sm' dengan shadow tajam di atas.
    const pixelShape = "rounded-none border-2 border-transparent";

    const combinedClassName = cn(
        baseStyles,
        variants[variant],
        pixelShape,
        className
    );

    // Render sebagai Link (Router), A (External), atau Button biasa
    if (to) {
        return (
            <Link to={to} aria-label={ariaLabel} className={combinedClassName}>
                {children}
            </Link>
        );
    }

    if (href) {
        return (
            <a
                href={href}
                target={target}
                rel={rel}
                onClick={onClick}
                aria-label={ariaLabel}
                className={combinedClassName}
            >
                {children}
            </a>
        );
    }

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            aria-label={ariaLabel}
            className={combinedClassName}
        >
            {children}
        </button>
    );
}
