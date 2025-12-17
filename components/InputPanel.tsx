import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

interface InputPanelProps {
    onAdd: (text: string) => void;
}

export const InputPanel: React.FC<InputPanelProps> = ({ onAdd }) => {
    const [text, setText] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (text.trim()) {
            onAdd(text.trim());
            setText('');
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Add QR Code</CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="flex gap-2">
                    <Input
                        placeholder="Enter text or URL..."
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        className="flex-1"
                    />
                    <Button type="submit" disabled={!text.trim()}>
                        <Plus className="mr-2 h-4 w-4" /> Add
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
};
