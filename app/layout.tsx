import type { Metadata } from 'next';
import { JetBrains_Mono, Space_Mono } from 'next/font/google';
import './globals.css';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/layout/Footer';
import ThemeProvider from '@/components/providers/ThemeProvider';

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://kandapagari.me'),
  title: {
    default: 'Pavan Kumar Kandapagari — Foundation Models & Robotics',
    template: '%s | Pavan Kumar Kandapagari',
  },
  description:
      'Team Lead for Foundation Models at Agile Robots SE. Specializing in Vision-Language-Action models, imitation learning, and distributed training for intelligent robotic agents.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Pavan Kumar Kandapagari',
    description:
      'Team Lead for Foundation Models at Agile Robots SE, Munich. Building intelligent robots that see and act.',
    url: 'https://kandapagari.me',
    siteName: 'Pavan Kumar Kandapagari',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'Pavan Kumar Kandapagari — Foundation Models & Robotics',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@kandapagari',
    title: 'Pavan Kumar Kandapagari — Foundation Models & Robotics',
    description:
      'Team Lead for Foundation Models at Agile Robots SE. Specializing in Vision-Language-Action models, imitation learning, and distributed training for intelligent robotic agents.',
    images: ['/og.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="google-site-verification" content="google8cd2dfcf0b7e156c.html" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  var dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  var applied = theme === 'dark' || (!theme && dark);
                  document.documentElement.setAttribute('data-theme', applied ? 'dark' : 'light');
                  document.body.style.backgroundColor = applied ? '#0a0d0a' : '#f4f1e8';
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className={`${jetbrainsMono.variable} ${spaceMono.variable} font-sans antialiased`}>
        <div className="crt-overlay" aria-hidden="true" />
        <ThemeProvider>
          <Navigation />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
