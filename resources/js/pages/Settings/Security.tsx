import type { SubmitEvent } from "react";
import { useForm } from "@inertiajs/react";

import SettingsLayout from "../../layouts/settings-layout";
import Input from "../../components/input";
import Button from "../../components/button";

export default function Security() {
    const { data, setData, patch, processing, errors, reset, clearErrors } =
        useForm({
            current_password: "",
            password: "",
        });

    function submit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        patch("/settings/password", {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    }

    return (
        <SettingsLayout title="Security">
            <form
                onSubmit={submit}
                className="flex flex-col gap-5 rounded-xl border border-border bg-card p-5"
            >
                <div className="flex flex-col gap-1">
                    <h2 className="text-lg font-semibold tracking-tight">
                        Change Password
                    </h2>

                    <p className="text-sm text-muted-foreground">
                        Update your account password.
                    </p>
                </div>

                <Input
                    label="Current Password"
                    name="current_password"
                    type="password"
                    value={data.current_password}
                    onChange={(event) => {
                        setData("current_password", event.target.value);
                        clearErrors("current_password");
                    }}
                    error={errors.current_password}
                    autoComplete="current-password"
                    required
                />

                <div className="flex flex-col gap-1.5">
                    <Input
                        label="New Password"
                        name="password"
                        type="password"
                        value={data.password}
                        onChange={(event) => {
                            setData("password", event.target.value);
                            clearErrors("password");
                        }}
                        error={errors.password}
                        autoComplete="new-password"
                        minLength={6}
                        required
                    />

                    <p className="text-xs text-muted-foreground">
                        Use at least 6 characters.
                    </p>
                </div>

                <div className="flex items-center justify-end">
                    <Button
                        type="submit"
                        processing={processing}
                        processingText="Updating..."
                        disabled={
                            !data.current_password || data.password.length < 6
                        }
                    >
                        Update Password
                    </Button>
                </div>
            </form>
        </SettingsLayout>
    );
}
