"use client";

import { useEffect, useState, useCallback } from "react";
import { connectToQz, disconnectFromQz, isQzConnected, getQzVersion } from "@/lib/qzPrinter";

export interface QzTrayState {
    isConnected: boolean;
    isConnecting: boolean;
    error: string | null;
    version: string | null;
}

export function useQzTray() {
    const [state, setState] = useState<QzTrayState>({
        isConnected: false,
        isConnecting: false,
        error: null,
        version: null,
    });

    const connect = useCallback(async () => {
        // Skip if already connected or connecting
        if (state.isConnected || state.isConnecting) {
            console.log('Already connected or connecting, skipping...');
            return;
        }

        console.log('🚀 useQzTray: Starting connection...');
        setState(prev => ({ ...prev, isConnecting: true, error: null }));

        try {
            console.log('📡 useQzTray: Calling connectToQz...');
            await connectToQz();
            console.log('✅ useQzTray: Connected! Getting version...');
            const version = await getQzVersion();
            console.log('✅ useQzTray: Got version:', version);
            setState({
                isConnected: true,
                isConnecting: false,
                error: null,
                version,
            });
        } catch (error) {
            console.error('❌ useQzTray: Connection failed:', error);
            let errorMessage = 'Failed to connect to QZ Tray';

            if (error instanceof Error) {
                errorMessage = error.message;
                console.error('Error details:', error.stack);
            }

            // Add helpful error messages
            if (errorMessage.includes('Connection') || errorMessage.includes('ECONNREFUSED')) {
                errorMessage = 'QZ Tray is not running. Please start QZ Tray application.';
            } else if (errorMessage.includes('cancelled')) {
                errorMessage = 'Connection cancelled. Please allow the connection when QZ Tray asks for permission.';
            } else if (errorMessage.includes('Certificate')) {
                errorMessage = 'Certificate error. This should not happen with demo cert.';
            }

            setState({
                isConnected: false,
                isConnecting: false,
                error: errorMessage,
                version: null,
            });
        }
    }, [state.isConnected, state.isConnecting]);

    const disconnect = useCallback(async () => {
        try {
            await disconnectFromQz();
            setState({
                isConnected: false,
                isConnecting: false,
                error: null,
                version: null,
            });
        } catch (error) {
            console.error('Failed to disconnect:', error);
        }
    }, []);

    // Check connection status on mount, but DO NOT auto-connect
    useEffect(() => {
        let mounted = true;

        const checkConnection = async () => {
            if (isQzConnected()) {
                console.log('✅ useQzTray: Already connected (active session)');
                try {
                    const version = await getQzVersion();
                    if (mounted) {
                        setState({
                            isConnected: true,
                            isConnecting: false,
                            error: null,
                            version,
                        });
                    }
                } catch (e) {
                    console.warn('Failed to get version despite active connection', e);
                }
            }
        };

        checkConnection();

        return () => {
            mounted = false;
        };
    }, []);

    return {
        ...state,
        connect,
        disconnect,
    };
}
