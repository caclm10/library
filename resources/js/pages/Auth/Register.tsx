import type { SubmitEvent } from "react";
import { Head, Link, useForm } from "@inertiajs/react";

import AuthLayout from "../../layouts/auth-layout";
import Input from "../../components/input";
import Button from "../../components/button";

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: "",
        username: "",
        password: "",
    });

    function submit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        post("/register", {
            onFinish: () => reset("password"),
        });
    }

    return (
        <AuthLayout
            title="Create an account"
            description="Enter your details to get started"
        >
            <Head title="Register" />

            <form onSubmit={submit} className="flex flex-col gap-4">
                <Input
                    label="Name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    autoComplete="name"
                    value={data.name}
                    onChange={(event) => setData("name", event.target.value)}
                    error={errors.name}
                    disabled={processing}
                    required
                    autoFocus
                />

                <Input
                    label="Username"
                    name="username"
                    type="text"
                    placeholder="Choose a username"
                    autoComplete="username"
                    autoCapitalize="none"
                    spellCheck={false}
                    value={data.username}
                    onChange={(event) =>
                        setData("username", event.target.value.toLowerCase())
                    }
                    error={errors.username}
                    disabled={processing}
                    minLength={3}
                    maxLength={30}
                    pattern="[a-z0-9_]+"
                    title="Use only letters, numbers, and underscores."
                    required
                />

                <Input
                    label="Password"
                    name="password"
                    type="password"
                    placeholder="At least 6 characters"
                    autoComplete="new-password"
                    value={data.password}
                    onChange={(event) =>
                        setData("password", event.target.value)
                    }
                    error={errors.password}
                    disabled={processing}
                    minLength={6}
                    required
                />

                <Button
                    type="submit"
                    processing={processing}
                    processingText="Creating account..."
                >
                    Create account
                </Button>
            </form>

            <p className="text-center text-xs text-muted-foreground">
                Already have an account?{" "}
                <Link
                    href="/login"
                    className="font-medium text-foreground hover:underline"
                >
                    Sign in
                </Link>
            </p>
        </AuthLayout>
    );
}
