import type { ReactNode } from "react";

import Terrain from "../components/terrain";

interface Props {
    children: ReactNode;
    title: string;
    description: string;
}

export default function AuthLayout({ children, title, description }: Props) {
    return (
        <main className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-background p-6">
            <Terrain />

            <div className="relative z-10 flex w-full max-w-sm flex-col gap-6 rounded-2xl border border-border bg-card/80 p-8 shadow-xl shadow-black/5 backdrop-blur-xl">
                <header className="flex flex-col gap-1 text-center">
                    <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                        {title}
                    </h1>

                    <p className="text-sm text-muted-foreground">
                        {description}
                    </p>
                </header>

                {children}
            </div>
        </main>
    );
}
