import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { UrgencyBanner } from '../components/UrgencyBanner';
import { StickyCallBar } from '../components/StickyCallBar';
import { businessInfo } from '../components/seo/businessInfo';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'SN6 Roof Care - Flat Roof Specialists in Swindon',
    template: '%s | SN6 Roof Care'
  },
  description: 'Professional flat roof services in Swindon. Flat roof repair, replacement, inspection, and maintenance. Free quotes and emergency services available.',
  keywords: ['flat roof', 'Swindon', 'roof repair', 'roof replacement', 'flat roof inspection', 'flat roof maintenance'],
  authors: [{ name: 'SN6 Roof Care' }],
  creator: 'SN6 Roof Care',
  publisher: 'SN6 Roof Care',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://sn6roofcare.co.uk'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: 'https://sn6roofcare.co.uk',
    title: 'SN6 Roof Care - Flat Roof Specialists in Swindon',
    description: 'Professional flat roof services in Swindon. Flat roof repair, replacement, inspection, and maintenance. Free quotes and emergency services available.',
    siteName: 'SN6 Roof Care',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SN6 Roof Care - Flat Roof Specialists in Swindon',
    description: 'Professional flat roof services in Swindon. Flat roof repair, replacement, inspection, and maintenance. Free quotes and emergency services available.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className={inter.className}>
        <UrgencyBanner />
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-grow pb-20 md:pb-0">
            {children}
          </main>
          <Footer />
        </div>
        <StickyCallBar 
          phone={businessInfo.phone} 
          whatsapp={businessInfo.whatsapp} 
        />
      </body>
    </html>
  );
}
