import {Button} from "@/components/ui/button.tsx";
import {HiTrash} from "react-icons/hi2";

interface DeleteButtonProps<T> {
    item: T;
    onDelete: (item: T) => void;
    ariaLabel?: string;
}

export default function DeleteButton<T>({item, onDelete, ariaLabel = "Delete item"}: DeleteButtonProps<T>) {
    return (
        <Button
            size="icon"
            variant="ghost"
            onClick={() => onDelete(item)}
            aria-label={ariaLabel}
            className="h-8 w-8 relative before:absolute before:-inset-1.5 text-muted-foreground hover:text-foreground hover:bg-white/10"
        >
            <HiTrash className="w-4 h-4"/>
        </Button>
    );
}
