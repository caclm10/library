import { Link } from "@inertiajs/react";
import { ArrowRight, BookOpen, Plus } from "lucide-react";

import BookCard from "../book-card";
import type { Book } from "../../types/book";

interface Props {
    books: Book[];
    searching?: boolean;
}

export default function RecentlyAdded({ books, searching = false }: Props) {
    return (
        <section className="flex flex-col gap-4">
            {/* Heading */}
            <div className="flex items-center justify-between gap-3">
                <h2 className="font-semibold">
                    {searching ? "Search Results" : "Recently Added"}
                </h2>

                <Link
                    href="/books"
                    className="flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                >
                    View library
                    <ArrowRight className="size-3" />
                </Link>
            </div>

            {/* Book collection */}
            {books.length > 0 ? (
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
                    {books.map((book) => (
                        <BookCard key={book.id} book={book} />
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-border bg-card p-8 text-center">
                    <div className="rounded-full bg-secondary p-3">
                        <BookOpen
                            className="size-6 text-muted-foreground"
                            strokeWidth={1.5}
                        />
                    </div>

                    <div className="flex flex-col gap-1">
                        <h3 className="text-sm font-medium">
                            {searching
                                ? "No books found"
                                : "Your library is empty"}
                        </h3>

                        <p className="text-xs text-muted-foreground">
                            {searching
                                ? "Try searching with a different keyword."
                                : "Add your first book to start building your library."}
                        </p>
                    </div>

                    {!searching && (
                        <Link
                            href="/books/create"
                            className="inline-flex h-8 items-center gap-2 rounded-lg bg-primary px-3 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                        >
                            <Plus className="size-3.5" />
                            Add Book
                        </Link>
                    )}
                </div>
            )}
        </section>
    );
}
