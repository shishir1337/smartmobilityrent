"use client";

import { Toaster } from "sonner";

export function ToastProvider() {
    return (
        <Toaster
            position="top-center"
            toastOptions={{
                className:
                    "!bg-white !border !border-surface-100 !shadow-lg !rounded-xl !text-surface-900 !text-sm",
                duration: 4000,
            }}
            richColors
            closeButton
            expand={false}
            visibleToasts={3}
        />
    );
}
