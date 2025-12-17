import QRCode from 'qrcode';

export type QrData = {
    id: string;
    text: string;
    createdAt: number;
};

export type QrOptions = {
    width?: number;
    margin?: number;
    color?: {
        dark?: string;
        light?: string;
    };
};

export const generateQrDataUrl = async (text: string, options?: QrOptions): Promise<string> => {
    try {
        return await QRCode.toDataURL(text, {
            width: options?.width || 300,
            margin: options?.margin || 4,
            color: {
                dark: options?.color?.dark || '#000000',
                light: options?.color?.light || '#ffffff',
            },
        });
    } catch (err) {
        console.error('Error generating QR code', err);
        return '';
    }
};
