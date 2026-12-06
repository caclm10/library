import { Link } from "@inertiajs/react";
import type { LucideIcon } from "lucide-react";

interface Props {
    title: string;
    value: number;
    description: string;
    icon: LucideIcon;
    href: string;
}

export default function StatCard({
    title,
    value,
    description,
    icon: Icon,
    href,
}: Props) {
    return (
        <Link
            href={href}
            className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-ring hover:shadow-sm"
        >
            <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-muted-foreground">
                    {title}
                </span>

                <Icon
                    className="size-4 text-muted-foreground"
                    strokeWidth={1.8}
                />
            </div>

            <div className="flex flex-col gap-1">
                <span className="text-3xl font-semibold tracking-tight tabular-nums">
                    {value}
                </span>

                <span className="text-xs text-muted-foreground">
                    {description}
                </span>
            </div>
        </Link>
    );
}
