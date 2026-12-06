import type { Book } from "./book";

export interface DashboardStatistics {
    total_books: number;
    reading: number;
    completed: number;
    to_read: number;
}

export interface DashboardProps {
    statistics: DashboardStatistics;
    books: Book[];
    continue_reading: Book[];
    recently_added: Book[];
}
