import QRCode from 'qrcode';

export interface LabelOptions {
    width: number;
    height: number;
    text: string;
}

/**
 * Generates a complete label image (QR code + text) on a canvas
 * and returns the Data URL.
 * This ensures the print output matches exactly what is seen on screen.
 */
export async function generateLabelImage(options: LabelOptions): Promise<string> {
    const { width, height, text } = options;

    // Create an off-screen canvas
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    if (!ctx) {
        throw new Error('Could not get canvas context');
    }

    // 1. Fill white background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);

    // 2. Calculate layout
    const padding = 10;
    const fontSize = 14; // approx 10pt
    const gap = 5; // Space between QR and text

    // Calculate max available size for QR
    // We want some padding around the edges
    const maxQrHeight = height - fontSize - gap - (padding * 2);
    const maxQrWidth = width - (padding * 2);

    // Scale down to 70% of available space for aesthetics
    const qrSize = Math.min(maxQrWidth, maxQrHeight) * 0.7;

    // Calculate total content height to center it vertically
    const totalContentHeight = qrSize + gap + fontSize;

    // Starting Y position to center the whole block
    const startY = (height - totalContentHeight) / 2;

    // 3. Generate QR Code
    const qrDataUrl = await QRCode.toDataURL(text, {
        width: qrSize,
        margin: 1,
        color: {
            dark: '#000000',
            light: '#ffffff',
        },
    });

    // 4. Draw QR Code
    await new Promise<void>((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
            // Center horizontally
            const x = (width - qrSize) / 2;
            // Position vertically based on centered block
            const y = startY;

            ctx.drawImage(img, x, y, qrSize, qrSize);
            resolve();
        };
        img.onerror = reject;
        img.src = qrDataUrl;
    });

    // 5. Draw Text
    ctx.fillStyle = '#000000';
    ctx.font = `bold ${fontSize}px Arial`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top'; // Draw from top to make positioning easier

    // Position text below QR code
    const textX = width / 2;
    const textY = startY + qrSize + gap;

    ctx.fillText(text, textX, textY);

    return canvas.toDataURL('image/png');
}
