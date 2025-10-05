import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/header';
import { Terminal, Youtube } from 'lucide-react';
import { FirebaseClientProvider } from '@/firebase';
import { ThemeProvider } from '@/components/theme-provider';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'ProxyStore',
  description: 'Secure e-commerce for digital proxy server files.',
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
        <link href="https://fonts.googleapis.com/css2?family=Inter&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased min-h-screen flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <FirebaseClientProvider>
            <Header />
            <main className="flex-grow container mx-auto px-4 py-8">
              {children}
            </main>
            <footer className="py-6 mt-12 bg-card border-t">
              <div className="container mx-auto px-4 text-center text-muted-foreground">
                <div className="flex justify-center items-center gap-2 mb-2">
                  <Terminal className="text-primary" />
                  <p className="font-bold text-lg">ProxyStore</p>
                </div>
                <div className="flex justify-center items-center gap-4">
                  <p>&copy; {new Date().getFullYear()} ProxyStore. All rights reserved.</p>
                  <Link href="https://www.youtube.com/@Panel_007" target="_blank" className="flex items-center gap-1 hover:text-primary transition-colors">
                    <Youtube className="w-4 h-4" />
                    <span>Subscribe</span>
                  </Link>
                </div>
              </div>
            </footer>
            <Toaster />
          </FirebaseClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
