import { BookOpen } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import type { Book } from "../../types/book";

type Props = {
    book: Book;
    onUpdate: () => void;
};

export default function ReadingProgress({ book, onUpdate }: Props) {
    const reduceMotion = useReducedMotion();

    const progress =
        book.total_pages > 0
            ? Math.min(
                  100,
                  Math.max(
                      0,
                      Math.round((book.current_page / book.total_pages) * 100),
                  ),
              )
            : 0;

    const remaining = Math.max(0, book.total_pages - book.current_page);

    const stats = [
        {
            label: "Total Pages",
            value: book.total_pages,
        },
        {
            label: "Pages Read",
            value: book.current_page,
        },
        {
            label: "Remaining",
            value: remaining,
        },
    ];

    return (
        <section className="flex flex-col gap-5 rounded-xl border border-border bg-card p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-base font-semibold text-foreground">
                    Reading Progress
                </h2>

                <button
                    type="button"
                    onClick={onUpdate}
                    className="inline-flex h-9 items-center gap-2 rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                    <BookOpen className="size-4" />
                    Update Progress
                </button>
            </div>

            <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                        Your progress
                    </span>

                    <span className="text-sm font-semibold tabular-nums text-foreground">
                        {progress}%
                    </span>
                </div>

                <div
                    role="progressbar"
                    aria-label="Reading progress"
                    aria-valuenow={progress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="h-2 overflow-hidden rounded-full bg-muted"
                >
                    <motion.div
                        initial={{
                            width: reduceMotion ? `${progress}%` : 0,
                        }}
                        animate={{ width: `${progress}%` }}
                        transition={{
                            duration: reduceMotion ? 0 : 0.5,
                            ease: "easeOut",
                        }}
                        className={`h-full rounded-full ${
                            progress === 100 ? "bg-green-600" : "bg-primary"
                        }`}
                    />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-1 text-xs text-muted-foreground">
                    <span>
                        {book.current_page} of {book.total_pages} pages
                    </span>

                    <span>{remaining} pages remaining</span>
                </div>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-border pt-5">
                {stats.map((stat) => (
                    <div key={stat.label} className="flex flex-col gap-1">
                        <span className="text-xs text-muted-foreground">
                            {stat.label}
                        </span>

                        <span className="text-xl font-semibold tabular-nums text-foreground">
                            {stat.value}
                        </span>
                    </div>
                ))}
            </div>
        </section>
    );
}
