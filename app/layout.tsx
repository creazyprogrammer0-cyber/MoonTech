import type { Metadata } from 'next';
import {
  Plus_Jakarta_Sans,
  Playfair_Display,
  Inter,
  Montserrat,
  Zilla_Slab,
  Play,
} from 'next/font/google';
import './globals.css';
import './zeetech.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700', '900'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-montserrat',
  display: 'swap',
});

const zilla = Zilla_Slab({
  subsets: ['latin'],
  weight: ['700'],
  variable: '--font-zilla',
  display: 'swap',
});

const play = Play({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-play',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'MoonTech — Full-Stack Digital Product Studio',
  description:
    'MoonTech designs, builds, tests, and scales web platforms, mobile apps, and AI tools under one senior engineering roof.',
  openGraph: {
    title: 'MoonTech — Full-Stack Digital Product Studio',
    description:
      'MoonTech designs, builds, tests, and scales web platforms, mobile apps, and AI tools under one senior engineering roof.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MoonTech — Full-Stack Digital Product Studio',
    description:
      'MoonTech designs, builds, tests, and scales web platforms, mobile apps, and AI tools under one senior engineering roof.',
  },
};

import ClientRoot from '@/components/ClientRoot';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${jakarta.variable} ${playfair.variable} ${inter.variable} ${montserrat.variable} ${zilla.variable} ${play.variable}`}
    >
      <body suppressHydrationWarning>
        <ClientRoot>{children}</ClientRoot>
      </body>
    </html>
  );
}
