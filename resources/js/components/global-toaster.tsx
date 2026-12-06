import { Toaster } from "sonner";
import { useAppearance } from "../hooks/use-appearance";

export default function GlobalToaster() {
    const { resolvedAppearance } = useAppearance();

    return (
        <Toaster
            position="bottom-right"
            theme={resolvedAppearance}
            duration={3500}
            visibleToasts={3}
            richColors={false}
            toastOptions={{
                classNames: {
                    toast: "!rounded-xl !bg-card !text-card-foreground !border-border !shadow-lg",
                    title: "!text-sm !font-medium",
                    description: "!text-muted-foreground",
                    success: "[&_[data-icon]]:text-green-600",
                    error: "[&_[data-icon]]:text-red-600",
                    warning: "[&_[data-icon]]:text-amber-600",
                    info: "[&_[data-icon]]:text-blue-600",
                },
            }}
        />
    );
}
