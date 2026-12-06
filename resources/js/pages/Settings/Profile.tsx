import type { SubmitEvent } from "react";
import { useForm, usePage } from "@inertiajs/react";

import SettingsLayout from "../../layouts/settings-layout";
import Input from "../../components/input";
import Button from "../../components/button";

import type { SharedProps } from "../../types";

export default function Profile() {
    const { auth } = usePage<SharedProps>().props;
    const user = auth.user!;

    const { data, setData, patch, processing, errors, isDirty, setDefaults } =
        useForm({
            name: user.name,
            username: user.username,
        });

    function submit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        patch("/settings/profile", {
            preserveScroll: true,
            onSuccess: (page) => {
                const { auth } = page.props as SharedProps;

                if (auth.user) {
                    const updated = {
                        name: auth.user.name,
                        username: auth.user.username,
                    };

                    setData(updated);
                    setDefaults(updated);
                }
            },
        });
    }

    return (
        <SettingsLayout title="Profile">
            <form
                onSubmit={submit}
                className="flex flex-col gap-5 rounded-xl border border-border bg-card p-5"
            >
                <div className="flex flex-col gap-1">
                    <h2 className="text-lg font-semibold tracking-tight">
                        Profile Information
                    </h2>

                    <p className="text-sm text-muted-foreground">
                        Update your name and username.
                    </p>
                </div>

                <Input
                    label="Name"
                    name="name"
                    type="text"
                    value={data.name}
                    onChange={(event) => setData("name", event.target.value)}
                    error={errors.name}
                    autoComplete="name"
                    maxLength={255}
                    required
                />

                <div className="flex flex-col gap-1.5">
                    <Input
                        label="Username"
                        name="username"
                        type="text"
                        value={data.username}
                        onChange={(event) =>
                            setData(
                                "username",
                                event.target.value.toLowerCase(),
                            )
                        }
                        error={errors.username}
                        autoComplete="username"
                        autoCapitalize="none"
                        spellCheck={false}
                        minLength={3}
                        maxLength={30}
                        pattern="[a-z0-9_]+"
                        required
                    />

                    <p className="text-xs text-muted-foreground">
                        Use 3–30 characters with letters, numbers, and
                        underscores.
                    </p>
                </div>

                <div className="flex items-center justify-end">
                    <Button
                        type="submit"
                        processing={processing}
                        processingText="Saving..."
                        disabled={!isDirty}
                    >
                        Save Changes
                    </Button>
                </div>
            </form>
        </SettingsLayout>
    );
}
