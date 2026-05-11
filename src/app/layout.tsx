import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'SpendSight — AI Spend Audit for Startups',
  description: 'Free instant AI tool audit. Find exactly where your team is overpaying on Cursor, Claude, ChatGPT, and more — in 2 minutes.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'),
  openGraph: {
    title: 'SpendSight — AI Spend Audit for Startups',
    description: 'Find out if your team is overpaying for AI tools. Free 2-minute audit.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SpendSight — AI Spend Audit for Startups',
    description: 'Find out if your team is overpaying for AI tools. Free 2-minute audit.',
  },
};

import FirebaseAnalytics from '@/components/FirebaseAnalytics';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <FirebaseAnalytics />
        {children}
      </body>
    </html>
  );
}
