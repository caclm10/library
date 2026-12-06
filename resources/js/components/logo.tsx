import type { SVGProps } from "react";

export function LogoIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            viewBox="0 0 48 48"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            {...props}
        >
            <path d="M24 25C18 20 11 20 5 22V40C12 37 18 38 24 43C30 38 36 37 43 40V22C37 20 30 20 24 25Z" />

            <path d="M24 25V43" />

            <path d="M24 25C21 17 24 10 28 5" />

            <path d="M23 18C14 18 11 12 12 6C20 6 24 11 23 18Z" />

            <path d="M25 13C26 5 32 2 39 4C38 11 32 15 25 13Z" />
        </svg>
    );
}

interface Props {
    compact?: boolean;
}

export default function Logo({ compact = false }: Props) {
    return (
        <span className="inline-flex items-center gap-2.5">
            <LogoIcon className="size-8 shrink-0 text-primary" />

            <span
                className={`font-serif text-3xl leading-none tracking-normal text-foreground ${
                    compact ? "hidden md:block" : ""
                }`}
            >
                Library.
            </span>
        </span>
    );
}
