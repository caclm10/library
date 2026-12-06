import { useEffect, useRef } from "react";
import { useAppearance } from "../hooks/use-appearance";

export default function Terrain() {
    const canvas = useRef<HTMLCanvasElement>(null);

    const { resolvedAppearance } = useAppearance();

    const appearance = useRef(resolvedAppearance);

    useEffect(() => {
        appearance.current = resolvedAppearance;
    }, [resolvedAppearance]);

    useEffect(() => {
        let stop: (() => void) | undefined;
        let cancelled = false;

        import("../welcome/terrain")
            .then(async ({ renderTerrain }) => {
                if (cancelled || !canvas.current) {
                    return;
                }

                const dispose = await renderTerrain(
                    canvas.current,
                    () => appearance.current === "dark",
                );

                if (cancelled) {
                    dispose();
                    return;
                }

                stop = dispose;
            })
            .catch((error) => {
                console.error("Terrain rendering failed:", error);
            });

        return () => {
            cancelled = true;
            stop?.();
        };
    }, []);

    return (
        <>
            <div
                className="
                    pointer-events-none
                    absolute inset-0
                    bg-linear-to-b
                    from-[#e3ebe4]
                    via-[#f1f5ef]
                    to-[#fafbf7]
                    dark:from-[#101713]
                    dark:via-[#19251e]
                    dark:to-[#26382c]
                "
            />

            <canvas
                ref={canvas}
                aria-hidden
                className="
                    pointer-events-none
                    absolute inset-0
                    size-full
                "
            />
        </>
    );
}
