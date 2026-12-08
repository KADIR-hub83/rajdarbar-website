import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'RajDarbar Matka | Official App Download',
  description: 'Download the RajDarbar Android app. Virtual points are free, non-redeemable and have no cash value.',
  applicationName: 'RajDarbar Matka',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
