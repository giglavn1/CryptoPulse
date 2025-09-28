import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';
import { ThemeProvider } from './components/ThemeProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'CryptoPulse - AI-Powered Crypto Informer',
  description: 'Your AI-Powered Crypto Informer for Real-Time Insights and Alerts',
  keywords: 'crypto, cryptocurrency, bitcoin, ethereum, portfolio, alerts, AI, sentiment analysis',
  authors: [{ name: 'CryptoPulse Team' }],
  openGraph: {
    title: 'CryptoPulse - AI-Powered Crypto Informer',
    description: 'Your AI-Powered Crypto Informer for Real-Time Insights and Alerts',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ThemeProvider>
          <Providers>
            {children}
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
