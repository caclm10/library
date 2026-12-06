import { Head, Link } from "@inertiajs/react";
import {
    BookOpen,
    Plus,
    Search,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";
import { useState } from "react";

import AppLayout from "../../layouts/app-layout";
import BookCard from "../../components/book-card";
import Select from "../../components/select";
import type { Book, BookStatus, LibraryCategory } from "../../types/book";

interface Props {
    books: Book[];
    category: LibraryCategory;
}

type Sort = "newest" | "oldest" | "title_asc" | "title_desc";

const PAGE_SIZE = 12;

const categories = {
    all: {
        title: "All Books",
        description: "Browse and manage your personal library.",
        emptyTitle: "Your library is empty",
        emptyDescription: "Add your first book to start building your library.",
    },
    favorites: {
        title: "Favorites",
        description: "Keep your favorite books in one place.",
        emptyTitle: "No favorite books yet",
        emptyDescription: "Mark a book as favorite to see it here.",
    },
    reading: {
        title: "Reading",
        description: "Keep track of the books you are currently reading.",
        emptyTitle: "No books in progress",
        emptyDescription: "Start reading a book to see it here.",
    },
    to_read: {
        title: "To Read",
        description: "Discover the books waiting to be read.",
        emptyTitle: "No books to read",
        emptyDescription: "Add books to your reading list.",
    },
    completed: {
        title: "Completed",
        description: "Revisit the books you have finished reading.",
        emptyTitle: "No completed books yet",
        emptyDescription: "Finish reading a book to see it here.",
    },
} satisfies Record<
    LibraryCategory,
    {
        title: string;
        description: string;
        emptyTitle: string;
        emptyDescription: string;
    }
>;

export default function Index(props: Props) {
    return <LibraryIndex key={props.category} {...props} />;
}

function LibraryIndex({ books, category }: Props) {
    const config = categories[category];

    const showStatusFilter = category === "all" || category === "favorites";

    const [search, setSearch] = useState("");
    const [status, setStatus] = useState<BookStatus | "all">("all");
    const [sort, setSort] = useState<Sort>("newest");
    const [page, setPage] = useState(1);

    const keyword = search.trim().toLowerCase();

    const filteredBooks = books
        .filter((book) => {
            const matchesSearch =
                book.title.toLowerCase().includes(keyword) ||
                book.author.toLowerCase().includes(keyword) ||
                (book.isbn ?? "").toLowerCase().includes(keyword);

            const matchesStatus =
                !showStatusFilter || status === "all" || book.status === status;

            return matchesSearch && matchesStatus;
        })
        .sort((a, b) => {
            switch (sort) {
                case "title_asc":
                    return a.title.localeCompare(b.title);

                case "title_desc":
                    return b.title.localeCompare(a.title);

                case "oldest":
                    return (
                        new Date(a.created_at).getTime() -
                        new Date(b.created_at).getTime()
                    );

                default:
                    return (
                        new Date(b.created_at).getTime() -
                        new Date(a.created_at).getTime()
                    );
            }
        });

    const totalPages = Math.max(1, Math.ceil(filteredBooks.length / PAGE_SIZE));

    const currentPage = Math.min(page, totalPages);

    const visibleBooks = filteredBooks.slice(
        (currentPage - 1) * PAGE_SIZE,
        currentPage * PAGE_SIZE,
    );

    return (
        <AppLayout title={config.title}>
            <Head title={config.title} />

            <div className="flex flex-col gap-4 md:gap-6">
                {/* Page heading */}
                <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 flex-col gap-1">
                        <h1 className="text-xl font-semibold tracking-tight md:text-2xl">
                            {config.title}
                        </h1>

                        <p className="text-sm text-muted-foreground">
                            {config.description}
                        </p>
                    </div>
                    <Link
                        href="/books/create"
                        className="inline-flex h-9 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 md:px-4"
                    >
                        <Plus className="size-4 shrink-0" />
                        Add Book
                    </Link>
                </div>

                {/* Toolbar */}
                <div className="flex flex-wrap items-center gap-3">
                    <div className="relative w-full sm:w-auto sm:min-w-48 sm:flex-1">
                        <Search
                            size={16}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                        />

                        <input
                            type="search"
                            placeholder="Search books..."
                            aria-label="Search books"
                            value={search}
                            onChange={(event) => {
                                setSearch(event.target.value);
                                setPage(1);
                            }}
                            className="h-9 w-full rounded-lg border border-border bg-card pl-9 pr-3 text-sm outline-none focus:border-ring"
                        />
                    </div>

                    {showStatusFilter && (
                        <Select
                            aria-label="Filter by status"
                            value={status}
                            onChange={(event) => {
                                setStatus(
                                    event.target.value as BookStatus | "all",
                                );
                                setPage(1);
                            }}
                        >
                            <option value="all">All Statuses</option>
                            <option value="to_read">To Read</option>
                            <option value="reading">Reading</option>
                            <option value="completed">Completed</option>
                        </Select>
                    )}

                    <Select
                        aria-label="Sort books"
                        value={sort}
                        onChange={(event) => {
                            setSort(event.target.value as Sort);
                            setPage(1);
                        }}
                    >
                        <option value="newest">Newest First</option>
                        <option value="oldest">Oldest First</option>
                        <option value="title_asc">Title A–Z</option>
                        <option value="title_desc">Title Z–A</option>
                    </Select>
                </div>

                {/* Book count */}
                <p className="text-sm text-muted-foreground">
                    {filteredBooks.length}{" "}
                    {filteredBooks.length === 1 ? "book" : "books"}
                </p>

                {/* Book collection */}
                {visibleBooks.length > 0 ? (
                    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-4 2xl:grid-cols-5">
                        {visibleBooks.map((book) => (
                            <BookCard key={book.id} book={book} />
                        ))}
                    </div>
                ) : (
                    <div className="flex min-h-80 flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-border bg-card p-8 text-center">
                        <div className="rounded-full bg-muted p-4">
                            <BookOpen
                                size={28}
                                strokeWidth={1.5}
                                className="text-muted-foreground"
                            />
                        </div>

                        <div className="flex flex-col gap-1">
                            <h2 className="font-medium text-foreground">
                                {books.length === 0
                                    ? config.emptyTitle
                                    : "No books found"}
                            </h2>

                            <p className="text-sm text-muted-foreground">
                                {books.length === 0
                                    ? config.emptyDescription
                                    : "Try adjusting your search or filters."}
                            </p>
                        </div>
                    </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                            Page {currentPage} of {totalPages}
                        </span>

                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                aria-label="Previous page"
                                disabled={currentPage === 1}
                                onClick={() => setPage(currentPage - 1)}
                                className="rounded-lg border border-border p-2 disabled:opacity-40"
                            >
                                <ChevronLeft size={16} />
                            </button>

                            <button
                                type="button"
                                aria-label="Next page"
                                disabled={currentPage === totalPages}
                                onClick={() => setPage(currentPage + 1)}
                                className="rounded-lg border border-border p-2 disabled:opacity-40"
                            >
                                <ChevronRight size={16} />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
