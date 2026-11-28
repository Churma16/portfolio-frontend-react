import {useState} from "react";
import {Button} from "@/components/ui/button.tsx";
import {HiArrowDown, HiArrowUp, HiPlus,} from "react-icons/hi2";
import {MapPin} from "lucide-react";
import {WorkExperience} from "@/types";
import WorkExperiencesDialog from "@/features/work-experiences/admin/components/WorkExperiencesDialog.tsx";
import {useDeleteWorkExperience, useReorderWorkExperience, useWorkExperiences} from "@/features/work-experiences/hooks/useWorkExperiences.ts";
import DeleteButton from "@/components/common/DeleteButton.tsx";
import EditButton from "@/components/common/EditButton.tsx";
import AdminHeader from "@/components/common/AdminHeader.tsx";
import DataTable, {ColumnDef} from "@/components/common/DataTable.tsx";

export default function WorkExperiencesList() {
    const { data: experiences = [], isLoading, isError, error, refetch } =
        useWorkExperiences();
    const deleteMutation = useDeleteWorkExperience();
    const reorderMutation = useReorderWorkExperience();

    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [experienceToEdit, setExperienceToEdit] =
        useState<WorkExperience | null>(null);

    // --- FUNGSI REORDER ---
    const handleReorder = async (id: number, direction: "up" | "down") => {
        try {
            await reorderMutation.mutateAsync({ id, direction });
        } catch (error) {
            console.error("Gagal mengubah urutan", error);
        }
    };

    const handleEdit = (experience: WorkExperience) => {
        setExperienceToEdit(experience);
        setIsDialogOpen(true);
    };

    const handleCreate = () => {
        setExperienceToEdit(null);
        setIsDialogOpen(true);
    };

    const handleDelete = async (experience: WorkExperience) => {
        if (!confirm("Are you sure you want to delete this experience?")) return;
        try {
            await deleteMutation.mutateAsync(experience.id);
        } catch (error) {
            console.error("Delete error:", error);
        }
    };

    const columns: ColumnDef<WorkExperience>[] = [
        {
            header: "ID",
            headerClassName: "text-muted-foreground w-[50px]",
            cellClassName: "font-mono text-muted-foreground",
            cell: (experience) => `#${experience.id}`,
        },
        {
            header: "Order",
            headerClassName: "text-muted-foreground w-[80px] text-center",
            cellClassName: "text-center",
            cell: (experience, index) => (
                <div className="flex flex-row md:flex-col items-center gap-1">
                    <Button
                        size="icon"
                        variant="ghost"
                        className="h-7 w-7 text-muted-foreground hover:text-foreground hover:bg-white/10 disabled:opacity-30"
                        onClick={() => handleReorder(experience.id, "up")}
                        disabled={index === 0}
                        aria-label="Move work experience up"
                    >
                        <HiArrowUp className="w-3.5 h-3.5" />
                    </Button>
                    <Button
                        size="icon"
                        variant="ghost"
                        className="h-7 w-7 text-muted-foreground hover:text-foreground hover:bg-white/10 disabled:opacity-30"
                        onClick={() => handleReorder(experience.id, "down")}
                        disabled={index === experiences.length - 1}
                        aria-label="Move work experience down"
                    >
                        <HiArrowDown className="w-3.5 h-3.5" />
                    </Button>
                </div>
            ),
        },
        {
            header: "Experience Info",
            headerClassName: "text-muted-foreground",
            cell: (experience) => (
                <div className="flex flex-col gap-1">
                    <div className="font-bold text-foreground">
                        {experience.position}
                    </div>
                    <div className="text-xs text-muted-foreground">
                        {experience.company}
                    </div>
                    <div className="text-xs text-muted-foreground flex items-center">
                        <MapPin className="w-3 h-3 mr-1" /> {experience.location}
                    </div>
                </div>
            ),
        },
        {
            header: "Dates",
            headerClassName: "text-muted-foreground",
            cell: (experience) => (
                <div className="flex flex-col gap-1 text-sm">
                    <span className="text-muted-foreground">
                        {experience.start_date}
                    </span>
                    <span className="text-muted-foreground">
                        {experience.is_current ? (
                            <span className="text-green-400 font-semibold">
                                Present
                            </span>
                        ) : (
                            experience.end_date
                        )}
                    </span>
                </div>
            ),
        },
        {
            header: "Tech Stack",
            headerClassName: "text-muted-foreground",
            cell: (experience) => (
                <div className="flex flex-wrap gap-1.5">
                    {experience.tech_stack?.slice(0, 3).map((stack) => (
                        <span
                            key={stack.id}
                            className="px-2 py-0.5 rounded text-xs font-medium bg-primary/10 text-primary border border-primary/20"
                        >
                            {stack.name}
                        </span>
                    ))}
                    {experience.tech_stack && experience.tech_stack.length > 3 && (
                        <span className="text-xs text-muted-foreground">
                            +{experience.tech_stack.length - 3}
                        </span>
                    )}
                </div>
            ),
        },
        {
            header: "Tags",
            headerClassName: "text-muted-foreground",
            cell: (experience) => (
                <div className="flex flex-wrap gap-1.5">
                    {experience.tags?.map((tag) => (
                        <span
                            key={tag.id}
                            className="px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider bg-white/5 text-muted-foreground border border-white/10"
                        >
                            {tag.name}
                        </span>
                    ))}
                </div>
            ),
        },
        {
            header: "Actions",
            headerClassName: "text-right text-muted-foreground",
            cellClassName: "text-right",
            cell: (experience) => (
                <div className="flex items-center justify-end gap-2">
                    <EditButton<WorkExperience> item={experience} onEdit={handleEdit}/>
                    <DeleteButton<WorkExperience> item={experience} onDelete={handleDelete}/>
                </div>
            ),
        },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4">
                <div>
                    <AdminHeader title={"Work Experiences"} subtitle={"Manage your professional experience history here."}/>
                </div>
                <Button
                    onClick={handleCreate}
                    className="w-full sm:w-auto bg-primary hover:bg-primary-hover text-primary-foreground gap-2"
                >
                    <HiPlus className="w-4 h-4" />
                    Add New Experience
                </Button>
            </div>

            <DataTable
                data={experiences}
                columns={columns}
                isLoading={isLoading}
                isError={isError}
                errorMessage={error?.message || "Failed to load work experiences."}
                onRetry={() => refetch()}
                onCreate={handleCreate}
                dataName="work experiences"
            />
            <WorkExperiencesDialog
                open={isDialogOpen}
                onOpenChange={setIsDialogOpen}
                experienceToEdit={experienceToEdit}
                onSuccess={refetch}
            />
        </div>
    );
}

