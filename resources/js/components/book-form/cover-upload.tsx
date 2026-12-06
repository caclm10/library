import { useEffect, useRef, useState } from "react";
import { BookOpen, Upload, Trash2, Undo2 } from "lucide-react";

type Props = {
    value: File | null;
    existingCover?: string | null;
    removeCover?: boolean;
    error?: string;
    onChange: (file: File | null) => void;
    onRemove?: () => void;
    onRestore?: () => void;
};

export default function CoverUpload({
    value,
    existingCover,
    removeCover = false,
    error,
    onChange,
    onRemove,
    onRestore,
}: Props) {
    const inputRef = useRef<HTMLInputElement>(null);

    const [preview, setPreview] = useState<string | null>(null);
    const [localError, setLocalError] = useState("");
    const [dragging, setDragging] = useState(false);

    useEffect(() => {
        if (!value) {
            setPreview(null);
            return;
        }

        const url = URL.createObjectURL(value);

        setPreview(url);

        return () => URL.revokeObjectURL(url);
    }, [value]);

    const coverUrl =
        preview ??
        (!removeCover && existingCover ? `/storage/${existingCover}` : null);

    const canRestore =
        Boolean(existingCover) && (removeCover || Boolean(value));

    function selectFile(file?: File) {
        if (!file) return;

        const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

        if (!allowedTypes.includes(file.type)) {
            setLocalError("Please select a JPG, PNG or WebP image.");
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            setLocalError("The cover must not exceed 2 MB.");
            return;
        }

        setLocalError("");
        onChange(file);
    }

    function remove() {
        setLocalError("");

        if (onRemove) {
            onRemove();
        } else {
            onChange(null);
        }
    }

    function restore() {
        setLocalError("");
        onRestore?.();
    }

    return (
        <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-foreground">
                Book Cover
            </label>

            <input
                ref={inputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={(event) => {
                    selectFile(event.target.files?.[0]);
                    event.target.value = "";
                }}
            />

            <div
                onDragOver={(event) => {
                    event.preventDefault();
                    setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={(event) => {
                    event.preventDefault();
                    setDragging(false);
                    selectFile(event.dataTransfer.files[0]);
                }}
                className={`
                    flex items-center gap-4 rounded-xl
                    border border-dashed p-4
                    transition-colors
                    ${
                        dragging
                            ? "border-ring bg-muted"
                            : "border-border bg-muted/50"
                    }
                `}
            >
                <div className="flex aspect-[2/3] w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-muted">
                    {coverUrl ? (
                        <img
                            src={coverUrl}
                            alt="Book cover"
                            className="h-full w-full object-cover"
                        />
                    ) : (
                        <BookOpen className="size-7 text-muted-foreground" />
                    )}
                </div>

                <div className="flex min-w-0 flex-col gap-2">
                    <span className="truncate text-sm font-medium text-foreground">
                        {value
                            ? value.name
                            : coverUrl
                              ? "Current cover"
                              : "No cover selected"}
                    </span>

                    <p className="text-xs text-muted-foreground">
                        JPG, PNG or WebP · Max 2 MB
                    </p>

                    <div className="flex flex-wrap gap-2">
                        <button
                            type="button"
                            onClick={() => inputRef.current?.click()}
                            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-xs font-medium text-foreground hover:bg-muted"
                        >
                            <Upload className="size-3.5" />

                            {coverUrl ? "Replace" : "Upload Cover"}
                        </button>

                        {coverUrl && (
                            <button
                                type="button"
                                onClick={remove}
                                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-xs font-medium text-red-600 hover:bg-red-50"
                            >
                                <Trash2 className="size-3.5" />
                                Remove
                            </button>
                        )}

                        {canRestore && (
                            <button
                                type="button"
                                onClick={restore}
                                className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2 text-xs font-medium text-muted-foreground hover:bg-muted"
                            >
                                <Undo2 className="size-3.5" />
                                Restore original
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {(localError || error) && (
                <p className="text-xs text-red-600">{localError || error}</p>
            )}
        </div>
    );
}
