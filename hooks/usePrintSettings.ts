"use client";

import { useState, useEffect } from "react";
import {
    PrintSettings,
    DEFAULT_PRINT_SETTINGS,
    validatePrintSettings,
} from "@/lib/printSettings";

const STORAGE_KEY = "easyqr_print_settings";

export function usePrintSettings() {
    const [settings, setSettings] = useState<PrintSettings>(DEFAULT_PRINT_SETTINGS);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isLoaded, setIsLoaded] = useState(false);

    // Load from localStorage on mount
    useEffect(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) {
                const parsed = JSON.parse(stored);
                // Basic validation to ensure shape is correct, otherwise fallback to defaults
                if (parsed && typeof parsed === "object") {
                    setSettings({ ...DEFAULT_PRINT_SETTINGS, ...parsed });
                }
            }
        } catch (e) {
            console.error("Failed to load print settings", e);
        } finally {
            setIsLoaded(true);
        }
    }, []);

    // Save to localStorage whenever settings change, if valid
    useEffect(() => {
        if (!isLoaded) return;

        const validation = validatePrintSettings(settings);
        setErrors(validation.errors);

        if (validation.success) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
        }
    }, [settings, isLoaded]);

    const updateSettings = (updates: Partial<PrintSettings>) => {
        setSettings((prev) => ({ ...prev, ...updates }));
    };

    const resetSettings = () => {
        setSettings(DEFAULT_PRINT_SETTINGS);
    };

    return {
        settings,
        updateSettings,
        errors,
        resetSettings,
        isLoaded,
    };
}
