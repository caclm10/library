type Props = {
    description: string | null;
};

export default function BookDescription({ description }: Props) {
    return (
        <section className="flex flex-col gap-3 rounded-xl border border-border bg-card p-5 sm:p-6">
            <h2 className="text-base font-semibold text-foreground">
                Description
            </h2>

            {description ? (
                <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-muted-foreground">
                    {description}
                </p>
            ) : (
                <p className="text-sm italic text-muted-foreground">
                    No description available.
                </p>
            )}
        </section>
    );
}
