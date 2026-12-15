import type { Metadata, Viewport } from 'next';
import { Geist, Instrument_Serif } from 'next/font/google';
import { MotionProvider } from '@/components/MotionProvider';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { HideOnStaff } from '@/components/HideOnStaff';
import { SITE, withBase } from '@/lib/site';
import './globals.css';

const geist = Geist({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-sans' });
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-serif' });

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE.url}/`),
  title: { default: SITE.title, template: '%s | Wiki Story V' },
  description: SITE.description,
  icons: { icon: withBase('/favicon.png') },
  openGraph: { type: 'website', siteName: 'Story V', images: [withBase('/images/hero.jpg')] },
};

export const viewport: Viewport = { themeColor: '#0a0c0b' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${geist.variable} ${serif.variable}`} style={{ '--grain': `url(${withBase('/images/grain.png')})` } as React.CSSProperties}>
      <body>
        <a className="skip" href="#contenu">
          Aller au contenu
        </a>
        <MotionProvider>
          <HideOnStaff>
            <Header />
          </HideOnStaff>
          <main id="contenu">{children}</main>
          <HideOnStaff>
            <Footer />
          </HideOnStaff>
        </MotionProvider>
      </body>
    </html>
  );
}
