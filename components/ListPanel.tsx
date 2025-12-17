import React from 'react';
import { QrData } from '@/lib/qr';
import { QrCard } from './QrCard';
import { Button } from '@/components/ui/button';
import { Printer } from 'lucide-react';
import Link from 'next/link';

interface ListPanelProps {
    items: QrData[];
    onDelete: (id: string) => void;
}

export const ListPanel: React.FC<ListPanelProps> = ({ items, onDelete }) => {
    if (items.length === 0) {
        return (
            <div className="text-center p-8 text-muted-foreground border-2 border-dashed rounded-lg">
                No QR codes added yet.
            </div>
        );
    }

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">QR Codes ({items.length})</h2>
                <Link href="/print">
                    <Button variant="outline">
                        <Printer className="mr-2 h-4 w-4" /> Print View
                    </Button>
                </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {items.map((item) => (
                    <QrCard key={item.id} data={item} onDelete={onDelete} />
                ))}
            </div>
        </div>
    );
};
