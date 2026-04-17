import type { Metadata } from 'next';
import { ThemeProvider } from '@/context/ThemeContext';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: '360Vision.ai — Turn Any Camera Into an Intelligent Monitor',
  description:
    '360Vision.ai transforms existing CCTV into AI-powered vision systems for engineering and retail. 99.8% detection accuracy, 24/7 autonomous monitoring, zero hardware replacement.',
  keywords: [
    'computer vision',
    'AI surveillance',
    'CCTV AI',
    'defect detection',
    'PPE compliance',
    'retail analytics',
    'manufacturing AI',
    '360Vision',
  ],
  icons: {
    icon: '/images/Favicon.png',
    shortcut: '/images/Favicon.png',
    apple: '/images/Favicon.png',
  },
  openGraph: {
    title: '360Vision.ai — Turn Any Camera Into an Intelligent Monitor',
    description:
      'Real‑time defect detection, safety enforcement, and operations intelligence — at 99.8% accuracy.',
    type: 'website',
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
