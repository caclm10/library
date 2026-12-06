export type BookStatus = "to_read" | "reading" | "completed";

export interface Book {
    id: number;
    user_id: number;
    title: string;
    author: string;
    isbn: string | null;
    cover: string | null;
    description: string | null;
    total_pages: number;
    current_page: number;
    status: BookStatus;
    is_favorite: boolean;
    created_at: string;
    updated_at: string;
}

export type LibraryCategory =
    "all" | "favorites" | "reading" | "to_read" | "completed";
