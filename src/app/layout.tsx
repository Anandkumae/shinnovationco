export const dynamic = 'force-dynamic';

import type {Metadata} from 'next';
import { Toaster } from "@/components/ui/toaster"
import './globals.css';
import SafeHydrate from '@/components/safe-hydrate';
import Chatbot from '@/components/chatbot';

export const metadata: Metadata = {
  title: 'The Shinnovation Co.',
  description: 'On-demand Home Services You Can Trust',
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
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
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
