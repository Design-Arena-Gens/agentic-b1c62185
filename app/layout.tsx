import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Soaring Embrace',
  description: 'An illustrated romantic moment rendered with layered gradients and painterly shapes.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-100 antialiased min-h-screen">{children}</body>
    </html>
  );
}
