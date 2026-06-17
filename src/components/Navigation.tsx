'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const categories = [
  { label: 'Rund', href: '/collecties/rund' },
  { label: 'Varken', href: '/collecties/varken' },
  { label: 'Kip', href: '/collecties/kip' },
  { label: 'Grillworsten', href: '/collecties/grillworsten' },
  { label: 'BBQ', href: '/collecties/bbq' },
  { label: 'Boxen', href: '/collecties/boxen' },
];

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <header
      className="sticky top-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: 'var(--charcoal)',
        boxShadow: scrolled ? '0 2px 24px rgba(15,12,10,0.5)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link
          href="/"
          className="shrink-0 tracking-[0.28em] text-sm font-bold"
          style={{ color: 'var(--cream)', fontFamily: 'var(--font-playfair)' }}
          onClick={() => setMobileOpen(false)}
        >
          MEAT STANDARD
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-7">
          <Link href="/" className="nav-link">Home</Link>

          {/* Assortiment dropdown */}
          <div className="relative group">
            <button className="nav-link flex items-center gap-1.5">
              Assortiment
              <svg
                className="w-3 h-3 transition-transform duration-200 group-hover:rotate-180"
                fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 min-w-[160px]">
              <div
                className="py-1"
                style={{
                  backgroundColor: 'var(--roetzwart)',
                  border: '1px solid rgba(242,234,217,0.09)',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
                }}
              >
                {categories.map((cat) => (
                  <Link
                    key={cat.href}
                    href={cat.href}
                    className="block px-5 py-3 text-xs tracking-[0.14em] uppercase transition-colors"
                    style={{ color: 'rgba(242,234,217,0.6)', fontFamily: 'var(--font-manrope)' }}
                    onMouseOver={(e) => (e.currentTarget.style.color = 'var(--cream)')}
                    onMouseOut={(e) => (e.currentTarget.style.color = 'rgba(242,234,217,0.6)')}
                  >
                    {cat.label}
                  </Link>
                ))}
                <div style={{ borderTop: '1px solid rgba(242,234,217,0.07)', margin: '0.25rem 0' }} />
                <Link
                  href="/collecties"
                  className="block px-5 py-3 text-xs tracking-[0.14em] uppercase transition-colors"
                  style={{ color: 'var(--brass)', fontFamily: 'var(--font-manrope)' }}
                  onMouseOver={(e) => (e.currentTarget.style.color = '#c4944f')}
                  onMouseOut={(e) => (e.currentTarget.style.color = 'var(--brass)')}
                >
                  Alle categorieën →
                </Link>
              </div>
            </div>
          </div>

          <Link href="/over-ons" className="nav-link">Over ons</Link>
          <Link href="/contact" className="nav-link">Contact</Link>
          <Link href="/collecties" className="btn-primary">Bestel nu</Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden flex flex-col gap-[5px] p-2 -mr-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Menu sluiten' : 'Menu openen'}
        >
          <span
            className="block w-6 h-px transition-all duration-300 origin-center"
            style={{
              backgroundColor: 'var(--cream)',
              transform: mobileOpen ? 'translateY(6px) rotate(45deg)' : 'none',
            }}
          />
          <span
            className="block w-6 h-px transition-all duration-300"
            style={{ backgroundColor: 'var(--cream)', opacity: mobileOpen ? 0 : 1 }}
          />
          <span
            className="block w-6 h-px transition-all duration-300 origin-center"
            style={{
              backgroundColor: 'var(--cream)',
              transform: mobileOpen ? 'translateY(-6px) rotate(-45deg)' : 'none',
            }}
          />
        </button>
      </div>

      {/* Thin brass accent line */}
      <div style={{ height: '1px', backgroundColor: 'rgba(176,129,71,0.2)' }} />

      {/* Mobile menu overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 top-[65px] overflow-y-auto"
          style={{ backgroundColor: 'var(--roetzwart)', zIndex: 40 }}
        >
          <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col">
            <Link href="/" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>Home</Link>

            <div>
              <p className="mobile-nav-link" style={{ borderBottom: 'none', color: 'rgba(242,234,217,0.35)' }}>
                Assortiment
              </p>
              <div className="pl-4 flex flex-col gap-0">
                {categories.map((cat) => (
                  <Link
                    key={cat.href}
                    href={cat.href}
                    className="mobile-nav-link"
                    onClick={() => setMobileOpen(false)}
                  >
                    {cat.label}
                  </Link>
                ))}
                <Link
                  href="/collecties"
                  className="mobile-nav-link"
                  style={{ color: 'var(--brass)' }}
                  onClick={() => setMobileOpen(false)}
                >
                  Alle categorieën
                </Link>
              </div>
            </div>

            <Link href="/over-ons" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>Over ons</Link>
            <Link href="/contact" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>Contact</Link>

            <div className="mt-8">
              <Link href="/collecties" className="btn-primary block w-full" onClick={() => setMobileOpen(false)}>
                Bestel nu
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
