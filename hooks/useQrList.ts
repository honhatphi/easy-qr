import { useState, useEffect, useCallback } from 'react';
import { QrData } from '@/lib/qr';
import { getHistory, saveHistory, clearHistory as clearStorage } from '@/lib/storage';

export const useQrList = () => {
    const [history, setHistory] = useState<QrData[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        setHistory(getHistory());
        setIsLoaded(true);
    }, []);

    useEffect(() => {
        if (isLoaded) {
            saveHistory(history);
        }
    }, [history, isLoaded]);

    const addQr = useCallback((text: string) => {
        const newQr: QrData = {
            id: crypto.randomUUID(),
            text,
            createdAt: Date.now(),
        };
        setHistory((prev) => [newQr, ...prev]);
    }, []);

    const removeQr = useCallback((id: string) => {
        setHistory((prev) => prev.filter((item) => item.id !== id));
    }, []);

    const clearAll = useCallback(() => {
        setHistory([]);
        clearStorage();
    }, []);

    return {
        history,
        addQr,
        removeQr,
        clearAll,
        isLoaded,
    };
};
