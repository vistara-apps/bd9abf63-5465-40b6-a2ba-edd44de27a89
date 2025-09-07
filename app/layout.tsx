import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Liquidity Compass - Navigate Crypto Markets',
  description: 'AI-driven navigator for crypto traders and DeFi users to find optimal liquidity and deployment strategies.',
  keywords: ['DeFi', 'liquidity', 'crypto', 'trading', 'Base', 'miniapp'],
  authors: [{ name: 'Liquidity Compass Team' }],
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
