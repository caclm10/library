import { router } from "@inertiajs/react";
import { LoaderCircle, Trash2 } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import type { Book } from "../../types/book";

type Props = {
    book: Book;
    open: boolean;
    onClose: () => void;
};

export default function DeleteDialog({ book, open, onClose }: Props) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const cancelRef = useRef<HTMLButtonElement>(null);

    const [processing, setProcessing] = useState(false);

    const reduceMotion = useReducedMotion();

    useEffect(() => {
        const dialog = dialogRef.current;

        if (!dialog) return;

        if (open && !dialog.open) {
            dialog.showModal();
            cancelRef.current?.focus();
        } else if (!open && dialog.open) {
            dialog.close();
        }
    }, [open]);

    function close() {
        if (processing) return;

        onClose();
    }

    function destroy() {
        if (processing) return;

        router.delete(`/books/${book.id}`, {
            onStart: () => setProcessing(true),
            onSuccess: () => onClose(),
            onFinish: () => setProcessing(false),
        });
    }

    return (
        <dialog
            ref={dialogRef}
            role="alertdialog"
            aria-labelledby="delete-dialog-title"
            aria-describedby="delete-dialog-description"
            aria-busy={processing}
            onCancel={(event) => {
                event.preventDefault();
                close();
            }}
            className="
                fixed inset-0 m-auto
                w-[calc(100%-2rem)] max-w-md
                overflow-visible border-none
                bg-transparent p-0
                backdrop:bg-black/50
                backdrop:backdrop-blur-[2px]
            "
        >
            {open && (
                <motion.div
                    initial={
                        reduceMotion
                            ? false
                            : {
                                  opacity: 0,
                                  scale: 0.95,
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
                    className="
                        flex flex-col gap-4 p-6
                        rounded-2xl border border-border
                        bg-card shadow-xl
                    "
                >
                    <div className="flex size-11 items-center justify-center rounded-full bg-red-50 dark:bg-red-950/50 text-red-600 dark:text-red-400">
                        <Trash2 className="size-5" />
                    </div>

                    <div className="flex flex-col gap-2">
                        <h2
                            id="delete-dialog-title"
                            className="text-lg font-semibold text-foreground"
                        >
                            Delete book?
                        </h2>

                        <div
                            id="delete-dialog-description"
                            className="flex flex-col gap-2 text-sm leading-relaxed text-muted-foreground"
                        >
                            <p>
                                Are you sure you want to delete{" "}
                                <strong className="font-medium text-foreground">
                                    {book.title}
                                </strong>{" "}
                                from your library?
                            </p>

                            <p>
                                Your reading progress and book cover will also
                                be permanently deleted. This action cannot be
                                undone.
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-2">
                        <button
                            ref={cancelRef}
                            type="button"
                            disabled={processing}
                            onClick={close}
                            className="
                                inline-flex h-9 items-center
                                justify-center rounded-lg
                                border border-border px-4
                                text-sm font-medium text-foreground
                                transition-colors hover:bg-muted
                                disabled:opacity-50
                            "
                        >
                            Cancel
                        </button>

                        <button
                            type="button"
                            disabled={processing}
                            onClick={destroy}
                            className="
                                inline-flex h-9 items-center
                                justify-center gap-2 rounded-lg
                                bg-red-600 px-4 text-sm
                                font-medium text-white
                                transition-colors hover:bg-red-700
                                disabled:opacity-50
                            "
                        >
                            {processing ? (
                                <>
                                    <LoaderCircle className="size-4 animate-spin" />
                                    Deleting...
                                </>
                            ) : (
                                "Delete Book"
                            )}
                        </button>
                    </div>
                </motion.div>
            )}
        </dialog>
    );
}
