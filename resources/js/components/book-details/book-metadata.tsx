import type { Book } from "../../types/book";

type Props = {
    book: Book;
};

function formatDate(value: string | null) {
    if (!value) return "—";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "—";

    return new Intl.DateTimeFormat("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
    }).format(date);
}

export default function BookMetadata({ book }: Props) {
    const metadata = [
        {
            label: "Date Added",
            value: formatDate(book.created_at),
        },
        {
            label: "Last Updated",
            value: formatDate(book.updated_at),
        },
    ];

    return (
        <section className="grid grid-cols-1 gap-4 rounded-xl border border-border bg-card p-5 sm:grid-cols-2 sm:p-6">
            {metadata.map((item) => (
                <div key={item.label} className="flex flex-col gap-1">
                    <span className="text-xs text-muted-foreground">{item.label}</span>

                    <span className="text-sm font-medium text-foreground">
                        {item.value}
                    </span>
                </div>
            ))}
        </section>
    );
}
