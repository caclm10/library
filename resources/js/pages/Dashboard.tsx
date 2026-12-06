import { useState } from "react";
import { Head, Link, usePage } from "@inertiajs/react";
import { LibraryBig, BookOpen, CircleCheck, Clock, Plus } from "lucide-react";

import AppLayout from "../layouts/app-layout";

import StatCard from "../components/dashboard/stat-card";
import ReadingOverview from "../components/dashboard/reading-overview";
import ContinueReading from "../components/dashboard/continue-reading";
import RecentlyAdded from "../components/dashboard/recently-added";

import type { DashboardProps } from "../types/dashboard";
import type { SharedProps } from "../types";

export default function Dashboard({
    statistics,
    books,
    continue_reading,
    recently_added,
}: DashboardProps) {
    const { auth } = usePage<SharedProps>().props;

    const [query, setQuery] = useState("");

    const keyword = query.trim().toLowerCase();
    const searching = keyword.length > 0;

    const filteredBooks = books.filter((book) =>
        `${book.title} ${book.author} ${book.isbn ?? ""}`
            .toLowerCase()
            .includes(keyword),
    );

    const stats = [
        {
            title: "Total Books",
            value: statistics.total_books,
            description: "Books in your library",
            icon: LibraryBig,
            href: "/books",
        },
        {
            title: "Currently Reading",
            value: statistics.reading,
            description: "Books in progress",
            icon: BookOpen,
            href: "/books/reading",
        },
        {
            title: "Completed",
            value: statistics.completed,
            description: "Books you've finished",
            icon: CircleCheck,
            href: "/books/completed",
        },
        {
            title: "To Read",
            value: statistics.to_read,
            description: "On your reading list",
            icon: Clock,
            href: "/books/to-read",
        },
    ];

    return (
        <AppLayout title="Overview" onSearch={setQuery}>
            <Head title="Dashboard" />

            {/* Page heading */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Overview
                    </h1>

                    <p className="text-sm text-muted-foreground">
                        Welcome back, {auth.user?.name}. Here's your reading
                        overview.
                    </p>
                </div>

                <Link
                    href="/books/create"
                    className="inline-flex h-9 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
                >
                    <Plus className="size-4" />
                    Add Book
                </Link>
            </div>

            {!searching && (
                <>
                    {/* Statistics */}
                    <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                        {stats.map((stat) => (
                            <StatCard key={stat.href} {...stat} />
                        ))}
                    </section>

                    {/* Reading overview */}
                    <ReadingOverview statistics={statistics} />

                    {/* Continue reading */}
                    <ContinueReading books={continue_reading} />
                </>
            )}

            {/* Recently added / Search results */}
            <RecentlyAdded
                books={searching ? filteredBooks : recently_added}
                searching={searching}
            />
        </AppLayout>
    );
}
