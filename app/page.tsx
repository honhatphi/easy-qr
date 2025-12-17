"use client";

import { InputPanel } from "@/components/InputPanel";
import { ListPanel } from "@/components/ListPanel";
import { HistoryPanel } from "@/components/HistoryPanel";
import { useQrList } from "@/hooks/useQrList";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Settings } from "lucide-react";

export default function Home() {
    const { history, addQr, removeQr, clearAll, isLoaded } = useQrList();

    if (!isLoaded) {
        return <div className="p-8 text-center">Loading...</div>;
    }

    return (
        <main className="container mx-auto p-4 md:p-8 space-y-8 max-w-5xl">
            <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="w-full md:w-1/3 space-y-6">
                    <div className="flex items-start justify-between">
                        <div className="space-y-2">
                            <h1 className="text-3xl font-bold tracking-tight">EasyQR</h1>
                            <p className="text-muted-foreground">
                                Generate and print QR codes instantly.
                            </p>
                        </div>
                        <Button variant="ghost" size="icon" asChild>
                            <Link href="/settings">
                                <Settings className="w-5 h-5" />
                            </Link>
                        </Button>
                    </div>

                    <InputPanel onAdd={addQr} />

                    <HistoryPanel count={history.length} onClear={clearAll} />
                </div>

                <div className="w-full md:w-2/3">
                    <ListPanel items={history} onDelete={removeQr} />
                </div>
            </div>
        </main>
    );
}
