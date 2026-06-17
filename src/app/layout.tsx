import type { Metadata } from 'next';
import { Playfair_Display, Manrope, JetBrains_Mono } from 'next/font/google';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  weight: ['400', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  weight: ['400', '500'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Meat Standard — Goed vlees. Duidelijk verhaal.',
    template: '%s — Meat Standard',
  },
  description:
    'Premium vleeswaren direct thuisbezorgd. Slagerskwaliteit aan huis — geselecteerd op kwaliteit, eerlijk geprijsd.',
  keywords: ['vleeswaren', 'premium vlees', 'online slager', 'thuisbezorgd', 'BBQ vlees', 'rundvlees', 'varkensviees'],
};

const footerCategories = [
  { label: 'Rund', href: '/collecties/rund' },
  { label: 'Varken', href: '/collecties/varken' },
  { label: 'Kip', href: '/collecties/kip' },
  { label: 'Grillworsten', href: '/collecties/grillworsten' },
  { label: 'BBQ', href: '/collecties/bbq' },
  { label: 'Boxen', href: '/collecties/boxen' },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="nl"
      className={`${playfair.variable} ${manrope.variable} ${jetbrains.variable}`}
    >
      <body
        className="min-h-screen flex flex-col"
        style={{
          backgroundColor: 'var(--cream)',
          color: 'var(--charcoal)',
          fontFamily: 'var(--font-manrope)',
        }}
      >
        <Navigation />

        <main className="flex-1">{children}</main>

        {/* ── Footer ─────────────────────────── */}
        <footer style={{ backgroundColor: 'var(--charcoal)' }}>
          <div className="max-w-7xl mx-auto px-6 pt-16 pb-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

              {/* Brand */}
              <div className="sm:col-span-2 lg:col-span-1">
                <p
                  className="font-bold tracking-[0.22em] text-sm mb-4"
                  style={{ color: 'var(--cream)', fontFamily: 'var(--font-playfair)' }}
                >
                  MEAT STANDARD
                </p>
                <p className="text-sm leading-relaxed mb-5" style={{ color: 'rgba(242,234,217,0.45)' }}>
                  Goed vlees. Duidelijk verhaal.<br />
                  Direct thuisbezorgd.
                </p>
                <p className="text-xs tracking-[0.12em] uppercase" style={{ color: 'rgba(242,234,217,0.25)' }}>
                  Premium online slager
                </p>
              </div>

              {/* Categorieën */}
              <div>
                <p className="section-label mb-5">Categorieën</p>
                <nav className="flex flex-col gap-2.5">
                  {footerCategories.map((cat) => (
                    <Link key={cat.href} href={cat.href} className="footer-link text-sm">
                      {cat.label}
                    </Link>
                  ))}
                </nav>
              </div>

              {/* Info */}
              <div>
                <p className="section-label mb-5">Informatie</p>
                <nav className="flex flex-col gap-2.5">
                  <Link href="/over-ons" className="footer-link text-sm">Over ons</Link>
                  <Link href="/contact" className="footer-link text-sm">Contact</Link>
                  <Link href="/collecties" className="footer-link text-sm">Alle producten</Link>
                </nav>
              </div>

              {/* Contact */}
              <div>
                <p className="section-label mb-5">Contact</p>
                <div className="flex flex-col gap-3" style={{ color: 'rgba(242,234,217,0.45)' }}>
                  <div>
                    <p className="text-xs tracking-[0.1em] uppercase mb-1" style={{ color: 'rgba(242,234,217,0.25)' }}>E-mail</p>
                    <a
                      href="mailto:info@vandermeervleeswaren.nl"
                      className="footer-link text-sm"
                    >
                      info@vandermeervleeswaren.nl
                    </a>
                  </div>
                  <div>
                    <p className="text-xs tracking-[0.1em] uppercase mb-1" style={{ color: 'rgba(242,234,217,0.25)' }}>Bezorging</p>
                    <p className="text-sm">Woensdag & vrijdag</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="brand-divider mb-6" />

            <div className="flex flex-col sm:flex-row justify-between gap-3">
              <p className="font-mono text-xs" style={{ color: 'rgba(242,234,217,0.22)' }}>
                © {new Date().getFullYear()} Meat Standard. Alle rechten voorbehouden.
              </p>
              <p className="font-mono text-xs" style={{ color: 'rgba(242,234,217,0.22)' }}>
                KVK · BTW · Algemene Voorwaarden
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
