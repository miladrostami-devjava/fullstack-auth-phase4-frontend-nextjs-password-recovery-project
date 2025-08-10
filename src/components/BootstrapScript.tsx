// src/components/BootstrapScript.tsx
"use client";
import { useEffect } from "react";

export default function BootstrapScript() {
    useEffect(() => {
        // بارگذاری داینامیک فقط در مرورگر
        import("bootstrap/dist/js/bootstrap.bundle.min.js")
            .then(() => {
                // Bootstrap JS loaded
            })
            .catch((err) => {
                console.error("Failed to load bootstrap JS:", err);
            });
    }, []);

    return null;
}
