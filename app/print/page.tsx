"use client";

import { useQrList } from "@/hooks/useQrList";
import { usePrintSettings } from "@/hooks/usePrintSettings";
import { useQzTray } from "@/hooks/useQzTray";
import { printBatchLabels } from "@/lib/qzPrinter";
import { generateLabelImage } from "@/lib/labelGenerator";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Printer, AlertCircle, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function PrintPage() {
    const { history, isLoaded: isHistoryLoaded } = useQrList();
    const { settings, isLoaded: isSettingsLoaded } = usePrintSettings();
    const qzTray = useQzTray();
    const [labelImages, setLabelImages] = useState<Record<string, string>>({});
    const [isPrinting, setIsPrinting] = useState(false);
    const [printStatus, setPrintStatus] = useState<string | null>(null);
    const [printError, setPrintError] = useState<string | null>(null);

    useEffect(() => {
        const generateImages = async () => {
            if (!settings.width || !settings.height) return;
            const images: Record<string, string> = {};

            console.log(`🔳 Generating labels with size: ${settings.width}x${settings.height}px`);

            for (const item of history) {
                try {
                    images[item.id] = await generateLabelImage({
                        width: settings.width,
                        height: settings.height,
                        text: item.text
                    });
                } catch (err) {
                    console.error('Failed to generate label image:', err);
                }
            }
            setLabelImages(images);
        };

        if (isHistoryLoaded && isSettingsLoaded) {
            generateImages();
        }
    }, [history, isHistoryLoaded, isSettingsLoaded, settings]);

    if (!isHistoryLoaded || !isSettingsLoaded) return null;

    const handlePrint = async () => {
        if (!settings.printerName) {
            setPrintError('Please select a printer in Settings');
            return;
        }

        if (!qzTray.isConnected) {
            setPrintError('QZ Tray is not connected. Please make sure it is running.');
            return;
        }

        setIsPrinting(true);
        setPrintError(null);
        setPrintStatus('Preparing print job...');

        try {
            // Collect all valid images in order
            const imagesToPrint: string[] = [];
            for (const item of history) {
                if (labelImages[item.id]) {
                    imagesToPrint.push(labelImages[item.id]);
                }
            }

            if (imagesToPrint.length === 0) {
                throw new Error("No labels to print");
            }

            setPrintStatus(`Sending ${imagesToPrint.length} labels to printer...`);

            // Send all images as a single batch job
            await printBatchLabels(
                settings.printerName,
                imagesToPrint,
                {
                    width: settings.width,
                    height: settings.height,
                }
            );

            setPrintStatus(`✅ Successfully sent ${imagesToPrint.length} label(s)`);
            setTimeout(() => setPrintStatus(null), 3000);
        } catch (error) {
            setPrintError(error instanceof Error ? error.message : 'Print failed');
        } finally {
            setIsPrinting(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50/50">
            {/* Header - Fixed Height & Clean Layout */}
            <div className="fixed top-0 left-0 right-0 h-16 bg-white border-b px-6 flex items-center justify-between z-20 shadow-sm">
                <div className="flex items-center gap-4">
                    <Link href="/">
                        <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                            <ArrowLeft className="mr-2 h-4 w-4" /> Back
                        </Button>
                    </Link>
                    <div className="h-6 w-px bg-gray-200" /> {/* Divider */}
                    <h1 className="text-sm font-semibold text-gray-900">Print Preview</h1>
                    <span className="text-xs text-muted-foreground bg-gray-100 px-2 py-1 rounded-full">
                        {history.length} label{history.length !== 1 ? 's' : ''}
                    </span>
                </div>

                <div className="flex items-center gap-4">
                    {/* Connection Status - Minimalist */}
                    <div className={`flex items-center gap-2 text-xs font-medium ${qzTray.isConnected ? 'text-green-600' : 'text-amber-600'}`}>
                        <div className={`w-2 h-2 rounded-full ${qzTray.isConnected ? 'bg-green-600' : 'bg-amber-500'}`} />
                        {qzTray.isConnected ? 'Printer Ready' : 'Printer Disconnected'}
                    </div>

                    {/* Print Action */}
                    {!qzTray.isConnected ? (
                        <Link href="/settings">
                            <Button variant="outline" size="sm" className="border-amber-200 text-amber-700 hover:bg-amber-50 hover:text-amber-800">
                                Connect in Settings
                            </Button>
                        </Link>
                    ) : (
                        <Button
                            onClick={handlePrint}
                            disabled={isPrinting || !settings.printerName}
                            size="sm"
                            className={isPrinting ? "opacity-80" : ""}
                        >
                            <Printer className="mr-2 h-4 w-4" />
                            {isPrinting ? 'Printing...' : 'Print Labels'}
                        </Button>
                    )}
                </div>
            </div>

            {/* Floating Status Toast - Does not affect layout */}
            {(printStatus || printError) && (
                <div className="fixed top-20 left-1/2 -translate-x-1/2 z-30 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className={`px-4 py-2.5 rounded-full shadow-lg border flex items-center gap-3 text-sm font-medium backdrop-blur-sm ${printError
                            ? 'bg-red-50/90 text-red-600 border-red-200'
                            : 'bg-zinc-900/90 text-white border-zinc-800'
                        }`}>
                        {printError ? (
                            <AlertCircle className="w-4 h-4" />
                        ) : printStatus?.includes('✅') ? (
                            <CheckCircle2 className="w-4 h-4 text-green-400" />
                        ) : (
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        )}
                        {printError || printStatus}
                    </div>
                </div>
            )}

            {/* Main Content - Centered & Spaced */}
            <div className="pt-24 pb-12 px-8">
                <div className="flex flex-wrap gap-6 justify-center">
                    {history.map((item) => (
                        <div
                            key={item.id}
                            className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden transition-all hover:shadow-md hover:border-gray-300"
                            style={{
                                width: `${settings.width}px`,
                                height: `${settings.height}px`,
                            }}
                        >
                            {/* Display the generated label image directly */}
                            {labelImages[item.id] ? (
                                <img
                                    src={labelImages[item.id]}
                                    alt={item.text}
                                    className="w-full h-full object-contain"
                                />
                            ) : (
                                <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 gap-2 bg-gray-50">
                                    <div className="w-6 h-6 border-2 border-gray-300 border-t-gray-500 rounded-full animate-spin" />
                                    <span className="text-xs">Rendering...</span>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
