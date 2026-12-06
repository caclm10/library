import { Search } from "lucide-react";

interface Props {
    title: string;
    onSearch?: (query: string) => void;
}

export default function Header({ title, onSearch }: Props) {
    return (
        <header className="flex h-14 shrink-0 items-center justify-between gap-4 border-b border-border bg-card px-4 md:px-6">
            <span className="text-sm font-medium">{title}</span>

            <div className="flex h-8 w-full max-w-60 items-center gap-2 rounded-lg border border-border bg-background px-3">
                <Search
                    className="size-4 shrink-0 text-muted-foreground"
                    strokeWidth={1.8}
                />

                <input
                    type="search"
                    aria-label="Search books"
                    placeholder="Search books..."
                    onChange={(event) => onSearch?.(event.target.value)}
                    className="min-w-0 flex-1 bg-transparent text-xs outline-none placeholder:text-muted-foreground"
                />
            </div>
        </header>
    );
}
