import type { ComponentProps } from "react";
import { ChevronDown } from "lucide-react";

type Props = ComponentProps<"select"> & {
    label?: string;
    error?: string;
};

export default function Select({
    label,
    error,
    children,
    className = "",
    id,
    name,
    ...props
}: Props) {
    const selectId = id ?? name;

    return (
        <div className="flex flex-col gap-1.5">
            {label && (
                <label
                    htmlFor={selectId}
                    className="text-sm font-medium text-foreground"
                >
                    {label}
                </label>
            )}

            <div className="relative">
                <select
                    {...props}
                    id={selectId}
                    name={name}
                    aria-invalid={!!error}
                    aria-describedby={
                        error && selectId ? `${selectId}-error` : undefined
                    }
                    className={`
                        block h-9 w-full appearance-none
                        rounded-lg border bg-card
                        py-1.5 pl-3 pr-9
                        text-sm text-foreground
                        outline-none transition-colors
                        focus:ring-2 focus:ring-ring/20
                        disabled:cursor-not-allowed
                        disabled:opacity-50
                        ${
                            error
                                ? "border-red-500"
                                : "border-border focus:border-ring"
                        }
                        ${className}
                    `}
                >
                    {children}
                </select>

                <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                />
            </div>

            {error && (
                <p
                    id={selectId ? `${selectId}-error` : undefined}
                    className="text-xs text-red-600"
                >
                    {error}
                </p>
            )}
        </div>
    );
}
