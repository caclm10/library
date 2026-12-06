import { Link } from "@inertiajs/react";
import { motion, useReducedMotion } from "motion/react";

import type { DashboardStatistics } from "../../types/dashboard";

interface Props {
    statistics: DashboardStatistics;
}

export default function ReadingOverview({ statistics }: Props) {
    const reducedMotion = useReducedMotion();

    const total = statistics.total_books;

    const segments = [
        {
            label: "Completed",
            value: statistics.completed,
            color: "bg-green-500",
            href: "/books/completed",
        },
        {
            label: "Reading",
            value: statistics.reading,
            color: "bg-blue-500",
            href: "/books/reading",
        },
        {
            label: "To Read",
            value: statistics.to_read,
            color: "bg-muted-foreground/40",
            href: "/books/to-read",
        },
    ].map((segment) => ({
        ...segment,
        percentage: total > 0 ? (segment.value / total) * 100 : 0,
    }));

    return (
        <section className="flex flex-col gap-5 rounded-xl border border-border bg-card p-5">
            {/* Heading */}
            <div className="flex flex-col gap-1">
                <h2 className="font-semibold">Reading Overview</h2>

                <p className="text-sm text-muted-foreground">
                    Distribution of your book collection.
                </p>
            </div>

            {/* Segmented bar */}
            <div className="flex h-3 overflow-hidden rounded-full bg-secondary">
                {segments.map((segment) =>
                    segment.value > 0 ? (
                        <motion.div
                            key={segment.label}
                            className="h-full"
                            initial={{
                                width: reducedMotion
                                    ? `${segment.percentage}%`
                                    : 0,
                            }}
                            animate={{
                                width: `${segment.percentage}%`,
                            }}
                            transition={{
                                duration: reducedMotion ? 0 : 0.5,
                                ease: "easeOut",
                            }}
                        >
                            <Link
                                href={segment.href}
                                title={`${segment.label}: ${segment.value} books`}
                                aria-label={`${segment.label}: ${segment.value} books`}
                                className={`block h-full w-full transition-opacity hover:opacity-75 ${segment.color}`}
                            />
                        </motion.div>
                    ) : null,
                )}
            </div>

            {/* Legend */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                {segments.map((segment) => (
                    <Link
                        key={segment.label}
                        href={segment.href}
                        className="flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground"
                    >
                        <span
                            className={`size-2.5 shrink-0 rounded-full ${segment.color}`}
                        />

                        <span>{segment.label}</span>

                        <span className="font-medium tabular-nums text-foreground">
                            ({segment.value})
                        </span>
                    </Link>
                ))}
            </div>

            {/* Empty state */}
            {total === 0 && (
                <p className="text-xs text-muted-foreground">
                    Add your first book to start tracking your reading journey.
                </p>
            )}
        </section>
    );
}
