import type { SubmitEvent } from "react";
import { Head, Link, useForm } from "@inertiajs/react";

import AuthLayout from "../../layouts/auth-layout";
import Input from "../../components/input";
import Button from "../../components/button";

export default function Login() {
    const { data, setData, post, processing, errors, reset } = useForm({
        username: "",
        password: "",
        remember: false,
    });

    function submit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        post("/login", {
            onFinish: () => reset("password"),
        });
    }

    return (
        <AuthLayout
            title="Welcome back"
            description="Sign in to your personal library"
        >
            <Head title="Login" />

            <form onSubmit={submit} className="flex flex-col gap-4">
                <Input
                    label="Username"
                    name="username"
                    type="text"
                    placeholder="Enter your username"
                    autoComplete="username"
                    autoCapitalize="none"
                    spellCheck={false}
                    value={data.username}
                    onChange={(event) =>
                        setData("username", event.target.value)
                    }
                    error={errors.username}
                    disabled={processing}
                    required
                    autoFocus
                />

                <Input
                    label="Password"
                    name="password"
                    type="password"
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    value={data.password}
                    onChange={(event) =>
                        setData("password", event.target.value)
                    }
                    error={errors.password}
                    disabled={processing}
                    required
                />

                <label className="flex cursor-pointer items-center gap-2">
                    <input
                        type="checkbox"
                        name="remember"
                        checked={data.remember}
                        onChange={(event) =>
                            setData("remember", event.target.checked)
                        }
                        disabled={processing}
                        className="size-4 rounded accent-primary"
                    />

                    <span className="text-xs text-muted-foreground">Remember me</span>
                </label>

                <Button
                    type="submit"
                    processing={processing}
                    processingText="Signing in..."
                >
                    Sign in
                </Button>
            </form>

            <p className="text-center text-xs text-muted-foreground">
                Don't have an account?{" "}
                <Link
                    href="/register"
                    className="font-medium text-foreground hover:underline"
                >
                    Create an account
                </Link>
            </p>
        </AuthLayout>
    );
}
