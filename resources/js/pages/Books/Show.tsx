import { Head, Link, router } from "@inertiajs/react";
import { ArrowLeft } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";

import AppLayout from "../../layouts/app-layout";

import BookInformation from "../../components/book-details/book-information";
import ReadingProgress from "../../components/book-details/reading-progress";
import BookDescription from "../../components/book-details/book-description";
import BookMetadata from "../../components/book-details/book-metadata";
import DeleteDialog from "../../components/book-details/delete-dialog";
import ProgressDialog from "../../components/book-details/progress-dialog";

import type { Book } from "../../types/book";

type Props = {
    book: Book;
};

export default function Show({ book }: Props) {
    const [progressOpen, setProgressOpen] = useState(false);
    const [favoriteProcessing, setFavoriteProcessing] = useState(false);
    const [deleteOpen, setDeleteOpen] = useState(false);

    const reduceMotion = useReducedMotion();

    function handleFavorite() {
        if (favoriteProcessing) return;

        router.patch(
            `/books/${book.id}/favorite`,
            {},
            {
                preserveScroll: true,
                onStart: () => setFavoriteProcessing(true),
                onFinish: () => setFavoriteProcessing(false),
            },
        );
    }

    function handleEdit() {
        router.visit(`/books/${book.id}/edit`);
    }

    function handleDelete() {
        setDeleteOpen(true);
    }

    function handleUpdateProgress() {
        setProgressOpen(true);
    }

    return (
        <AppLayout title="Book Details">
            <Head title={book.title} />

            <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                    duration: reduceMotion ? 0 : 0.25,
                    ease: "easeOut",
                }}
                className="mx-auto flex w-full max-w-4xl flex-col gap-5"
            >
                <Link
                    href="/books"
                    className="inline-flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                    <ArrowLeft className="size-4" />
                    All Books
                </Link>

                <BookInformation
                    book={book}
                    onFavorite={handleFavorite}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    favoriteProcessing={favoriteProcessing}
                />

                <ReadingProgress book={book} onUpdate={handleUpdateProgress} />

                <BookDescription description={book.description} />

                <BookMetadata book={book} />
            </motion.div>

            <ProgressDialog
                book={book}
                open={progressOpen}
                onClose={() => setProgressOpen(false)}
            />

            <DeleteDialog
                book={book}
                open={deleteOpen}
                onClose={() => setDeleteOpen(false)}
            />
        </AppLayout>
    );
}
