import type { ComponentProps } from "react";
import { LoaderCircle } from "lucide-react";

interface Props extends ComponentProps<"button"> {
    processing?: boolean;
    processingText?: string;
}

export default function Button({
    children,
    processing = false,
    processingText,
    disabled,
    className = "",
    type = "button",
    ...props
}: Props) {
    return (
        <button
            {...props}
            type={type}
            disabled={disabled || processing}
            aria-busy={processing}
            className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:bg-primary/90 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
        >
            {processing && <LoaderCircle className="size-4 animate-spin" />}

            {processing ? (processingText ?? children) : children}
        </button>
    );
}
