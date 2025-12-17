import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { QrData, generateQrDataUrl } from '@/lib/qr';
import { Trash2, Printer } from 'lucide-react';
import Image from 'next/image';

interface QrCardProps {
    data: QrData;
    onDelete: (id: string) => void;
}

export const QrCard: React.FC<QrCardProps> = ({ data, onDelete }) => {
    const [qrUrl, setQrUrl] = useState<string>('');

    useEffect(() => {
        generateQrDataUrl(data.text).then(setQrUrl);
    }, [data.text]);

    return (
        <Card className="overflow-hidden">
            <CardContent className="p-4 flex flex-col items-center justify-center bg-white">
                {qrUrl ? (
                    <div className="relative w-48 h-48">
                        <Image
                            src={qrUrl}
                            alt={`QR code for ${data.text}`}
                            fill
                            className="object-contain"
                        />
                    </div>
                ) : (
                    <div className="w-48 h-48 bg-gray-100 animate-pulse rounded" />
                )}
                <p className="mt-2 text-sm font-medium text-center truncate w-full" title={data.text}>
                    {data.text}
                </p>
                <p className="text-xs text-muted-foreground">
                    {new Date(data.createdAt).toLocaleDateString()}
                </p>
            </CardContent>
            <CardFooter className="p-2 bg-muted/50 flex justify-between">
                <Button variant="ghost" size="icon" onClick={() => onDelete(data.id)} className="text-destructive hover:text-destructive hover:bg-destructive/10">
                    <Trash2 className="h-4 w-4" />
                </Button>
            </CardFooter>
        </Card>
    );
};
