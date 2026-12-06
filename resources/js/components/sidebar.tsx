import { Link, usePage, router } from "@inertiajs/react";
import { useEffect, useRef } from "react";
import {
    BookOpen,
    LibraryBig,
    LayoutDashboard,
    Heart,
    Clock,
    CircleCheck,
    Settings,
    LogOut,
    X,
    type LucideIcon,
} from "lucide-react";

import Logo from "@/components/logo";
import type { SharedProps } from "../types";

interface Props {
    open: boolean;
    onClose: () => void;
}

interface NavigationItem {
    title: string;
    href: string;
    icon: LucideIcon;
}

interface NavigationGroup {
    title: string;
    items: NavigationItem[];
}

const navigation: NavigationGroup[] = [
    {
        title: "Workspace",
        items: [
            {
                title: "Overview",
                href: "/dashboard",
                icon: LayoutDashboard,
            },
            {
                title: "All Books",
                href: "/books",
                icon: LibraryBig,
            },
            {
                title: "Favorites",
                href: "/books/favorites",
                icon: Heart,
            },
        ],
    },
    {
        title: "Reading",
        items: [
            {
                title: "Reading",
                href: "/books/reading",
                icon: BookOpen,
            },
            {
                title: "To Read",
                href: "/books/to-read",
                icon: Clock,
            },
            {
                title: "Completed",
                href: "/books/completed",
                icon: CircleCheck,
            },
        ],
    },
    {
        title: "Preferences",
        items: [
            {
                title: "Settings",
                href: "/settings",
                icon: Settings,
            },
        ],
    },
];

export default function Sidebar({ open, onClose }: Props) {
    const dialog = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const element = dialog.current;

        if (!element) return;

        if (open && !element.open) {
            element.showModal();
        } else if (!open && element.open) {
            element.close();
        }
    }, [open]);

    useEffect(() => {
        const media = window.matchMedia("(min-width: 768px)");

        function handleResize() {
            if (media.matches) onClose();
        }

        media.addEventListener("change", handleResize);

        return () => {
            media.removeEventListener("change", handleResize);
        };
    }, [onClose]);

    return (
        <>
            {/* Desktop and tablet sidebar */}
            <aside className="hidden h-full w-16 shrink-0 flex-col border-r border-border bg-sidebar p-3 md:flex lg:w-60">
                <SidebarContent />
            </aside>

            {/* Mobile navigation drawer */}
            <dialog
                ref={dialog}
                aria-label="Navigation"
                onCancel={onClose}
                onClose={onClose}
                onClick={(event) => {
                    if (event.target === event.currentTarget) {
                        onClose();
                    }
                }}
                className="fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-64 max-w-[85vw] border-r border-border bg-sidebar p-0 text-foreground backdrop:bg-black/50"
            >
                <div className="flex h-full flex-col p-3">
                    <SidebarContent mobile onClose={onClose} />
                </div>
            </dialog>
        </>
    );
}

function SidebarContent({
    mobile = false,
    onClose,
}: {
    mobile?: boolean;
    onClose?: () => void;
}) {
    const { url, props } = usePage<SharedProps>();

    const pathname = url.split("?")[0];
    const user = props.auth.user;

    const alignment = mobile
        ? "justify-start"
        : "justify-center lg:justify-start";

    const labelVisibility = mobile ? "block" : "hidden lg:block";

    function logout() {
        onClose?.();
        router.post("/logout");
    }

    return (
        <>
            {/* Brand */}
            <div className="flex items-center justify-between">
                <Link
                    href="/dashboard"
                    aria-label="Library"
                    onClick={onClose}
                    className={`flex flex-1 items-center px-1 py-3 ${alignment}`}
                >
                    {mobile ? (
                        <Logo />
                    ) : (
                        <>
                            <span className="lg:hidden">
                                <Logo compact />
                            </span>

                            <span className="hidden lg:block">
                                <Logo />
                            </span>
                        </>
                    )}
                </Link>

                {mobile && (
                    <button
                        type="button"
                        aria-label="Close navigation"
                        onClick={onClose}
                        className="flex size-9 shrink-0 items-center justify-center rounded-lg hover:bg-accent"
                    >
                        <X className="size-5" strokeWidth={1.8} />
                    </button>
                )}
            </div>

            {/* Navigation */}
            <nav
                aria-label="Main navigation"
                className="flex flex-1 flex-col gap-6 overflow-y-auto py-6"
            >
                {navigation.map((group) => (
                    <div key={group.title} className="flex flex-col gap-1">
                        <span
                            className={`${labelVisibility} px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-muted-foreground`}
                        >
                            {group.title}
                        </span>

                        {group.items.map((item) => {
                            const active =
                                pathname === item.href ||
                                (item.href === "/settings" &&
                                    pathname.startsWith("/settings/"));

                            const Icon = item.icon;

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    title={item.title}
                                    onClick={onClose}
                                    aria-current={active ? "page" : undefined}
                                    className={`flex h-9 items-center gap-3 rounded-lg px-3 text-sm transition ${alignment} ${
                                        active
                                            ? "bg-accent font-medium text-accent-foreground"
                                            : "text-sidebar-foreground hover:bg-accent/60"
                                    }`}
                                >
                                    <Icon
                                        className="size-4 shrink-0"
                                        strokeWidth={1.8}
                                    />

                                    <span className={labelVisibility}>
                                        {item.title}
                                    </span>
                                </Link>
                            );
                        })}
                    </div>
                ))}
            </nav>

            {/* Profile */}
            {user && (
                <div className="flex flex-col gap-2 border-t border-border pt-3">
                    <div
                        className={`flex items-center gap-3 rounded-lg p-1 ${alignment}`}
                    >
                        <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-semibold text-primary">
                            {user.name.charAt(0).toUpperCase()}
                        </div>

                        <div
                            className={`min-w-0 flex-1 flex-col ${
                                mobile ? "flex" : "hidden lg:flex"
                            }`}
                        >
                            <span className="truncate text-sm font-medium">
                                {user.name}
                            </span>

                            <span className="truncate text-xs text-muted-foreground">
                                {user.username}
                            </span>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={logout}
                        title="Sign out"
                        className={`flex h-9 items-center gap-3 rounded-lg px-3 text-sm text-sidebar-foreground transition hover:bg-accent ${alignment}`}
                    >
                        <LogOut className="size-4 shrink-0" strokeWidth={1.8} />

                        <span className={labelVisibility}>Sign out</span>
                    </button>
                </div>
            )}
        </>
    );
}
