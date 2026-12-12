import { useFormContext, useFieldArray } from "react-hook-form";
import {Card, CardContent, CardDescription, CardHeader, CardTitle,} from "@/components/ui/card.tsx";
import {Input} from "@/components/ui/input.tsx";
import {Button} from "@/components/ui/button.tsx";
import {HiPlus, HiTrash} from "react-icons/hi2";

export default function HeroCodeCard() {
    const { control, register } = useFormContext();
    const { fields, append, remove } = useFieldArray({
        control,
        name: "hero_image_codes",
    });

    const handleAddCode = () => {
        append({ value: "" });
    };

    return (
        <Card className="bg-admin-card/50 border-admin-border/50 text-foreground shadow-lg">
            <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                    <CardTitle className="font-heading">
                        Hero Code Animation
                    </CardTitle>
                    <CardDescription>
                        Lines of code displayed on home page.
                    </CardDescription>
                </div>
                <Button
                    type="button"
                    size="sm"
                    variant="secondary"
                    onClick={handleAddCode}
                    className="w-full sm:w-auto"
                >
                    <HiPlus className="w-4 h-4 mr-2" /> Add Line
                </Button>
            </CardHeader>
            <CardContent className="space-y-2">
                {fields.map((field, idx) => (
                    <div key={field.id} className="flex gap-3 items-center">
                        <span className="text-muted-foreground font-mono text-xs w-6 text-right">
                            {idx + 1}
                        </span>
                        {/* Input for code */}
                        <Input
                            {...register(`hero_image_codes.${idx}.value` as const)}
                            className="font-mono text-sm"
                            placeholder="const code = 'hero';"
                        />
                        <Button
                            type="button"
                            size="icon"
                            variant="ghost"
                            onClick={() => remove(idx)}
                            className="text-destructive hover:text-destructive hover:bg-destructive/10"
                            aria-label="Remove code line"
                        >
                            <HiTrash className="w-4 h-4" />
                        </Button>
                    </div>
                ))}
                {fields.length === 0 && (
                    <div className="flex flex-col items-center justify-center text-center py-8 px-4 text-muted-foreground border border-dashed border-border/50 rounded-xl bg-card/40 space-y-2">
                        <p className="text-sm">No hero code animation lines added yet.</p>
                        <p className="text-xs text-muted-foreground/80">Click "Add Line" above to configure the code animation on the homepage.</p>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
