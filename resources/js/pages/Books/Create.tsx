import { Head, Link, useForm } from "@inertiajs/react";
import { ArrowLeft } from "lucide-react";

import AppLayout from "../../layouts/app-layout";
import BookForm from "../../components/book-form";

import {
    initialBookFormData,
    type BookFormData,
} from "../../components/book-form/types";

export default function Create() {
    const { data, setData, errors, processing, post } = useForm<BookFormData>({
        ...initialBookFormData,
    });

    function submit() {
        post("/books", {
            forceFormData: true,
            preserveScroll: true,
        });
    }

    return (
        <AppLayout title="Add Book">
            <Head title="Add Book" />

            <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
                <Link
                    href="/books"
                    className="inline-flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                    <ArrowLeft className="size-4" />
                    All Books
                </Link>

                <div className="flex flex-col gap-1">
                    <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                        Add Book
                    </h1>

                    <p className="text-sm text-muted-foreground">
                        Add a new book to your personal library.
                    </p>
                </div>

                <BookForm
                    data={data}
                    errors={errors}
                    setData={setData}
                    processing={processing}
                    onSubmit={submit}
                />
            </div>
        </AppLayout>
    );
}
