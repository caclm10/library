import { Sun, Moon, Monitor, CircleCheck, Circle } from "lucide-react";
import SettingsLayout from "../../layouts/settings-layout";
import {
    useAppearance,
    type Appearance as AppearanceMode,
} from "../../hooks/use-appearance";

const themes = [
    {
        value: "light",
        label: "Light",
        icon: Sun,
        description: "Always use the light appearance.",
    },
    {
        value: "dark",
        label: "Dark",
        icon: Moon,
        description: "Always use the dark appearance.",
    },
    {
        value: "system",
        label: "System",
        icon: Monitor,
        description: "Automatically follows your device's appearance.",
    },
] as const;

function ThemePreview({ dark = false }: { dark?: boolean }) {
    return (
        <div
            className={`flex h-full w-full overflow-hidden ${
                dark ? "bg-[#171d18]" : "bg-[#fafbf9]"
            }`}
        >
            <div
                className={`flex w-[28%] shrink-0 flex-col gap-2 p-2 ${
                    dark ? "bg-[#202720]" : "bg-[#eef2ed]"
                }`}
            >
                <div
                    className={`h-2 w-3/4 rounded-sm ${
                        dark ? "bg-[#a4c4aa]" : "bg-[#45604b]"
                    }`}
                />

                <div className="flex flex-col gap-1.5">
                    {Array.from({ length: 5 }).map((_, index) => (
                        <div
                            key={index}
                            className={`h-1.5 rounded-sm ${
                                dark ? "bg-[#465348]" : "bg-[#d4ddd1]"
                            }`}
                        />
                    ))}
                </div>
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-2 p-2">
                <div
                    className={`h-2 w-1/2 rounded-sm ${
                        dark ? "bg-[#e0e8dd]" : "bg-[#45604b]"
                    }`}
                />

                <div className="grid grid-cols-3 gap-1">
                    {Array.from({ length: 3 }).map((_, index) => (
                        <div
                            key={index}
                            className={`h-6 rounded-sm border ${
                                dark
                                    ? "border-[#39443b] bg-[#29322b]"
                                    : "border-[#e2e6df] bg-white"
                            }`}
                        />
                    ))}
                </div>

                <div
                    className={`flex flex-1 flex-col justify-center gap-2 rounded-sm border p-2 ${
                        dark
                            ? "border-[#39443b] bg-[#29322b]"
                            : "border-[#e2e6df] bg-white"
                    }`}
                >
                    <div
                        className={`h-1.5 w-1/2 rounded-sm ${
                            dark ? "bg-[#819483]" : "bg-[#b6c4b5]"
                        }`}
                    />

                    <div
                        className={`h-1.5 overflow-hidden rounded-full ${
                            dark ? "bg-[#465348]" : "bg-[#e0e8dd]"
                        }`}
                    >
                        <div
                            className={`h-full w-3/5 rounded-full ${
                                dark ? "bg-[#a4c4aa]" : "bg-[#45604b]"
                            }`}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

function AppearancePreview({ mode }: { mode: AppearanceMode }) {
    return (
        <div
            aria-hidden="true"
            className="relative aspect-[16/10] overflow-hidden rounded-md"
        >
            <ThemePreview dark={mode === "dark"} />

            {mode === "system" && (
                <div
                    className="absolute inset-0"
                    style={{ clipPath: "inset(0 0 0 50%)" }}
                >
                    <ThemePreview dark />
                </div>
            )}
        </div>
    );
}

export default function Appearance() {
    const { appearance, updateAppearance } = useAppearance();

    const selectedTheme = themes.find((theme) => theme.value === appearance);

    return (
        <SettingsLayout title="Appearance">
            <div className="flex flex-col gap-5 rounded-xl border border-border bg-card p-5">
                <div className="flex flex-col gap-1">
                    <h2 className="text-lg font-semibold tracking-tight">
                        Appearance
                    </h2>

                    <p className="text-sm text-muted-foreground">
                        Customize how your library looks.
                    </p>
                </div>

                <div className="border-t border-border" />

                <fieldset className="flex flex-col gap-4">
                    <legend className="text-sm font-medium">Theme</legend>

                    <p className="text-sm text-muted-foreground">
                        Select your preferred appearance.
                    </p>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        {themes.map((theme) => {
                            const selected = appearance === theme.value;
                            const Icon = theme.icon;

                            return (
                                <label
                                    key={theme.value}
                                    className="relative flex cursor-pointer flex-col gap-2"
                                >
                                    <input
                                        type="radio"
                                        name="appearance"
                                        value={theme.value}
                                        checked={selected}
                                        onChange={() =>
                                            updateAppearance(theme.value)
                                        }
                                        className="peer sr-only"
                                    />

                                    <div
                                        className={`rounded-lg border-2 p-1 transition peer-focus-visible:ring-2 peer-focus-visible:ring-ring ${
                                            selected
                                                ? "border-primary"
                                                : "border-border hover:border-primary/50"
                                        }`}
                                    >
                                        <AppearancePreview mode={theme.value} />
                                    </div>

                                    <div className="flex items-center justify-between px-1">
                                        <div className="flex items-center gap-2">
                                            <Icon
                                                className="size-4"
                                                strokeWidth={1.8}
                                            />

                                            <span className="text-sm font-medium">
                                                {theme.label}
                                            </span>
                                        </div>

                                        {selected ? (
                                            <CircleCheck className="size-4 text-primary" />
                                        ) : (
                                            <Circle className="size-4 text-muted-foreground" />
                                        )}
                                    </div>
                                </label>
                            );
                        })}
                    </div>

                    <p className="text-xs text-muted-foreground">
                        {selectedTheme?.description}
                    </p>
                </fieldset>
            </div>
        </SettingsLayout>
    );
}
