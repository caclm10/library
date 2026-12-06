import { useSyncExternalStore } from "react";

export type Appearance = "light" | "dark" | "system";

type ResolvedAppearance = "light" | "dark";

const STORAGE_KEY = "appearance";
const MEDIA_QUERY = "(prefers-color-scheme: dark)";

const listeners = new Set<() => void>();

function getAppearance(): Appearance {
    if (typeof window === "undefined") {
        return "system";
    }

    const stored = localStorage.getItem(STORAGE_KEY);

    return stored === "light" || stored === "dark" ? stored : "system";
}

function resolveAppearance(appearance: Appearance): ResolvedAppearance {
    if (typeof window === "undefined") {
        return appearance === "system" ? "light" : appearance;
    }

    if (appearance !== "system") {
        return appearance;
    }

    return window.matchMedia(MEDIA_QUERY).matches ? "dark" : "light";
}

function applyAppearance(appearance: Appearance) {
    if (typeof document === "undefined") {
        return;
    }

    const resolved = resolveAppearance(appearance);

    document.documentElement.classList.toggle("dark", resolved === "dark");

    document.documentElement.style.colorScheme = resolved;
}

function notify() {
    listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
    listeners.add(listener);

    return () => {
        listeners.delete(listener);
    };
}

function updateAppearance(appearance: Appearance) {
    if (typeof window === "undefined") {
        return;
    }

    localStorage.setItem(STORAGE_KEY, appearance);

    applyAppearance(appearance);
    notify();
}

export function initializeAppearance() {
    if (typeof window === "undefined") {
        return;
    }

    applyAppearance(getAppearance());

    window.matchMedia(MEDIA_QUERY).addEventListener("change", () => {
        if (getAppearance() === "system") {
            applyAppearance("system");
            notify();
        }
    });

    window.addEventListener("storage", (event) => {
        if (event.key === STORAGE_KEY || event.key === null) {
            applyAppearance(getAppearance());
            notify();
        }
    });
}

export function useAppearance() {
    const appearance = useSyncExternalStore(subscribe, getAppearance, (): Appearance => "system");

    const resolvedAppearance = useSyncExternalStore(
        subscribe,
        () => resolveAppearance(getAppearance()),
        (): ResolvedAppearance => "light",
    );

    return {
        appearance,
        resolvedAppearance,
        updateAppearance,
    };
}
