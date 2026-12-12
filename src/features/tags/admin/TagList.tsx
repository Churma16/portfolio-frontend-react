import {useState} from "react";
import {Button} from "@/components/ui/button.tsx";
import {HiPlus} from "react-icons/hi2";
import {Tag} from "@/types";
import TagDialog from "./components/TagDialog.tsx";
import {useTags, useDeleteTag} from "@/features/tags/hooks/useTags.ts";
import EditButton from "@/components/common/EditButton.tsx";
import DeleteButton from "@/components/common/DeleteButton.tsx";
import AdminHeader from "@/components/common/AdminHeader.tsx";
import DataTable, {ColumnDef} from "@/components/common/DataTable.tsx";

export default function TagList() {
    const { data: tags = [], isLoading, isError, error, refetch } = useTags();
    const deleteTagMutation = useDeleteTag();

    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [tagToEdit, setTagToEdit] = useState<Tag | null>(null);

    const handleEdit = (tag: Tag) => {
        setTagToEdit(tag);
        setIsDialogOpen(true);
    };

    const handleCreate = () => {
        setTagToEdit(null);
        setIsDialogOpen(true);
    };

    const handleDelete = async (tag: Tag) => {
        if (!confirm("Are you sure you want to delete this tag?")) return;
        try {
            await deleteTagMutation.mutateAsync(tag.id);
        } catch (error: unknown) {
            console.error("Delete error:", error);
        }
    };

    // Helper warna (bisa dipindah ke utils)
    const getColorClass = (color: string): string => {
        const map: Record<string, string> = {
            blue: "bg-blue-500/20 text-blue-400 border-blue-500/30",
            green: "bg-green-500/20 text-green-400 border-green-500/30",
            red: "bg-red-500/20 text-red-400 border-red-500/30",
            purple: "bg-purple-500/20 text-purple-400 border-purple-500/30",
            yellow: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
        };
        return map[color] || map.blue;
    };

    const columns: ColumnDef<Tag>[] = [
        {
            header: "Name",
            headerClassName: "text-muted-foreground",
            cell: (tag) => (
                <span
                    className={`px-2 py-0.5 rounded text-xs font-semibold uppercase tracking-wider border ${getColorClass(
                        tag.color ?? "blue"
                    )}`}
                >
                    {tag.name}
                </span>
            ),
        },
        {
            header: "Category",
            headerClassName: "text-muted-foreground",
            cellClassName: "font-medium text-foreground",
            cell: (tag) => tag.name,
        },
        {
            header: "Actions",
            headerClassName: "text-right text-muted-foreground",
            cellClassName: "text-right",
            cell: (tag) => (
                <div className="flex items-center justify-end gap-2">
                    <EditButton<Tag> item={tag} onEdit={handleEdit}/>
                    <DeleteButton<Tag> item={tag} onDelete={handleDelete}/>
                </div>
            ),
        },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4">
                <div>
                    <AdminHeader title={"Tags"} subtitle={"Manage your project tags here."}/>
                </div>
                <Button
                    onClick={handleCreate}
                    className="w-full sm:w-auto bg-primary hover:bg-primary-hover text-primary-foreground gap-2"
                >
                    <HiPlus className="w-4 h-4" />
                    Add New Tag
                </Button>
            </div>

            <DataTable
                data={tags}
                columns={columns}
                isLoading={isLoading}
                isError={isError}
                errorMessage={error?.message || "Failed to load tags."}
                onRetry={() => refetch()}
                onCreate={handleCreate}
                dataName="tags"
            />
            <TagDialog
                open={isDialogOpen}
                onOpenChange={setIsDialogOpen}
                dataToEdit={tagToEdit}
                onSuccess={refetch}
            />
        </div>
    );
}
