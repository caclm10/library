import type { BookStatus } from "../../types/book";

export type BookFormData = {
    title: string;
    author: string;
    isbn: string;
    description: string;
    total_pages: number | "";
    current_page: number | "";
    status: BookStatus;
    is_favorite: boolean;
    cover: File | null;
    remove_cover: boolean;
};

export type BookFormErrors = Partial<Record<keyof BookFormData, string>>;

export type BookFormProps = {
    data: BookFormData;
    errors: BookFormErrors;
    existingCover?: string | null;
    setData: <K extends keyof BookFormData>(
        key: K,
        value: BookFormData[K],
    ) => void;
};

export const initialBookFormData: BookFormData = {
    title: "",
    author: "",
    isbn: "",
    description: "",
    total_pages: "",
    current_page: 0,
    status: "to_read",
    is_favorite: false,
    cover: null,
    remove_cover: false,
};

export const bookStatusLabels: Record<BookStatus, string> = {
    to_read: "To Read",
    reading: "Reading",
    completed: "Completed",
};

export function getProgress(data: BookFormData): number {
    const total = Number(data.total_pages);
    const current = Number(data.current_page);

    if (total <= 0) return 0;

    return Math.min(100, Math.max(0, Math.round((current / total) * 100)));
}
