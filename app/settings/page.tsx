"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { usePrintSettings } from "@/hooks/usePrintSettings";
import { useQzTray } from "@/hooks/useQzTray";
import { listPrinters, findLabelPrinters } from "@/lib/qzPrinter";
import Link from "next/link";
import { ArrowLeft, RotateCcw, Printer, RefreshCw } from "lucide-react";
import { useState, useEffect } from "react";

export default function SettingsPage() {
    const { settings, updateSettings, errors, resetSettings, isLoaded } = usePrintSettings();
    const qzTray = useQzTray();
    const [printers, setPrinters] = useState<string[]>([]);
    const [isLoadingPrinters, setIsLoadingPrinters] = useState(false);

    // Load printers when QZ Tray connects, ONLY if no printer is selected
    useEffect(() => {
        if (qzTray.isConnected && !settings.printerName) {
            loadPrinters();
        }
    }, [qzTray.isConnected, settings.printerName]);

    const loadPrinters = async () => {
        setIsLoadingPrinters(true);
        try {
            const availablePrinters = await listPrinters();
            setPrinters(availablePrinters);
        } catch (error) {
            console.error('Failed to load printers:', error);
        } finally {
            setIsLoadingPrinters(false);
        }
    };

    const autoDetectPrinter = async () => {
        setIsLoadingPrinters(true);
        try {
            const labelPrinters = await findLabelPrinters();
            if (labelPrinters.length > 0) {
                updateSettings({ printerName: labelPrinters[0] });
            }
        } catch (error) {
            console.error('Failed to auto-detect:', error);
        } finally {
            setIsLoadingPrinters(false);
        }
    };

    if (!isLoaded) {
        return <div className="p-8 text-center text-muted-foreground">Loading settings...</div>;
    }

    return (
        <div className="container max-w-2xl py-8 space-y-8">
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" asChild>
                    <Link href="/">
                        <ArrowLeft className="w-4 h-4" />
                    </Link>
                </Button>
                <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Print Layout</CardTitle>
                    <CardDescription>
                        Configure how QR codes are printed. Changes are saved automatically.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium leading-none">Layout Width (px)</label>
                            <Input
                                type="number"
                                value={settings.width}
                                onChange={(e) => updateSettings({ width: Number(e.target.value) })}
                                className={errors.width ? "border-red-500" : ""}
                            />
                            <p className="text-xs text-muted-foreground">
                                ≈ {Math.round(settings.width / 3.78)}mm
                            </p>
                            {errors.width && <p className="text-xs text-red-500">{errors.width}</p>}
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium leading-none">Layout Height (px)</label>
                            <Input
                                type="number"
                                value={settings.height}
                                onChange={(e) => updateSettings({ height: Number(e.target.value) })}
                                className={errors.height ? "border-red-500" : ""}
                            />
                            <p className="text-xs text-muted-foreground">
                                ≈ {Math.round(settings.height / 3.78)}mm
                            </p>
                            {errors.height && <p className="text-xs text-red-500">{errors.height}</p>}
                        </div>
                    </div>
                    <p className="text-xs text-muted-foreground">
                        Enter the size of the print layout in pixels (e.g., 300x190). This corresponds to the size of a single label or page.
                    </p>

                    <div className="pt-4 border-t space-y-4">
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <label className="text-sm font-medium leading-none">Printer Connection</label>
                                <div className="flex items-center gap-2">
                                    {qzTray.isConnected ? (
                                        <span className="text-xs text-green-600 flex items-center gap-1">
                                            <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                                            Connected v{qzTray.version}
                                        </span>
                                    ) : qzTray.isConnecting ? (
                                        <span className="text-xs text-yellow-600">Connecting...</span>
                                    ) : (
                                        <span className="text-xs text-red-600">Not connected</span>
                                    )}
                                </div>
                            </div>

                            {!qzTray.isConnected ? (
                                <div className="space-y-2">
                                    <Button
                                        onClick={() => qzTray.connect()}
                                        disabled={qzTray.isConnecting}
                                        className="w-full"
                                    >
                                        {qzTray.isConnecting ? 'Connecting...' : 'Connect to QZ Tray'}
                                    </Button>
                                    <p className="text-xs text-muted-foreground">
                                        Click to connect. You may see a security prompt from QZ Tray.
                                        {qzTray.error && <span className="block text-red-600 mt-1">{qzTray.error}</span>}
                                    </p>
                                </div>
                            ) : (
                                <div className="space-y-2">
                                    <div className="flex gap-2">
                                        <select
                                            className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                            value={settings.printerName || ''}
                                            onChange={(e) => updateSettings({ printerName: e.target.value })}
                                            disabled={printers.length === 0}
                                        >
                                            <option value="">Select a printer...</option>
                                            {printers.map(printer => (
                                                <option key={printer} value={printer}>{printer}</option>
                                            ))}
                                        </select>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={loadPrinters}
                                            disabled={isLoadingPrinters}
                                            title="Refresh printers"
                                        >
                                            <RefreshCw className={`w-4 h-4 ${isLoadingPrinters ? 'animate-spin' : ''}`} />
                                        </Button>
                                    </div>

                                    <Button
                                        variant="secondary"
                                        size="sm"
                                        onClick={autoDetectPrinter}
                                        disabled={isLoadingPrinters}
                                        className="w-full"
                                    >
                                        <Printer className="w-4 h-4 mr-2" />
                                        Auto-detect Label Printer
                                    </Button>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="pt-4 flex justify-end">
                        <Button variant="outline" size="sm" onClick={resetSettings}>
                            <RotateCcw className="w-4 h-4 mr-2" />
                            Reset to Defaults
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
