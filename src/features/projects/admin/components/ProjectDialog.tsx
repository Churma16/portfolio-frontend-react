import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog.tsx";
import {Button} from "@/components/ui/button.tsx";
import {Input} from "@/components/ui/input.tsx";
import {Textarea} from "@/components/ui/textarea.tsx";
import {Label} from "@/components/ui/label.tsx";
import {CgSpinner} from "react-icons/cg";
import {Project} from "@/types";
import TechIcon from "../../../../components/common/TechIcon.tsx";
import {useTechStacks} from "@/features/tech-stacks/hooks/useTechStacks.ts";
import {useTags} from "@/features/tags/hooks/useTags.ts";
import {useCategories} from "@/features/categories/hooks/useCategories.ts";
import {useProjectForm} from "@/features/projects/hooks/useProjectForm.ts";

interface ProjectDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    projectToEdit?: Project | null;
    onSuccess: () => void;
}

export default function ProjectDialog({
                                          open,
                                          onOpenChange,
                                          projectToEdit,
                                          onSuccess,
                                      }: ProjectDialogProps) {
    // Use custom hooks for master data
    const {data: availableStacks = []} = useTechStacks();
    const {data: availableTags = []} = useTags();
    const {data: availableCategories = []} = useCategories();

    const {
        formData,
        handleInputChange,
        thumbnailPreview,
        handleThumbnailChange,
        selectedStackIds,
        toggleStack,
        selectedTagIds,
        toggleTag,
        selectedCategoryId,
        setSelectedCategoryId,
        handleSubmit,
        isSubmitting,
    } = useProjectForm({
        projectToEdit,
        open,
        onSuccess,
        onClose: () => onOpenChange(false),
    });

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
                className="max-w-3xl w-[95vw] bg-admin-card border border-admin-border/50 text-foreground max-h-[92vh] overflow-y-auto p-4 sm:p-6">
                <DialogHeader>
                    <DialogTitle>
                        {projectToEdit ? "Edit Project" : "Add New Project"}
                    </DialogTitle>
                    <DialogDescription className="text-xs sm:text-sm">
                        Fill in the details below. Click on Tech Stacks and Tags
                        to toggle them.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-6 mt-4">
                    {/* Row 1: Title & Thumbnail */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Project Title</Label>
                            <Input
                                value={formData.title}
                                onChange={(e) => handleInputChange("title", e.target.value)}
                                placeholder="E.g. E-Commerce App"
                                className="bg-black/20 border-admin-border/30"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label>Thumbnail Image</Label>
                            <div className="space-y-2">
                                <div
                                    className="relative border-2 border-dashed border-admin-border/20 rounded-lg p-4 text-center hover:border-admin-border/40 transition-colors cursor-pointer group">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleThumbnailChange}
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                    />
                                    {thumbnailPreview ? (
                                        <div className="space-y-2">
                                            <img
                                                src={thumbnailPreview}
                                                alt="Preview"
                                                className="w-full h-32 object-cover rounded"
                                            />
                                            <p className="text-xs text-slate-400">
                                                Click to change
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="py-6 space-y-2">
                                            <p className="text-sm text-slate-400 group-hover:text-slate-300">
                                                Click to upload image
                                            </p>
                                            <p className="text-xs text-slate-500">
                                                PNG, JPG or GIF
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Repo URL (GitHub)</Label>
                            <Input
                                value={formData.repo_url}
                                onChange={(e) => handleInputChange("repo_url", e.target.value)}
                                placeholder="https://github.com/..."
                                className="bg-black/20 border-admin-border/30"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>Live Demo URL</Label>
                            <Input
                                value={formData.demo_url}
                                onChange={(e) => handleInputChange("demo_url", e.target.value)}
                                placeholder="https://..."
                                className="bg-black/20 border-admin-border/30"
                            />
                        </div>

                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                        <Label>Description</Label>
                        <Textarea
                            value={formData.content}
                            onChange={(e) => handleInputChange("content", e.target.value)}
                            placeholder="Tell a story about this project..."
                            className="bg-black/20 border-admin-border/30"
                            rows={4}
                        />
                    </div>

                    {/* --- CATEGORY SELECTOR (Single Selection) --- */}
                    <div className="space-y-3">
                         <Label className="text-primary font-bold uppercase tracking-wider text-xs">
                            Select Category
                        </Label>
                        <div className="flex flex-wrap gap-2 p-3 sm:p-4 rounded-xl bg-background/50 border border-border/40 max-h-36 overflow-y-auto">
                            {availableCategories.length === 0 ? (
                                <p className="text-xs text-muted-foreground italic py-1">
                                    No categories available. Create categories in the admin menu first.
                                </p>
                            ) : (
                                availableCategories.map((category) => {
                                    const isSelected =
                                        selectedCategoryId === category.id;
                                    return (
                                        <button
                                            type="button"
                                            key={category.id}
                                            onClick={() =>
                                                setSelectedCategoryId(category.id)
                                            }
                                            className={`cursor-pointer px-3 py-1.5 rounded-lg border transition-all duration-200 select-none text-left
                                                ${
                                                isSelected
                                                    ? "bg-primary/20 border-primary text-foreground shadow-[0_0_10px_rgba(59,130,246,0.3)]"
                                                    : "bg-muted/30 border-transparent text-muted-foreground hover:bg-muted/60 hover:border-border/50"
                                            }
                                            `}
                                        >
                                            <span className="text-xs font-medium">
                                                {category.name}
                                            </span>
                                        </button>
                                    );
                                })
                            )}
                        </div>
                    </div>

                    {/* --- TOGGLE AREA: TECH STACKS --- */}
                    <div className="space-y-3">
                        <Label className="text-primary font-bold uppercase tracking-wider text-xs">
                            Select Tech Stacks
                        </Label>
                        <div className="flex flex-wrap gap-2 p-3 sm:p-4 rounded-xl bg-background/50 border border-border/40 max-h-48 overflow-y-auto">
                            {availableStacks.length === 0 ? (
                                <p className="text-xs text-muted-foreground italic py-1">
                                    No tech stacks available. Create tech stacks in the admin menu first.
                                </p>
                            ) : (
                                availableStacks.map((stack) => {
                                    const isSelected = selectedStackIds.includes(
                                        stack.id
                                    );
                                    return (
                                        <button
                                            type="button"
                                            key={stack.id}
                                            onClick={() => toggleStack(stack.id)}
                                            className={`cursor-pointer flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all duration-200 select-none text-left
                                                ${
                                                isSelected
                                                    ? "bg-primary/20 border-primary text-foreground shadow-[0_0_10px_rgba(59,130,246,0.3)]"
                                                    : "bg-muted/30 border-transparent text-muted-foreground hover:bg-muted/60 hover:border-border/50"
                                            }
                                            `}
                                        >
                                            <TechIcon
                                                name={stack.name}
                                                icon={stack.icon}
                                                className={`w-3.5 h-3.5 ${
                                                    isSelected
                                                        ? "text-primary"
                                                        : "text-muted-foreground"
                                                }`}
                                            />
                                            <span className="text-xs font-medium">
                                                {stack.name}
                                            </span>
                                        </button>
                                    );
                                })
                            )}
                        </div>
                    </div>

                    {/* --- TOGGLE AREA: TAGS --- */}
                    <div className="space-y-3">
                        <Label className="text-primary font-bold uppercase tracking-wider text-xs">
                            Select Tags
                        </Label>
                        <div className="flex flex-wrap gap-2 p-3 sm:p-4 rounded-xl bg-background/50 border border-border/40 max-h-36 overflow-y-auto">
                            {availableTags.length === 0 ? (
                                <p className="text-xs text-muted-foreground italic py-1">
                                    No tags available. Create tags in the admin menu first.
                                </p>
                            ) : (
                                availableTags.map((tag) => {
                                    const isSelected = selectedTagIds.includes(
                                        tag.id
                                    );
                                    return (
                                        <button
                                            type="button"
                                            key={tag.id}
                                            onClick={() => toggleTag(tag.id)}
                                            className={`cursor-pointer px-3 py-1.5 rounded-full border text-[11px] font-bold uppercase tracking-wide transition-all duration-200 select-none
                                                ${
                                                isSelected
                                                    ? "bg-primary/20 border-primary text-primary-foreground font-semibold"
                                                    : "bg-muted/30 border-transparent text-muted-foreground hover:bg-muted/60"
                                            }
                                            `}
                                        >
                                            #{tag.name}
                                        </button>
                                    );
                                })
                            )}
                        </div>
                    </div>

                    <DialogFooter className="flex flex-col-reverse sm:flex-row gap-2 sm:gap-2 pt-2">
                        <Button
                            type="button"
                            variant="ghost"
                            onClick={() => onOpenChange(false)}
                            className="w-full sm:w-auto"
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            className="w-full sm:w-auto bg-primary hover:bg-primary-hover min-w-[120px]"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (<CgSpinner className="animate-spin mr-2"/>) : null}
                            {projectToEdit
                                ? "Update Project"
                                : "Create Project"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
