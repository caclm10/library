import { BookOpen, Heart, Pencil } from "lucide-react";
import { useEffect, useState } from "react";

import { bookStatusLabels, getProgress, type BookFormData } from "./types";

type Props = {
    data: BookFormData;
    existingCover?: string | null;
    onEdit: (step: number) => void;
};

export default function Review({ data, existingCover, onEdit }: Props) {
    const progress = getProgress(data);

    const [coverPreview, setCoverPreview] = useState<string | null>(null);

    const details = [
        ["Total Pages", data.total_pages],
        ["Current Page", data.current_page],
        ["Status", bookStatusLabels[data.status]],
        ["Favorite", data.is_favorite ? "Yes" : "No"],
    ];

    const coverUrl =
        coverPreview ??
        (!data.remove_cover && existingCover
            ? `/storage/${existingCover}`
            : null);

    useEffect(() => {
        if (!data.cover) {
            setCoverPreview(null);
            return;
        }

        const url = URL.createObjectURL(data.cover);

        setCoverPreview(url);

        return () => URL.revokeObjectURL(url);
    }, [data.cover]);

    return (
        <div className="flex flex-col gap-5">
            <div className="flex items-center gap-4">
                <div className="flex aspect-[2/3] w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-muted">
                    {coverUrl ? (
                        <img
                            src={coverUrl}
                            alt="Book cover"
                            className="h-full w-full object-cover"
                        />
                    ) : (
                        <BookOpen className="size-8 text-muted-foreground" />
                    )}
                </div>

                <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <h3 className="wrap-break-word font-semibold text-foreground">
                        {data.title}
                    </h3>

                    <p className="text-sm text-muted-foreground">{data.author}</p>

                    <p className="text-xs text-muted-foreground">
                        {data.isbn ? `ISBN: ${data.isbn}` : "No ISBN provided"}
                    </p>

                    {existingCover && (
                        <p className="text-xs text-muted-foreground">
                            {data.remove_cover
                                ? "Cover will be removed"
                                : data.cover
                                  ? "Cover will be replaced"
                                  : "Original cover retained"}
                        </p>
                    )}
                </div>

                {data.is_favorite && (
                    <Heart className="size-5 shrink-0 fill-red-500 text-red-500" />
                )}
            </div>

            <section className="flex flex-col gap-3 border-t border-border pt-4">
                <div className="flex items-center justify-between">
                    <h4 className="text-sm font-semibold">Book Information</h4>

                    <button
                        type="button"
                        onClick={() => onEdit(0)}
                        className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-muted-foreground hover:bg-muted"
                    >
                        <Pencil className="size-3" />
                        Edit
                    </button>
                </div>

                <div className="flex flex-col gap-1">
                    <span className="text-xs text-muted-foreground">Description</span>

                    <p className="wrap-break-word whitespace-pre-wrap text-sm text-foreground">
                        {data.description || "No description provided."}
                    </p>
                </div>
            </section>

            <section className="flex flex-col gap-3 border-t border-border pt-4">
                <div className="flex items-center justify-between">
                    <h4 className="text-sm font-semibold">Reading Details</h4>

                    <button
                        type="button"
                        onClick={() => onEdit(1)}
                        className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-muted-foreground hover:bg-muted"
                    >
                        <Pencil className="size-3" />
                        Edit
                    </button>
                </div>

                <dl className="divide-y divide-border">
                    {details.map(([label, value]) => (
                        <div
                            key={label}
                            className="flex items-center justify-between gap-3 py-2.5 text-sm"
                        >
                            <dt className="text-muted-foreground">{label}</dt>

                            <dd className="font-medium text-foreground">
                                {value}
                            </dd>
                        </div>
                    ))}
                </dl>

                <div className="flex flex-col gap-2">
                    <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">Reading Progress</span>

                        <span className="font-medium">{progress}%</span>
                    </div>

                    <div className="h-1.5 overflow-hidden rounded-full bg-border">
                        <div
                            className="h-full rounded-full bg-primary"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>
            </section>
        </div>
    );
}
