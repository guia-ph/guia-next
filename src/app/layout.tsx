import type { Metadata } from 'next';
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from 'next/font/google';
import { Providers } from '@/components/Providers';

import '@/shared/styles/globals.scss';

/* Bricolage carries every heading; Inter the body; JetBrains the small
   technical labels — eyebrows, row indices, chips. */
const display = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const body = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://guia.team'),
  title: {
    default: 'Guia — Remote engineers and operators from the Philippines',
    template: '%s | Guia',
  },
  description:
    'Guia staffs Philippine-based engineers, technical VAs and admin professionals who keep your hours and report into your team. Same scope of work, up to 70% off payroll. Month to month, onboarding in 15–20 business days.',
  keywords: [
    'remote staffing',
    'Philippines remote team',
    'offshore engineers',
    'technical virtual assistant',
    'virtual assistant Philippines',
    'remote developers',
    'staffing costs',
  ],
  authors: [{ name: 'Guia' }],
  creator: 'Guia',
  publisher: 'Guia',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://guia.team',
    siteName: 'Guia',
    title: 'Guia — Remote engineers and operators from the Philippines',
    description:
      'Philippine-based engineers and operators who keep your hours and report into your team. Same scope of work, up to 70% off payroll.',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Guia — remote staffing from the Philippines',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Guia — Remote engineers and operators from the Philippines',
    description:
      'Philippine-based engineers and operators who keep your hours and report into your team. Up to 70% off payroll.',
    images: ['/images/twitter-image.jpg'],
    creator: '@guia',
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
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme') || 'light';
                  if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
