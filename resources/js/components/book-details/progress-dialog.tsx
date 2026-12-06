import { useEffect, useRef } from "react";
import { useForm } from "@inertiajs/react";
import { X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import Button from "../button";
import Input from "../input";

import type { Book } from "../../types/book";

type Props = {
    book: Book;
    open: boolean;
    onClose: () => void;
    returnTo?: "dashboard" | "details";
};

export default function ProgressDialog({
    book,
    open,
    onClose,
    returnTo = "details",
}: Props) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const reduceMotion = useReducedMotion();

    const { data, setData, patch, processing, errors, clearErrors } = useForm({
        current_page: book.current_page,
        return_to: returnTo,
    });

    useEffect(() => {
        const dialog = dialogRef.current;

        if (!dialog) return;

        if (open && !dialog.open) {
            setData({
                current_page: book.current_page,
                return_to: returnTo,
            });

            clearErrors();
            dialog.showModal();
        } else if (!open && dialog.open) {
            dialog.close();
        }
    }, [open, book.current_page, returnTo]);

    const currentPage = data.current_page;

    const progress =
        book.total_pages > 0
            ? Math.min(
                  100,
                  Math.max(
                      0,
                      Math.round((currentPage / book.total_pages) * 100),
                  ),
              )
            : 0;

    const status =
        currentPage === 0
            ? "To Read"
            : currentPage === book.total_pages
              ? "Completed"
              : "Reading";

    const valid =
        Number.isInteger(currentPage) &&
        currentPage >= 0 &&
        currentPage <= book.total_pages;

    function submit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!valid || processing) return;

        patch(`/books/${book.id}/progress`, {
            preserveScroll: true,
            onSuccess: () => onClose(),
        });
    }

    function close() {
        if (!processing) {
            onClose();
        }
    }

    return (
        <dialog
            ref={dialogRef}
            onCancel={(event) => {
                event.preventDefault();
                close();
            }}
            onClick={(event) => {
                if (event.target === event.currentTarget) {
                    close();
                }
            }}
            aria-labelledby="progress-dialog-title"
            className="
                fixed inset-0 m-auto
                w-[calc(100%-2rem)] max-w-sm
                overflow-visible rounded-xl
                bg-transparent p-0
                backdrop:bg-black/40
                backdrop:backdrop-blur-sm
            "
        >
            {open && (
                <motion.form
                    onSubmit={submit}
                    initial={
                        reduceMotion
                            ? false
                            : {
                                  opacity: 0,
                                  scale: 0.97,
                                  y: 8,
                              }
                    }
                    animate={{
                        opacity: 1,
                        scale: 1,
                        y: 0,
                    }}
                    transition={{
                        duration: reduceMotion ? 0 : 0.2,
                        ease: "easeOut",
                    }}
                    className="flex flex-col gap-5 rounded-xl border border-border bg-card p-6 shadow-xl"
                >
                    {/* Header */}
                    <div className="flex items-start justify-between gap-4">
                        <div className="flex flex-col gap-1">
                            <h2
                                id="progress-dialog-title"
                                className="text-lg font-semibold text-foreground"
                            >
                                Update Progress
                            </h2>

                            <p className="text-sm text-muted-foreground">
                                How far have you read?
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={close}
                            disabled={processing}
                            aria-label="Close dialog"
                            className="flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                        >
                            <X className="size-4" />
                        </button>
                    </div>

                    {/* Current page */}
                    <div className="flex flex-col gap-3">
                        <div className="flex items-end gap-3">
                            <div className="min-w-0 flex-1">
                                <Input
                                    label="Current Page"
                                    name="current_page"
                                    type="number"
                                    min={0}
                                    max={book.total_pages}
                                    step={1}
                                    value={currentPage}
                                    error={errors.current_page}
                                    disabled={processing}
                                    required
                                    onChange={(event) =>
                                        setData(
                                            "current_page",
                                            event.target.valueAsNumber,
                                        )
                                    }
                                />
                            </div>

                            <span className="pb-2.5 text-sm text-muted-foreground">
                                / {book.total_pages}
                            </span>
                        </div>

                        <input
                            type="range"
                            min={0}
                            max={book.total_pages}
                            step={1}
                            value={
                                Number.isFinite(currentPage) ? currentPage : 0
                            }
                            disabled={processing}
                            aria-label="Current reading page"
                            onChange={(event) =>
                                setData(
                                    "current_page",
                                    Number(event.target.value),
                                )
                            }
                            className="h-2 w-full cursor-pointer accent-primary"
                        />
                    </div>

                    {/* Progress preview */}
                    <div className="flex flex-col gap-3">
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">
                                Reading progress
                            </span>

                            <span className="text-sm font-semibold tabular-nums text-foreground">
                                {Number.isFinite(progress) ? progress : 0}%
                            </span>
                        </div>

                        <div className="h-2 overflow-hidden rounded-full bg-muted">
                            <motion.div
                                animate={{
                                    width: `${
                                        Number.isFinite(progress) ? progress : 0
                                    }%`,
                                }}
                                transition={{
                                    duration: reduceMotion ? 0 : 0.2,
                                }}
                                className={`h-full rounded-full ${
                                    currentPage === book.total_pages
                                        ? "bg-green-600"
                                        : "bg-primary"
                                }`}
                            />
                        </div>

                        <span
                            className={`w-fit rounded-full px-2.5 py-1 text-xs font-medium ${
                                currentPage === 0
                                    ? "bg-muted text-muted-foreground"
                                    : currentPage === book.total_pages
                                      ? "bg-green-50 dark:bg-green-950/50 text-green-700"
                                      : "bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-300"
                            }`}
                        >
                            {status}
                        </span>
                    </div>

                    {/* Footer */}
                    <div className="flex justify-end gap-2 border-t border-border pt-4">
                        <button
                            type="button"
                            onClick={close}
                            disabled={processing}
                            className="inline-flex h-10 items-center justify-center rounded-lg border border-border px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                        >
                            Cancel
                        </button>

                        <Button
                            type="submit"
                            processing={processing}
                            processingText="Saving..."
                            disabled={!valid || processing}
                        >
                            Save Progress
                        </Button>
                    </div>
                </motion.form>
            )}
        </dialog>
    );
}
