import type { ReactNode } from "react";

import Sidebar from "../components/sidebar";
import Header from "../components/header";

interface Props {
    children: ReactNode;
    title: string;
    onSearch?: (query: string) => void;
}

export default function AppLayout({ children, title, onSearch }: Props) {
    return (
        <div className="flex h-dvh overflow-hidden bg-background text-foreground">
            <Sidebar />

            <div className="flex min-w-0 flex-1 flex-col">
                <Header title={title} onSearch={onSearch} />

                <main className="flex-1 overflow-y-auto">
                    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 p-4 md:p-6 lg:p-8">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
