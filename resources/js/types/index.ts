export interface User {
    id: number;
    name: string;
    username: string;
    created_at: string;
    updated_at: string;
}

export interface SharedProps {
    [key: string]: unknown;

    name: string;
    status: string | null;

    toast: ToastMessage | null;

    auth: {
        user: User | null;
    };
}

export type ToastType = "success" | "error" | "warning" | "info";

export type ToastMessage = {
    type: ToastType;
    message: string;
};
