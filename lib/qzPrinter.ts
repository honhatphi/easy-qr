import qz from 'qz-tray';

/**
 * QZ Tray Printer Utilities
 * Functions for direct printer control via QZ Tray
 */

// Simplified certificate setup for development
// This allows connection without strict certificate validation
qz.security.setCertificatePromise(function (resolve: any, reject: any) {
    // For development - use empty/bypass certificate
    resolve();
});

/**
 * Connect to QZ Tray service
 */
export async function connectToQz(): Promise<void> {
    try {
        console.log('🔌 Attempting to connect to QZ Tray...');
        console.log('QZ Tray websocket status:', qz.websocket.isActive());

        if (!qz.websocket.isActive()) {
            console.log('Connecting to QZ Tray websocket...');
            await qz.websocket.connect();
            console.log('✅ Connected to QZ Tray successfully');
        } else {
            console.log('ℹ️ Already connected to QZ Tray');
        }
    } catch (error) {
        console.error('❌ Failed to connect to QZ Tray:', error);
        console.error('Error type:', typeof error);
        console.error('Error details:', JSON.stringify(error, null, 2));
        throw error;
    }
}

/**
 * Disconnect from QZ Tray service
 */
export async function disconnectFromQz(): Promise<void> {
    if (qz.websocket.isActive()) {
        await qz.websocket.disconnect();
    }
}

/**
 * Check if QZ Tray is connected
 */
export function isQzConnected(): boolean {
    return qz.websocket.isActive();
}

/**
 * Get list of available printers
 */
export async function listPrinters(): Promise<string[]> {
    try {
        await connectToQz();
        return await qz.printers.find();
    } catch (error) {
        console.error('Failed to list printers:', error);
        throw new Error('Could not get printer list. Make sure QZ Tray is running.');
    }
}

/**
 * Find printers that match a pattern (e.g., label printers)
 */
export async function findLabelPrinters(): Promise<string[]> {
    const allPrinters = await listPrinters();
    // Common label printer keywords
    const keywords = ['xp', 'xprinter', 'label', 'zebra', 'thermal'];
    return allPrinters.filter(name =>
        keywords.some(keyword => name.toLowerCase().includes(keyword))
    );
}

/**
 * Print a complete label image
 */
export async function printLabelImage(
    printerName: string,
    labelImageDataUrl: string,
    options: {
        width: number;  // in pixels
        height: number; // in pixels
    }
): Promise<void> {
    return printBatchLabels(printerName, [labelImageDataUrl], options);
}

/**
 * Print multiple label images in a single job
 * This reduces the number of security popups to just one per batch
 */
export async function printBatchLabels(
    printerName: string,
    labelImages: string[],
    options: {
        width: number;  // in pixels
        height: number; // in pixels
    }
): Promise<void> {
    try {
        await connectToQz();

        // Convert dimensions to mm (assuming 96 DPI: 1mm = 3.78px)
        const widthMm = Math.round(options.width / 3.78);
        const heightMm = Math.round(options.height / 3.78);

        console.log(`📐 Print batch layout: ${options.width}px x ${options.height}px (${widthMm}mm x ${heightMm}mm)`);
        console.log(`📄 Batch size: ${labelImages.length} labels`);

        const config = qz.configs.create(printerName, {
            size: { width: widthMm, height: heightMm },
            units: 'mm',
            scaleContent: true, // Scale image to fit paper size
        });

        const printData = labelImages.map(img => ({
            type: 'pixel',
            format: 'image',
            flavor: 'base64',
            data: img.split(',')[1],
        }));

        console.log('🖨️ Sending batch to printer:', printerName);
        await qz.print(config, printData);
        console.log('✅ Batch print job sent successfully');
    } catch (error) {
        console.error('❌ Batch print failed:', error);
        throw new Error(`Failed to print batch: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
}

/**
 * Print HTML content (alternative method)
 */
export async function printHtml(
    printerName: string,
    htmlContent: string,
    options: {
        width: number;
        height: number;
    }
): Promise<void> {
    try {
        await connectToQz();

        const widthMm = Math.round(options.width / 3.78);
        const heightMm = Math.round(options.height / 3.78);

        const config = qz.configs.create(printerName, {
            size: { width: widthMm, height: heightMm },
            units: 'mm',
            margins: { top: 0, right: 0, bottom: 0, left: 0 },
        });

        const printData = [{
            type: 'html',
            format: 'plain',
            data: htmlContent
        }];

        await qz.print(config, printData);
    } catch (error) {
        console.error('Print HTML failed:', error);
        throw new Error(`Failed to print HTML: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
}

/**
 * Get QZ Tray version
 */
export async function getQzVersion(): Promise<string> {
    try {
        await connectToQz();
        return await qz.api.getVersion();
    } catch (error) {
        throw new Error('QZ Tray not running');
    }
}
