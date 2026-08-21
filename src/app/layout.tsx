import type { Metadata, Viewport } from 'next';
import { Outfit, Work_Sans } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/layout/Providers';
import { Navbar } from '@/components/layout/Navbar';
import { OfflineIndicator } from '@/components/layout/OfflineIndicator';
import { PwaRegister } from '@/components/layout/PwaRegister';
import { InstallPrompt } from '@/components/layout/InstallPrompt';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-outfit',
  display: 'swap',
});

const workSans = Work_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-work-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'FoodChain AI — Place de marché agroalimentaire',
  description:
    'Connectez producteurs et acheteurs en Afrique. Commandez, payez et suivez vos livraisons, même avec une connexion limitée.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'FoodChain AI',
  },
};

export const viewport: Viewport = {
  themeColor: '#15803d',
  width: 'device-width',
  initialScale: 1,
  minimumScale: 1,
  userScalable: false,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${outfit.variable} ${workSans.variable}`}>
      <head>
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
      </head>
      <body className="antialiased">
        <Providers>
          <PwaRegister />
          <OfflineIndicator />
          <Navbar />
          <main className="min-h-[60vh] pb-10">{children}</main>
          <InstallPrompt />
        </Providers>
      </body>
    </html>
  );
}
