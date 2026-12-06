import { router } from "@inertiajs/react";
import { useEffect, useRef } from "react";
import { toast } from "sonner";

import type { ToastMessage } from "../types";

interface Props {
    initialMessage?: ToastMessage | null;
}

function showToast(message?: ToastMessage | null) {
    if (!message) return;

    switch (message.type) {
        case "success":
            toast.success(message.message);
            break;

        case "error":
            toast.error(message.message);
            break;

        case "warning":
            toast.warning(message.message);
            break;

        case "info":
            toast.info(message.message);
            break;
    }
}

export default function FlashToast({ initialMessage }: Props) {
    const initialized = useRef(false);

    useEffect(() => {
        if (!initialized.current) {
            initialized.current = true;
            showToast(initialMessage);
        }

        return router.on("success", (event) => {
            const message = event.detail.page.props.toast as
                ToastMessage | null | undefined;

            showToast(message);
        });
    }, [initialMessage]);

    return null;
}
