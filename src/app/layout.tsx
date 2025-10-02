import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Toaster } from '@/components/ui/toaster';
import { CartProvider } from '@/contexts/CartContext';
import { UserProvider } from '@/contexts/UserContext';
import { SessionTrackingProvider } from '@/contexts/SessionTrackingContext';
import { AgentProvider } from '@/contexts/AgentContext';

export const metadata: Metadata = {
  title: 'Fresh Basket',
  description: 'An online store for fresh produce.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased flex flex-col min-h-screen">
        <UserProvider>
          <CartProvider>
            <SessionTrackingProvider>
              <AgentProvider>
                <Header />
                <main className="flex-grow">
                  <div className="container mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8 py-8 md:py-12">
                    {children}
                  </div>
                </main>
                <Footer />
                <Toaster />
              </AgentProvider>
            </SessionTrackingProvider>
          </CartProvider>
        </UserProvider>
      </body>
    </html>
  );
}
