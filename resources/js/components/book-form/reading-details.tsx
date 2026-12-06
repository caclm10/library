import { Heart } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Input from "../input";
import type { BookStatus } from "../../types/book";
import { getProgress, type BookFormProps } from "./types";

const statuses: {
    value: BookStatus;
    label: string;
    description: string;
}[] = [
    {
        value: "to_read",
        label: "To Read",
        description: "I haven't started reading this book.",
    },
    {
        value: "reading",
        label: "Reading",
        description: "I'm currently reading this book.",
    },
    {
        value: "completed",
        label: "Completed",
        description: "I've finished reading this book.",
    },
];

export default function ReadingDetails({
    data,
    errors,
    setData,
}: BookFormProps) {
    const progress = getProgress(data);
    const reduceMotion = useReducedMotion();

    function changeStatus(status: BookStatus) {
        setData("status", status);

        if (status === "to_read") {
            setData("current_page", 0);
        }

        if (status === "completed" && Number(data.total_pages) > 0) {
            setData("current_page", Number(data.total_pages));
        }
    }

    function changeTotalPages(value: string) {
        const total = value === "" ? "" : Number(value);

        setData("total_pages", total);

        if (data.status === "completed") {
            setData("current_page", total === "" ? 0 : total);
        }
    }

    function changeCurrentPage(value: string) {
        const current = value === "" ? "" : Number(value);

        setData("current_page", current);

        if (current === "") return;

        if (current === 0) {
            setData("status", "to_read");
        } else if (
            Number(data.total_pages) > 0 &&
            current === Number(data.total_pages)
        ) {
            setData("status", "completed");
        } else if (current > 0 && current < Number(data.total_pages)) {
            setData("status", "reading");
        }
    }

    return (
        <div className="flex flex-col gap-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input
                    label="Total Pages *"
                    name="total_pages"
                    type="number"
                    min={1}
                    step={1}
                    value={data.total_pages}
                    onChange={(e) => changeTotalPages(e.target.value)}
                    error={errors.total_pages}
                    placeholder="e.g. 320"
                    required
                />

                <Input
                    label="Current Page"
                    name="current_page"
                    type="number"
                    min={0}
                    step={1}
                    max={Number(data.total_pages) || undefined}
                    value={data.current_page}
                    onChange={(e) => changeCurrentPage(e.target.value)}
                    error={errors.current_page}
                />
            </div>

            <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Reading Progress</span>

                    <span className="font-medium text-foreground">
                        {progress}%
                    </span>
                </div>

                <div className="h-1.5 overflow-hidden rounded-full bg-border">
                    <motion.div
                        className="h-full rounded-full bg-primary"
                        initial={false}
                        animate={{ width: `${progress}%` }}
                        transition={{
                            duration: reduceMotion ? 0 : 0.25,
                        }}
                    />
                </div>
            </div>

            <fieldset className="flex flex-col gap-2">
                <legend className="mb-2 text-sm font-medium text-foreground">
                    Reading Status
                </legend>

                {statuses.map((status) => {
                    const selected = data.status === status.value;

                    return (
                        <label
                            key={status.value}
                            className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 transition-colors ${
                                selected
                                    ? "border-ring bg-muted"
                                    : "border-border hover:bg-muted"
                            }`}
                        >
                            <input
                                type="radio"
                                name="status"
                                value={status.value}
                                checked={selected}
                                onChange={() => changeStatus(status.value)}
                                className="size-4 accent-primary"
                            />

                            <div className="flex flex-col gap-1">
                                <span className="text-sm font-medium text-foreground">
                                    {status.label}
                                </span>

                                <span className="text-xs text-muted-foreground">
                                    {status.description}
                                </span>
                            </div>
                        </label>
                    );
                })}

                {errors.status && (
                    <p className="text-xs text-red-600">{errors.status}</p>
                )}
            </fieldset>

            <div className="border-t border-border pt-4">
                <label className="flex cursor-pointer items-center gap-3">
                    <Heart
                        className={`size-5 ${
                            data.is_favorite
                                ? "fill-red-500 text-red-500"
                                : "text-muted-foreground"
                        }`}
                    />

                    <div className="flex flex-1 flex-col gap-1">
                        <span className="text-sm font-medium text-foreground">
                            Add to Favorites
                        </span>

                        <span className="text-xs text-muted-foreground">
                            Mark this book as one of your favorites.
                        </span>
                    </div>

                    <input
                        type="checkbox"
                        checked={data.is_favorite}
                        onChange={(e) =>
                            setData("is_favorite", e.target.checked)
                        }
                        className="size-4 rounded accent-primary"
                    />
                </label>
            </div>
        </div>
    );
}
