import type { ReactNode } from "react";
import { Head, Link, usePage } from "@inertiajs/react";
import { UserRound, LockKeyhole, Monitor, type LucideIcon } from "lucide-react";

import AppLayout from "./app-layout";

interface Props {
    children: ReactNode;
    title: string;
}

interface NavigationItem {
    title: string;
    href: string;
    icon: LucideIcon;
}

const navigation: NavigationItem[] = [
    {
        title: "Profile",
        href: "/settings/profile",
        icon: UserRound,
    },
    {
        title: "Security",
        href: "/settings/security",
        icon: LockKeyhole,
    },
    {
        title: "Appearance",
        href: "/settings/appearance",
        icon: Monitor,
    },
];

export default function SettingsLayout({ children, title }: Props) {
    const { url } = usePage();
    const pathname = url.split("?")[0];

    return (
        <AppLayout title="Settings">
            <Head title={`${title} - Settings`} />

            <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-semibold tracking-tight">
                    Settings
                </h1>

                <p className="text-sm text-muted-foreground">
                    Manage your account and personal preferences.
                </p>
            </div>

            <div className="flex flex-col items-start gap-6 md:flex-row">
                <nav
                    aria-label="Settings navigation"
                    className="flex w-full shrink-0 flex-wrap gap-1 md:w-44 md:flex-col"
                >
                    {navigation.map((item) => {
                        const active = pathname === item.href;
                        const Icon = item.icon;

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                aria-current={active ? "page" : undefined}
                                className={`flex h-9 items-center gap-3 rounded-lg px-3 text-sm transition ${
                                    active
                                        ? "bg-accent font-medium text-accent-foreground"
                                        : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"
                                }`}
                            >
                                <Icon
                                    className="size-4 shrink-0"
                                    strokeWidth={1.8}
                                />

                                {item.title}
                            </Link>
                        );
                    })}
                </nav>

                <section className="flex w-full min-w-0 max-w-2xl flex-1 flex-col gap-6">
                    {children}
                </section>
            </div>
        </AppLayout>
    );
}
