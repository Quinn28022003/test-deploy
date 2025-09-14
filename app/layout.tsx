import './globals.css';
import type { ReactNode } from 'react';

export const metadata = {
    title: 'Test Deploy',
    description: 'A minimal Next.js app scaffolded for Vercel deployment'
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en">
            <body>
                <main>{children}</main>
            </body>
        </html>
    );
}
