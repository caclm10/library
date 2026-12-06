import { useState } from "react";
import { Link } from "@inertiajs/react";
import { ArrowRight, BookOpen } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import ProgressDialog from "../book-details/progress-dialog";
import type { Book } from "../../types/book";

interface Props {
    books: Book[];
}

export default function ContinueReading({ books }: Props) {
    const reducedMotion = useReducedMotion();

    const [selectedBook, setSelectedBook] = useState<Book | null>(null);
    const [dialogOpen, setDialogOpen] = useState(false);

    function openProgress(book: Book) {
        setSelectedBook(book);
        setDialogOpen(true);
    }

    return (
        <section className="flex flex-col gap-4">
            {/* Heading */}
            <div className="flex items-center justify-between">
                <h2 className="font-semibold">Continue Reading</h2>

                <Link
                    href="/books/reading"
                    className="flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                >
                    View all
                    <ArrowRight className="size-3" />
                </Link>
            </div>

            {/* Book collection */}
            {books.length > 0 ? (
                <div className="flex flex-col divide-y divide-border rounded-xl border border-border bg-card">
                    {books.map((book) => {
                        const progress =
                            book.total_pages > 0
                                ? Math.min(
                                      100,
                                      Math.max(
                                          0,
                                          Math.round(
                                              (book.current_page /
                                                  book.total_pages) *
                                                  100,
                                          ),
                                      ),
                                  )
                                : 0;

                        return (
                            <div
                                key={book.id}
                                className="flex items-center gap-4 p-4"
                            >
                                {/* Cover */}
                                <Link
                                    href={`/books/${book.id}`}
                                    aria-label={`View ${book.title}`}
                                    className="flex aspect-2/3 w-14 shrink-0 items-center justify-center overflow-hidden rounded-md bg-secondary shadow-sm transition-opacity hover:opacity-80"
                                >
                                    {book.cover ? (
                                        <img
                                            src={`/storage/${book.cover}`}
                                            alt={book.title}
                                            className="size-full object-cover"
                                            loading="lazy"
                                        />
                                    ) : (
                                        <BookOpen
                                            className="size-6 text-muted-foreground"
                                            strokeWidth={1.5}
                                        />
                                    )}
                                </Link>

                                {/* Book information */}
                                <div className="flex min-w-0 flex-1 flex-col gap-3">
                                    <div className="flex flex-col gap-1">
                                        <Link
                                            href={`/books/${book.id}`}
                                            className="truncate text-sm font-medium hover:underline"
                                        >
                                            {book.title}
                                        </Link>

                                        <p className="truncate text-xs text-muted-foreground">
                                            {book.author}
                                        </p>
                                    </div>

                                    {/* Reading progress */}
                                    <div className="flex flex-col gap-2">
                                        <div className="flex justify-between gap-2 text-xs tabular-nums text-muted-foreground">
                                            <span>
                                                {book.current_page} of{" "}
                                                {book.total_pages} pages
                                            </span>

                                            <span>{progress}%</span>
                                        </div>

                                        <div
                                            role="progressbar"
                                            aria-label={`Reading progress for ${book.title}`}
                                            aria-valuemin={0}
                                            aria-valuemax={100}
                                            aria-valuenow={progress}
                                            className="h-1.5 overflow-hidden rounded-full bg-secondary"
                                        >
                                            <motion.div
                                                className="h-full rounded-full bg-ring"
                                                initial={{
                                                    width: reducedMotion
                                                        ? `${progress}%`
                                                        : 0,
                                                }}
                                                animate={{
                                                    width: `${progress}%`,
                                                }}
                                                transition={{
                                                    duration: reducedMotion
                                                        ? 0
                                                        : 0.5,
                                                    ease: "easeOut",
                                                }}
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Update button */}
                                <button
                                    type="button"
                                    onClick={() => openProgress(book)}
                                    className="inline-flex h-8 shrink-0 items-center justify-center rounded-lg border border-border px-3 text-xs font-medium transition-colors hover:bg-accent"
                                >
                                    Update
                                </button>
                            </div>
                        );
                    })}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border bg-card p-8 text-center">
                    <div className="rounded-full bg-secondary p-3">
                        <BookOpen
                            className="size-6 text-muted-foreground"
                            strokeWidth={1.5}
                        />
                    </div>

                    <div className="flex flex-col gap-1">
                        <h3 className="text-sm font-medium">
                            No books in progress
                        </h3>

                        <p className="text-xs text-muted-foreground">
                            Start reading a book to continue your journey.
                        </p>
                    </div>

                    <Link
                        href="/books/to-read"
                        className="text-xs font-medium text-primary hover:underline"
                    >
                        Browse your reading list
                    </Link>
                </div>
            )}

            {/* Progress dialog */}
            {selectedBook && (
                <ProgressDialog
                    key={selectedBook.id}
                    book={selectedBook}
                    open={dialogOpen}
                    onClose={() => setDialogOpen(false)}
                    returnTo="dashboard"
                />
            )}
        </section>
    );
}
