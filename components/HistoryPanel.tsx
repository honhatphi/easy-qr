import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';

interface HistoryPanelProps {
    count: number;
    onClear: () => void;
}

export const HistoryPanel: React.FC<HistoryPanelProps> = ({ count, onClear }) => {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">History Storage</CardTitle>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={onClear}
                    disabled={count === 0}
                    className="text-destructive hover:text-destructive"
                >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Clear All
                </Button>
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{count}</div>
                <p className="text-xs text-muted-foreground">
                    Items stored in browser
                </p>
            </CardContent>
        </Card>
    );
};
