import { BookOpen, Heart } from "lucide-react";
import { Link } from "@inertiajs/react";

import type { Book, BookStatus } from "../types/book";

interface BookCardProps {
    book: Book;
}

const statuses: Record<BookStatus, string> = {
    to_read: "To Read",
    reading: "Reading",
    completed: "Completed",
};

export default function BookCard({ book }: BookCardProps) {
    const progress =
        book.total_pages > 0
            ? Math.round((book.current_page / book.total_pages) * 100)
            : 0;

    return (
        <Link
            href={`/books/${book.id}`}
            className="
                group block overflow-hidden rounded-xl
                border border-border bg-card
                transition-all duration-200
                hover:border-ring hover:shadow-md
                focus-visible:outline-2
                focus-visible:outline-offset-2
                focus-visible:outline-ring
            "
        >
            <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden bg-muted">
                {book.cover ? (
                    <img
                        src={`/storage/${book.cover}`}
                        alt={book.title}
                        className="
                            size-full object-cover
                            transition-transform duration-300
                            group-hover:scale-105
                        "
                    />
                ) : (
                    <BookOpen
                        size={40}
                        strokeWidth={1.25}
                        className="text-muted-foreground"
                    />
                )}

                {book.is_favorite && (
                    <div className="absolute right-3 top-3 rounded-full bg-card p-2 shadow-sm">
                        <Heart
                            size={16}
                            className="fill-red-500 text-red-500"
                        />
                    </div>
                )}
            </div>

            <div className="flex flex-col gap-2.5 p-3 md:gap-3 md:p-4">
                <div className="flex flex-col gap-1">
                    <h3 className="line-clamp-2 min-h-10 break-words text-sm font-semibold leading-5 text-foreground">
                        {book.title}
                    </h3>

                    <p className="truncate text-xs text-muted-foreground">
                        {book.author}
                    </p>
                </div>

                <div>
                    <span className="rounded-md bg-muted px-2 py-1 text-xs font-medium text-muted-foreground">
                        {statuses[book.status]}
                    </span>
                </div>

                <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-1 text-xs tabular-nums text-muted-foreground">
                        <span>
                            {book.current_page} / {book.total_pages}<span className="hidden sm:inline"> pages</span>
                        </span>

                        <span className="shrink-0">{progress}%</span>
                    </div>

                    <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                        <div
                            className="h-full rounded-full bg-primary transition-all"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>
            </div>
        </Link>
    );
}
