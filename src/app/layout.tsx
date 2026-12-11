import type { Metadata } from 'next';
import './globals.css';
import ClientLayoutWrapper from '@/components/ClientLayoutWrapper';
import { prisma } from '@/lib/prisma';

export const metadata: Metadata = {
  metadataBase: new URL('https://dhamankarsilver.com'),
  title: 'Dhamankar Silver & Sons | Luxury 925 Sterling Silver Jewellery',
  description:
    'Elegance That Lasts Beyond Time. Discover timeless 925 sterling silver craftsmanship, necklaces, solitaires, cocktail rings, and bridal jewellery by Dhamankar Silver & Sons.',
  keywords: [
    'Dhamankar Silver',
    'Dhamankar Silver & Sons',
    '925 sterling silver jewellery',
    'luxury silver brand',
    'silver necklaces',
    'silver solitaire rings',
    'silver bangles',
    'bridal silver',
  ],
  openGraph: {
    title: 'Dhamankar Silver & Sons | Luxury 925 Sterling Silver Jewellery',
    description:
      'Discover timeless 925 sterling silver craftsmanship, designed to celebrate life’s most cherished moments.',
    url: 'https://dhamankarsilver.com',
    siteName: 'Dhamankar Silver & Sons',
    images: [
      {
        url: '/images/hero/royal-navy-editorial.jpg',
        width: 1200,
        height: 630,
        alt: 'Dhamankar Silver & Sons Fine Jewellery',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

async function getSiteSettings() {
  try {
    const settings = await prisma.siteSettings.findUnique({
      where: { id: 'settings-default' },
    });
    return settings;
  } catch (e) {
    return null;
  }
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSiteSettings();

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans bg-white text-charcoal">
        <ClientLayoutWrapper settings={settings}>
          {children}
        </ClientLayoutWrapper>
      </body>
    </html>
  );
}
