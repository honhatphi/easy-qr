export interface PrintSettings {
    width: number;
    height: number;
    printerName?: string; // Name of the printer to use with QZ Tray
}

// Default print settings for label size
// 200x200px ≈ 53mm x 53mm at 96 DPI
export const DEFAULT_PRINT_SETTINGS: PrintSettings = {
    width: 200, // px
    height: 200, // px
    printerName: undefined, // No default printer
};

export interface ValidationResult {
    success: boolean;
    errors: Record<string, string>;
}

export function validatePrintSettings(settings: PrintSettings): ValidationResult {
    const errors: Record<string, string> = {};

    if (!settings.width || settings.width <= 0) {
        errors.width = "Width must be greater than 0";
    }

    if (!settings.height || settings.height <= 0) {
        errors.height = "Height must be greater than 0";
    }

    return {
        success: Object.keys(errors).length === 0,
        errors,
    };
}
