import "../css/app.css";

import { createInertiaApp } from "@inertiajs/react";

import GlobalToaster from "./components/global-toaster";
import FlashToast from "./components/flash-toast";
import { initializeAppearance } from "./hooks/use-appearance";

import type { SharedProps } from "./types";

initializeAppearance();

void createInertiaApp<SharedProps>({
    serverHead: true,

    progress: {
        color: "#45604b",
    },

    withApp: (app, { page }) => (
        <>
            {app}

            <GlobalToaster />

            <FlashToast initialMessage={page.props.toast} />
        </>
    ),
});
