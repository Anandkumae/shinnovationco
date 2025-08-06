import type {Metadata} from 'next';
import { Toaster } from "@/components/ui/toaster"
import './globals.css';
import SafeHydrate from '@/components/safe-hydrate';
import Chatbot from '@/components/chatbot';

export const metadata: Metadata = {
  title: 'Service Hub',
  description: 'Professional Services at Your Doorstep',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&family=Playfair+Display:wght@700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <SafeHydrate>
          {children}
          <Chatbot />
          <Toaster />
        </SafeHydrate>
      </body>
    </html>
  );
}
