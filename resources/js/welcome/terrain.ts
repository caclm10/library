import { clock, draw, frameLoop, init, surface } from "vgpu";

import shader from "./terrain.wgsl";

const COLUMNS = 25;
const ROWS = 3;

const INTRO_SECONDS = 2.4;

export async function renderTerrain(
    canvas: HTMLCanvasElement,
    isDark: () => boolean,
): Promise<() => void> {
    const gpu = await init();

    const output = surface(gpu, canvas, {
        dpr: [1, 1],
        clearColor: [0, 0, 0, 0],
    });

    const terrain = draw(gpu, {
        shader,
        vertices: 6,
        instances: COLUMNS * ROWS,

        blend: {
            color: {
                src: "one",
                dst: "one-minus-src-alpha",
            },
            alpha: {
                src: "one",
                dst: "one-minus-src-alpha",
            },
        },
    });

    try {
        await terrain.compile(output);

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;

        const time = clock(gpu);

        frameLoop(gpu, (frame) => {
            const elapsed = time.time;

            const intro = reducedMotion
                ? 1
                : 1 - (1 - Math.min(1, elapsed / INTRO_SECONDS)) ** 3;

            const darkMode = isDark() ? 1 : 0;

            terrain.set({
                params: {
                    resolution: output.size,
                    time: reducedMotion ? 0 : elapsed,
                    intro,
                    pixelRatio: output.dpr,
                    aspect: output.size[0] / Math.max(output.size[1], 1),
                    columns: COLUMNS,
                    rows: ROWS,
                    darkMode,
                },
            });

            frame.pass(output, terrain);
        });

        return () => gpu.dispose();
    } catch (error) {
        gpu.dispose();
        throw error;
    }
}
