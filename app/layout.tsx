import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { AnnouncementBar } from '@/components/AnnouncementBar';

export const metadata: Metadata = {
  title: 'wax2hand — curated wax · sold via Vinted',
  description:
    'A curated archive of pre-loved Barbour wax jackets — inspected, reproofed where it matters, and quietly listed on Vinted.',
  metadataBase: new URL('https://wax2hand.example'),
  openGraph: {
    title: 'wax2hand',
    description: 'Curated archive of pre-loved Barbour wax jackets. Sold via Vinted.',
    type: 'website',
  },
  icons: { icon: '/favicon.ico' },
};

const FONT_LINK =
  'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Source+Serif+4:ital,opsz,wght@0,8..60,300;0,8..60,400;0,8..60,500;0,8..60,600;1,8..60,400&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={FONT_LINK} />
      </head>
      <body>
        <div className="stage">
          <AnnouncementBar />
          <Header />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
