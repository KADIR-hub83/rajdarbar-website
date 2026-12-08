
import type { Metadata } from 'next';
import './globals.css';

const SITE_URL = 'https://rajdarbarmatka.vercel.app/';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: 'RajDarbar Matka | Satta Matka Android App',
    template: '%s | RajDarbar Matka',
  },

  description:
    'Explore RajDarbar Matka, a free-play Matka and Satta-themed Android app featuring charts, game information and free virtual points with no cash value.',

  applicationName: 'RajDarbar Matka',

  keywords: [
    'RajDarbar',
    'RajDarbar Matka',
    'RajDarbar App',
    'Matka',
    'Matka Game',
    'Matka App',
    'Satta',
    'Satta Matka',
    'Satta Matka Game',
    'Satta Game',
    'Matka Charts',
    'Matka Results',
    'Free Matka Game',
    'Free Virtual Points',
    'Android Matka App',
  ],

  authors: [{ name: 'RajDarbar' }],
  creator: 'RajDarbar',
  publisher: 'RajDarbar',

  alternates: {
    canonical: '/',
  },

  openGraph: {
    type: 'website',
    locale: 'hi_IN',
    url: SITE_URL,
    siteName: 'RajDarbar Matka',
    title: 'RajDarbar Matka | Satta Matka Android App',
    description:
      'Explore the RajDarbar Android app featuring Matka-themed charts, game information and free virtual points with no cash value.',
    images: [
      {
        url: '/mainlogo.png',
        width: 1200,
        height: 630,
        alt: 'RajDarbar Matka Official Website',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'RajDarbar Matka | Android App',
    description:
      'Explore RajDarbar Matka, a free-play Android app with charts and virtual points.',
    images: ['/mainlogo.png'],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },

  icons: {
    icon: '/mainlogo.png',
    apple: '/mainlogo.png',
  },

  category: 'entertainment',
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'RajDarbar Matka',
  alternateName: ['RajDarbar', 'RajDarbar App'],
  url: SITE_URL,
  description:
    'Official RajDarbar website for its free-play Android app with Matka-themed charts and virtual points.',
  inLanguage: 'hi-IN',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
        {children}
      </body>
    </html>
  );
}
