import React from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table.tsx";
import TableDataLoading from "./TableDataLoading.tsx";
import { EmptyState, TableEmptyState } from "./EmptyState.tsx";

export interface ColumnDef<T> {
    header: React.ReactNode;
    key?: string;
    headerClassName?: string;
    cellClassName?: string;
    cell?: (item: T, index: number) => React.ReactNode;
}

interface DataTableProps<T> {
    data: T[];
    columns: ColumnDef<T>[];
    isLoading?: boolean;
    isError?: boolean;
    errorMessage?: string;
    dataName: string;
    keyExtractor?: (item: T, index: number) => string | number;
    containerClassName?: string;
    renderMobileCard?: (item: T, index: number) => React.ReactNode;
    onCreate?: () => void;
    createLabel?: string;
    onRetry?: () => void;
    searchQuery?: string;
    onResetSearch?: () => void;
}

export default function DataTable<T>({
    data,
    columns,
    isLoading = false,
    isError = false,
    errorMessage = "Failed to load data.",
    dataName,
    keyExtractor,
    containerClassName = "rounded-xl border border-border/50 bg-card/80 backdrop-blur-md overflow-hidden",
    renderMobileCard,
    onCreate,
    createLabel,
    onRetry,
    searchQuery,
    onResetSearch,
}: DataTableProps<T>) {
    const colSpan = columns.length;
    const isSearching = Boolean(searchQuery && searchQuery.trim().length > 0);

    const getCreateActionLabel = (): string => {
        if (createLabel) return createLabel;

        let singularName = dataName;
        if (singularName.toLowerCase().endsWith("ies")) {
            singularName = singularName.slice(0, -3) + "y";
        } else if (singularName.endsWith("s")) {
            singularName = singularName.slice(0, -1);
        }
        return `Add New ${singularName}`;
    };

    const renderDesktopContent = () => {
        if (isLoading) {
            return <TableDataLoading data={dataName} colspan={colSpan} />;
        }

        if (isError) {
            return (
                <TableEmptyState
                    audience="admin"
                    variant="error"
                    resourceName={dataName}
                    title="Failed to Load Data"
                    description={errorMessage}
                    colSpan={colSpan}
                    action={
                        onRetry
                            ? {
                                  label: "Try Again",
                                  onClick: onRetry,
                                  variant: "default",
                              }
                            : undefined
                    }
                />
            );
        }

        if (data.length === 0) {
            return (
                <TableEmptyState
                    audience="admin"
                    variant={isSearching ? "search" : "default"}
                    resourceName={dataName}
                    searchQuery={searchQuery}
                    colSpan={colSpan}
                    action={
                        isSearching && onResetSearch
                            ? {
                                  label: "Clear Search",
                                  onClick: onResetSearch,
                                  variant: "outline",
                              }
                            : onCreate
                            ? {
                                  label: getCreateActionLabel(),
                                  onClick: onCreate,
                                  variant: "default",
                              }
                            : undefined
                    }
                />
            );
        }

        return data.map((item, rowIndex) => {
            const rowKey = keyExtractor
                ? keyExtractor(item, rowIndex)
                : (item as unknown as { id: string | number }).id ?? rowIndex;

            return (
                <TableRow
                    key={rowKey}
                    className="border-b border-border/40 hover:bg-muted/40 transition-colors"
                >
                    {columns.map((column, colIndex) => {
                        const cellValue =
                            column.cell
                                ? column.cell(item, rowIndex)
                                : column.key
                                ? (item[column.key as keyof T] as React.ReactNode)
                                : null;

                        return (
                            <TableCell
                                key={colIndex}
                                className={column.cellClassName}
                            >
                                {cellValue}
                            </TableCell>
                        );
                    })}
                </TableRow>
            );
        });
    };

    const renderMobileContent = () => {
        if (isLoading) {
            return (
                <div className="flex flex-col items-center justify-center p-8 bg-card/50 rounded-xl border border-border/40 gap-3 text-muted-foreground text-center">
                    <svg
                        className="h-6 w-6 animate-spin text-primary"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                    >
                        <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                        />
                        <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                    </svg>
                    <span className="text-sm font-medium animate-pulse">
                        Loading {dataName} data...
                    </span>
                </div>
            );
        }

        if (isError) {
            return (
                <EmptyState
                    audience="admin"
                    variant="error"
                    resourceName={dataName}
                    title="Failed to Load Data"
                    description={errorMessage}
                    isCard={true}
                    action={
                        onRetry
                            ? {
                                  label: "Try Again",
                                  onClick: onRetry,
                                  variant: "default",
                              }
                            : undefined
                    }
                />
            );
        }

        if (data.length === 0) {
            return (
                <EmptyState
                    audience="admin"
                    variant={isSearching ? "search" : "default"}
                    resourceName={dataName}
                    searchQuery={searchQuery}
                    isCard={true}
                    action={
                        isSearching && onResetSearch
                            ? {
                                  label: "Clear Search",
                                  onClick: onResetSearch,
                                  variant: "outline",
                              }
                            : onCreate
                            ? {
                                  label: getCreateActionLabel(),
                                  onClick: onCreate,
                                  variant: "default",
                              }
                            : undefined
                    }
                />
            );
        }

        // Identify specialized columns for default mobile card layout
        const idColumn = columns.find(
            (c) => typeof c.header === "string" && c.header.toLowerCase().includes("id")
        );
        const actionsColumn = columns.find(
            (c) => typeof c.header === "string" && c.header.toLowerCase().includes("action")
        );
        const orderColumn = columns.find(
            (c) => typeof c.header === "string" && c.header.toLowerCase().includes("order")
        );
        const contentColumns = columns.filter(
            (c) => c !== idColumn && c !== actionsColumn && c !== orderColumn
        );

        return (
            <div className="space-y-3">
                {data.map((item, rowIndex) => {
                    const rowKey = keyExtractor
                        ? keyExtractor(item, rowIndex)
                        : (item as unknown as { id: string | number }).id ?? rowIndex;

                    if (renderMobileCard) {
                        return (
                            <div key={rowKey}>
                                {renderMobileCard(item, rowIndex)}
                            </div>
                        );
                    }

                    return (
                        <div
                            key={rowKey}
                            className="bg-card/80 border border-border/50 rounded-xl p-4 space-y-3 backdrop-blur-sm shadow-md"
                        >
                            {/* Card Header with ID and Actions/Order */}
                            {(idColumn || actionsColumn || orderColumn) && (
                                <div className="flex items-center justify-between gap-2 border-b border-border/30 pb-2.5">
                                    <div className="flex items-center gap-2">
                                        {idColumn && (
                                            <span className="text-xs font-mono text-muted-foreground">
                                                {idColumn.cell
                                                    ? idColumn.cell(item, rowIndex)
                                                    : idColumn.key
                                                    ? (item[idColumn.key as keyof T] as React.ReactNode)
                                                    : null}
                                            </span>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        {orderColumn && (
                                            <div className="flex items-center">
                                                {orderColumn.cell
                                                    ? orderColumn.cell(item, rowIndex)
                                                    : null}
                                            </div>
                                        )}
                                        {actionsColumn && (
                                            <div className="flex items-center">
                                                {actionsColumn.cell
                                                    ? actionsColumn.cell(item, rowIndex)
                                                    : null}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* Card Body */}
                            <div className="space-y-2.5">
                                {contentColumns.map((column, colIndex) => {
                                    const cellValue = column.cell
                                        ? column.cell(item, rowIndex)
                                        : column.key
                                        ? (item[column.key as keyof T] as React.ReactNode)
                                        : null;

                                    return (
                                        <div key={colIndex} className="text-sm">
                                            {contentColumns.length > 1 && (
                                                <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                                                    {column.header}
                                                </div>
                                            )}
                                            <div className={column.cellClassName}>
                                                {cellValue}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    );
                })}
            </div>
        );
    };

    return (
        <div>
            {/* Desktop Table View */}
            <div className={`hidden md:block ${containerClassName}`}>
                <Table>
                    <TableHeader className="bg-muted/30">
                        <TableRow className="border-b border-border/40 hover:bg-transparent">
                            {columns.map((column, index) => (
                                <TableHead
                                    key={index}
                                    className={column.headerClassName || "text-muted-foreground"}
                                >
                                    {column.header}
                                </TableHead>
                            ))}
                        </TableRow>
                    </TableHeader>
                    <TableBody>{renderDesktopContent()}</TableBody>
                </Table>
            </div>

            {/* Mobile Card View */}
            <div className="md:hidden">
                {renderMobileContent()}
            </div>
        </div>
    );
}
