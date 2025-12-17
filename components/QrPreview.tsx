import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { generateQrDataUrl } from '@/lib/qr';
import Image from 'next/image';

interface QrPreviewProps {
    text: string;
}

export const QrPreview: React.FC<QrPreviewProps> = ({ text }) => {
    const [qrUrl, setQrUrl] = useState<string>('');

    useEffect(() => {
        if (text) {
            generateQrDataUrl(text, { width: 400 }).then(setQrUrl);
        } else {
            setQrUrl('');
        }
    }, [text]);

    if (!text) return null;

    return (
        <Card className="w-full max-w-md mx-auto">
            <CardHeader>
                <CardTitle className="text-center">Preview</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center p-6 bg-white rounded-b-lg">
                {qrUrl ? (
                    <div className="relative w-64 h-64">
                        <Image
                            src={qrUrl}
                            alt="QR Preview"
                            fill
                            className="object-contain"
                        />
                    </div>
                ) : (
                    <div className="w-64 h-64 bg-gray-100 animate-pulse rounded" />
                )}
                <p className="mt-4 text-lg font-medium text-center break-all">
                    {text}
                </p>
            </CardContent>
        </Card>
    );
};
