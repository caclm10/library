import { Link, usePage, router } from "@inertiajs/react";
import {
    BookOpen,
    LibraryBig,
    LayoutDashboard,
    Heart,
    Clock,
    CircleCheck,
    Settings,
    LogOut,
    type LucideIcon,
} from "lucide-react";

import Logo from "@/components/logo";
import type { SharedProps } from "../types";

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

export default function Sidebar() {
    const { url, props } = usePage<SharedProps>();

    const pathname = url.split("?")[0];
    const user = props.auth.user;

    function logout() {
        router.post("/logout");
    }

    return (
        <aside className="flex h-full w-16 shrink-0 flex-col border-r border-border bg-sidebar p-3 md:w-60">
            {/* Brand */}
            <Link
                href="/dashboard"
                aria-label="Library"
                className="flex items-center justify-center px-1 py-3 md:justify-start md:px-2"
            >
                <Logo compact />
            </Link>

            {/* Navigation */}
            <nav className="flex flex-1 flex-col gap-6 overflow-y-auto py-6">
                {navigation.map((group) => (
                    <div key={group.title} className="flex flex-col gap-1">
                        <span className="hidden px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-muted-foreground md:block">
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
                                    aria-current={active ? "page" : undefined}
                                    className={`flex h-9 items-center justify-center gap-3 rounded-lg px-3 text-sm transition md:justify-start ${
                                        active
                                            ? "bg-accent font-medium text-accent-foreground"
                                            : "text-sidebar-foreground hover:bg-accent/60"
                                    }`}
                                >
                                    <Icon
                                        className="size-4 shrink-0"
                                        strokeWidth={1.8}
                                    />

                                    <span className="hidden md:block">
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
                    <div className="flex items-center gap-3 rounded-lg p-1 md:p-2">
                        <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-semibold text-primary">
                            {user.name.charAt(0).toUpperCase()}
                        </div>

                        <div className="hidden min-w-0 flex-1 flex-col md:flex">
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
                        className="flex h-9 items-center justify-center gap-3 rounded-lg px-3 text-sm text-sidebar-foreground transition hover:bg-accent md:justify-start"
                    >
                        <LogOut className="size-4 shrink-0" strokeWidth={1.8} />

                        <span className="hidden md:block">Sign out</span>
                    </button>
                </div>
            )}
        </aside>
    );
}
