import { Head, Link, useForm } from "@inertiajs/react";
import { ArrowLeft } from "lucide-react";
import { useEffect } from "react";

import AppLayout from "../../layouts/app-layout";
import BookForm from "../../components/book-form";

import type { Book } from "../../types/book";
import type { BookFormData } from "../../components/book-form/types";

type Props = {
    book: Book;
};

export default function Edit({ book }: Props) {
    const { data, setData, errors, processing, isDirty, patch } =
        useForm<BookFormData>({
            title: book.title,
            author: book.author,
            isbn: book.isbn ?? "",
            description: book.description ?? "",
            total_pages: book.total_pages,
            current_page: book.current_page,
            status: book.status,
            is_favorite: book.is_favorite,
            cover: null,
            remove_cover: false,
        });

    useEffect(() => {
        function handleBeforeUnload(event: BeforeUnloadEvent) {
            if (!isDirty || processing) return;

            event.preventDefault();
            event.returnValue = "";
        }

        window.addEventListener("beforeunload", handleBeforeUnload);

        return () => {
            window.removeEventListener("beforeunload", handleBeforeUnload);
        };
    }, [isDirty, processing]);

    function submit() {
        patch(`/books/${book.id}`, {
            forceFormData: true,
            preserveScroll: true,
        });
    }

    return (
        <AppLayout title="Edit Book">
            <Head title={`Edit ${book.title}`} />

            <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
                <Link
                    href={`/books/${book.id}`}
                    onBefore={() =>
                        !isDirty ||
                        window.confirm("Discard your unsaved changes?")
                    }
                    className="inline-flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                    <ArrowLeft className="size-4" />
                    Book Details
                </Link>

                <div className="flex flex-col gap-1">
                    <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                        Edit Book
                    </h1>

                    <p className="text-sm text-muted-foreground">
                        Update the information and reading details of your book.
                    </p>
                </div>

                <BookForm
                    data={data}
                    errors={errors}
                    setData={setData}
                    existingCover={book.cover}
                    processing={processing}
                    onSubmit={submit}
                    submitLabel="Save Changes"
                    cancelHref={`/books/${book.id}`}
                    onCancel={() =>
                        !isDirty ||
                        window.confirm("Discard your unsaved changes?")
                    }
                />
            </div>
        </AppLayout>
    );
}
