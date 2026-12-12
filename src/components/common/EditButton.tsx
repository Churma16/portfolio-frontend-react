import {Button} from "@/components/ui/button.tsx";
import {HiPencil} from "react-icons/hi2";

interface EditButtonProps<T> {
    item: T;
    onEdit: (item: T) => void;
    ariaLabel?: string;
}

export default function EditButton<T>({item, onEdit, ariaLabel = "Edit item"}: EditButtonProps<T>) {
    return (
        <Button
            size="icon"
            variant="ghost"
            onClick={() => onEdit(item)}
            aria-label={ariaLabel}
            className="h-8 w-8 relative before:absolute before:-inset-1.5 text-muted-foreground hover:text-foreground hover:bg-white/10"
        >
            <HiPencil className="w-4 h-4"/>
        </Button>
    );
}
