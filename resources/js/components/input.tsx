import type { ComponentProps } from "react";

interface Props extends ComponentProps<"input"> {
    label: string;
    error?: string;
}

export default function Input({
    label,
    error,
    id,
    name,
    className = "",
    ...props
}: Props) {
    const inputId = id ?? name;

    return (
        <div className="flex flex-col gap-1.5">
            <label
                htmlFor={inputId}
                className="text-sm font-medium text-foreground"
            >
                {label}
            </label>

            <input
                {...props}
                id={inputId}
                name={name}
                aria-invalid={!!error}
                aria-describedby={error ? `${inputId}-error` : undefined}
                className={`h-10 w-full rounded-lg border bg-card/50 px-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60 ${
                    error
                        ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                        : "border-border focus:border-ring focus:ring-ring/20"
                } ${className}`}
            />

            {error && (
                <p id={`${inputId}-error`} className="text-xs text-red-600">
                    {error}
                </p>
            )}
        </div>
    );
}
