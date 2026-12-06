import { motion, useReducedMotion } from "motion/react";
import { BookOpen, Heart, Pencil, Trash2 } from "lucide-react";

import type { Book } from "../../types/book";

type Props = {
    book: Book;
    onFavorite: () => void;
    onEdit: () => void;
    onDelete: () => void;
    favoriteProcessing: boolean;
};

const statuses = {
    to_read: {
        label: "To Read",
        className: "bg-muted text-muted-foreground",
    },
    reading: {
        label: "Reading",
        className: "bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-300",
    },
    completed: {
        label: "Completed",
        className: "bg-green-50 dark:bg-green-950/50 text-green-700",
    },
};

export default function BookInformation({
    book,
    onFavorite,
    onEdit,
    onDelete,
    favoriteProcessing,
}: Props) {
    const reduceMotion = useReducedMotion();
    const status = statuses[book.status];

    return (
        <section className="flex flex-col gap-6 rounded-xl border border-border bg-card p-5 sm:flex-row sm:p-6">
            <div className="flex aspect-[2/3] w-36 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-muted shadow-sm sm:w-44">
                {book.cover ? (
                    <img
                        src={`/storage/${book.cover}`}
                        alt={book.title}
                        className="size-full object-cover"
                    />
                ) : (
                    <BookOpen className="size-12 text-muted-foreground" />
                )}
            </div>

            <div className="flex min-w-0 flex-1 flex-col items-start gap-3">
                <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${status.className}`}
                >
                    {status.label}
                </span>

                <div className="flex flex-col gap-1.5">
                    <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                        {book.title}
                    </h1>

                    <p className="text-sm text-muted-foreground">{book.author}</p>
                </div>

                {book.isbn && (
                    <p className="text-xs text-muted-foreground">
                        ISBN:{" "}
                        <span className="text-foreground">{book.isbn}</span>
                    </p>
                )}

                <div className="flex flex-wrap items-center gap-2 pt-2">
                    <motion.button
                        type="button"
                        onClick={onFavorite}
                        disabled={favoriteProcessing}
                        aria-pressed={book.is_favorite}
                        aria-busy={favoriteProcessing}
                        whileTap={reduceMotion ? undefined : { scale: 0.95 }}
                        className="
                            inline-flex h-9 items-center gap-2
                            rounded-lg border border-border
                            px-3 text-sm font-medium text-foreground
                            transition-colors hover:bg-muted
                            disabled:cursor-wait disabled:opacity-60
                        "
                    >
                        <motion.span
                            key={String(book.is_favorite)}
                            initial={reduceMotion ? false : { scale: 0.75 }}
                            animate={{ scale: 1 }}
                            transition={{
                                type: "spring",
                                stiffness: 400,
                                damping: 15,
                            }}
                            className="inline-flex"
                        >
                            <Heart
                                className={`size-4 transition-colors ${
                                    book.is_favorite
                                        ? "fill-red-500 text-red-500"
                                        : "text-muted-foreground"
                                }`}
                            />
                        </motion.span>

                        {book.is_favorite ? "Favorited" : "Favorite"}
                    </motion.button>

                    <button
                        type="button"
                        onClick={onEdit}
                        className="inline-flex h-9 items-center gap-2 rounded-lg border border-border px-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                    >
                        <Pencil className="size-4" />
                        Edit Book
                    </button>

                    <button
                        type="button"
                        onClick={onDelete}
                        aria-label="Delete book"
                        title="Delete book"
                        className="inline-flex size-9 items-center justify-center rounded-lg border border-border text-red-600 dark:text-red-400 transition-colors hover:border-red-200 hover:bg-red-50 dark:hover:bg-red-950/40"
                    >
                        <Trash2 className="size-4" />
                    </button>
                </div>
            </div>
        </section>
    );
}
