import { Link, usePage } from "@inertiajs/react";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import Terrain from "../components/terrain";
import Logo from "@/components/logo";
import type { SharedProps } from "../types";

export default function Welcome() {
    const { auth } = usePage<SharedProps>().props;
    const reduceMotion = useReducedMotion();

    return (
        <div className="relative isolate flex min-h-dvh flex-col overflow-hidden bg-background text-foreground">
            <Terrain />

            <header className="relative z-10 flex items-center justify-between px-6 py-6 md:px-10">
                <Link href="/">
                    <Logo />
                </Link>

                <Link
                    href={auth.user ? "/dashboard" : "/login"}
                    className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-opacity hover:opacity-70"
                >
                    {auth.user ? "Open Library" : "Sign in"}
                    <ArrowRight className="size-4" />
                </Link>
            </header>

            <main className="relative z-10 flex flex-1 items-start justify-center px-6 pt-[10vh] md:pt-[12vh]">
                <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: reduceMotion ? 0 : 0.8,
                        ease: "easeOut",
                    }}
                    className="flex max-w-2xl flex-col items-center gap-5 text-center"
                >
                    <span className="text-xs font-medium uppercase tracking-[0.25em] text-primary">
                        Your personal library
                    </span>

                    <h1 className="font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
                        A little space for
                        <span className="block italic text-primary">
                            every story.
                        </span>
                    </h1>

                    <p className="max-w-md text-sm leading-relaxed text-foreground/70 sm:text-base">
                        Collect your books, track your reading, and rediscover
                        the stories that stay with you.
                    </p>
                </motion.div>
            </main>

            <footer className="relative z-10 px-6 py-6 text-center">
                <p className="text-xs text-white/80">
                    A quiet place for your reading journey.
                </p>
            </footer>
        </div>
    );
}
