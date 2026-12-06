import { Menu, Search } from "lucide-react";

interface Props {
    title: string;
    onSearch?: (query: string) => void;
    onMenuClick: () => void;
}

export default function Header({ title, onSearch, onMenuClick }: Props) {
    return (
        <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-border bg-card px-4 md:px-6">
            <div className="flex min-w-0 items-center gap-3">
                <button
                    type="button"
                    aria-label="Open navigation"
                    onClick={onMenuClick}
                    className="flex size-9 shrink-0 items-center justify-center rounded-lg transition hover:bg-accent md:hidden"
                >
                    <Menu className="size-5" strokeWidth={1.8} />
                </button>

                <span className="truncate text-sm font-medium">{title}</span>
            </div>

            {onSearch && (
                <div className="flex h-8 min-w-0 flex-1 items-center gap-2 rounded-lg border border-border bg-background px-3 sm:max-w-60">
                    <Search
                        className="size-4 shrink-0 text-muted-foreground"
                        strokeWidth={1.8}
                    />

                    <input
                        type="search"
                        aria-label="Search books"
                        placeholder="Search books..."
                        onChange={(event) => onSearch(event.target.value)}
                        className="min-w-0 flex-1 bg-transparent text-xs outline-none placeholder:text-muted-foreground"
                    />
                </div>
            )}
        </header>
    );
}
