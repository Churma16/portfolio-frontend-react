import React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button.tsx";
import { TableCell, TableRow } from "@/components/ui/table.tsx";
import {
    HiOutlineCube,
    HiOutlineExclamationTriangle,
    HiOutlineMagnifyingGlass,
} from "react-icons/hi2";

export interface EmptyStateAction {
    label: string;
    onClick?: () => void;
    href?: string;
    icon?: React.ComponentType<{ className?: string }>;
    variant?: "default" | "outline" | "ghost" | "secondary";
}

export interface EmptyStateProps {
    audience?: "public" | "admin";
    variant?: "default" | "search" | "error" | "compact";
    icon?: React.ComponentType<{ className?: string }> | React.ReactNode;
    title?: string;
    description?: string;
    resourceName?: string;
    searchQuery?: string;
    action?: EmptyStateAction;
    secondaryAction?: EmptyStateAction;
    isCard?: boolean;
    className?: string;
    children?: React.ReactNode;
}

export interface TableEmptyStateProps extends Omit<EmptyStateProps, "isCard"> {
    colSpan: number;
    rowHeightClassName?: string;
}

const getResolvedTitle = (
    title: string | undefined,
    variant: "default" | "search" | "error" | "compact",
    audience: "public" | "admin",
    resourceName: string | undefined
): string => {
    if (title) return title;

    const formattedName = resourceName ? resourceName.trim() : "Items";

    if (variant === "search") {
        return "No Matching Results";
    }

    if (variant === "error") {
        return audience === "admin"
            ? `Failed to Load ${formattedName}`
            : `Unable to Display ${formattedName}`;
    }

    if (audience === "public") {
        return `No ${formattedName} Available Yet`;
    }

    return `No ${formattedName} Found`;
};

const getResolvedDescription = (
    description: string | undefined,
    variant: "default" | "search" | "error" | "compact",
    audience: "public" | "admin",
    resourceName: string | undefined,
    searchQuery: string | undefined
): string => {
    if (description) return description;

    const formattedName = resourceName ? resourceName.trim().toLowerCase() : "items";

    if (variant === "search") {
        if (searchQuery && searchQuery.trim()) {
            return `No ${formattedName} matched your search for "${searchQuery}". Try a different keyword or reset filters.`;
        }
        return `No ${formattedName} match your active search or filter criteria.`;
    }

    if (variant === "error") {
        return audience === "admin"
            ? "An unexpected error occurred while fetching data from the backend. Please check the service or retry."
            : "An error occurred while loading this section. Please refresh the page or check back shortly.";
    }

    if (audience === "public") {
        return `Check back soon! New ${formattedName} and updates are being prepared.`;
    }

    return `No ${formattedName} recorded in the database. Add one to get started.`;
};

const getDefaultIcon = (
    variant: "default" | "search" | "error" | "compact"
): React.ComponentType<{ className?: string }> => {
    switch (variant) {
        case "search":
            return HiOutlineMagnifyingGlass;
        case "error":
            return HiOutlineExclamationTriangle;
        case "compact":
        case "default":
        default:
            return HiOutlineCube;
    }
};

export function EmptyState({
    audience = "public",
    variant = "default",
    icon,
    title,
    description,
    resourceName,
    searchQuery,
    action,
    secondaryAction,
    isCard = false,
    className,
    children,
}: EmptyStateProps) {
    const isError = variant === "error";
    const isCompact = variant === "compact";

    const resolvedTitle = getResolvedTitle(title, variant, audience, resourceName);
    const resolvedDescription = getResolvedDescription(
        description,
        variant,
        audience,
        resourceName,
        searchQuery
    );

    const renderIcon = () => {
        if (React.isValidElement(icon)) {
            return icon;
        }

        const IconComponent =
            (icon as React.ComponentType<{ className?: string }>) || getDefaultIcon(variant);

        const iconSizeClass = isCompact ? "w-4 h-4" : "w-6 h-6";
        const containerSizeClass = isCompact
            ? "w-8 h-8 rounded-lg mb-2"
            : "w-12 h-12 rounded-xl mb-3";

        return (
            <div
                className={cn(
                    "flex items-center justify-center shrink-0 transition-colors",
                    containerSizeClass,
                    isError
                        ? "bg-destructive/10 text-destructive"
                        : "bg-primary/10 text-primary"
                )}
                aria-hidden="true"
            >
                <IconComponent className={iconSizeClass} />
            </div>
        );
    };

    const renderActions = () => {
        if (!action && !secondaryAction && !children) return null;

        return (
            <div className="flex flex-wrap items-center justify-center gap-2.5 mt-4">
                {action && (
                    <Button
                        variant={action.variant || "default"}
                        size={isCompact ? "sm" : "default"}
                        onClick={action.onClick}
                        className={cn(
                            action.variant === "default" || !action.variant
                                ? isError
                                    ? "bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                    : "bg-primary text-primary-foreground hover:bg-primary-hover shadow-sm"
                                : "",
                            "gap-2 font-medium"
                        )}
                        asChild={Boolean(action.href)}
                    >
                        {action.href ? (
                            <a href={action.href}>
                                {action.icon && <action.icon className="w-4 h-4" />}
                                {action.label}
                            </a>
                        ) : (
                            <>
                                {action.icon && <action.icon className="w-4 h-4" />}
                                {action.label}
                            </>
                        )}
                    </Button>
                )}

                {secondaryAction && (
                    <Button
                        variant={secondaryAction.variant || "outline"}
                        size={isCompact ? "sm" : "default"}
                        onClick={secondaryAction.onClick}
                        className="gap-2 font-medium border-border/50 text-foreground hover:bg-muted/50"
                        asChild={Boolean(secondaryAction.href)}
                    >
                        {secondaryAction.href ? (
                            <a href={secondaryAction.href}>
                                {secondaryAction.icon && <secondaryAction.icon className="w-4 h-4" />}
                                {secondaryAction.label}
                            </a>
                        ) : (
                            <>
                                {secondaryAction.icon && <secondaryAction.icon className="w-4 h-4" />}
                                {secondaryAction.label}
                            </>
                        )}
                    </Button>
                )}

                {children}
            </div>
        );
    };

    if (isCompact) {
        return (
            <div
                className={cn(
                    "flex flex-col items-center justify-center p-3 text-center",
                    className
                )}
            >
                {renderIcon()}
                <p
                    className={cn(
                        "text-xs font-medium",
                        isError ? "text-destructive" : "text-foreground"
                    )}
                >
                    {resolvedTitle}
                </p>
                {resolvedDescription && (
                    <p className="text-[11px] text-muted-foreground mt-0.5 max-w-xs leading-relaxed">
                        {resolvedDescription}
                    </p>
                )}
                {renderActions()}
            </div>
        );
    }

    const content = (
        <div className="flex flex-col items-center justify-center text-center max-w-md mx-auto">
            {renderIcon()}
            <h3
                className={cn(
                    "font-heading font-semibold text-base md:text-lg tracking-tight",
                    isError ? "text-destructive" : "text-foreground"
                )}
            >
                {resolvedTitle}
            </h3>
            {resolvedDescription && (
                <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">
                    {resolvedDescription}
                </p>
            )}
            {renderActions()}
        </div>
    );

    if (isCard) {
        return (
            <div
                className={cn(
                    "bg-card/80 backdrop-blur-md border border-border/50 rounded-2xl p-8 shadow-sm flex flex-col items-center justify-center",
                    className
                )}
            >
                {content}
            </div>
        );
    }

    return (
        <div className={cn("p-6 flex flex-col items-center justify-center", className)}>
            {content}
        </div>
    );
}

export function TableEmptyState({
    colSpan,
    rowHeightClassName = "h-44",
    className,
    ...emptyStateProps
}: TableEmptyStateProps) {
    return (
        <TableRow className="hover:bg-transparent border-transparent">
            <TableCell
                colSpan={colSpan}
                className={cn("text-center p-6", rowHeightClassName, className)}
            >
                <EmptyState {...emptyStateProps} isCard={false} />
            </TableCell>
        </TableRow>
    );
}

export default EmptyState;
