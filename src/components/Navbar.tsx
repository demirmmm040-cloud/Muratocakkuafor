import React, {useEffect, useState} from 'react';
import {Instagram, Menu, X} from 'lucide-react';
import {BrandMark} from './BrandMark';
import {buildWhatsAppUrl, SALON_BRAND} from '../config/brand';

const NAV_LINKS = [
  {label: 'Ana Sayfa', href: '#ana-sayfa'},
  {label: 'Hakkımızda', href: '#hakkimizda'},
  {label: 'Uzmanlık Alanlarımız', href: '#uzmanlik-alanlarimiz'},
  {label: 'Çalışmalarımız', href: '#calismalarimiz'},
  {label: 'Müşteri Yorumları', href: '#musteri-yorumlari'},
  {label: 'İletişim', href: '#iletisim'},
] as const;

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const bookingHref = buildWhatsAppUrl();

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#FAF6EE]/95 backdrop-blur-md border-b border-[#14110F]/12 text-[#14110F] shadow-[0_4px_20px_rgba(20,17,15,0.06)]'
          : 'bg-gradient-to-b from-[#14110F]/80 to-transparent text-[#FAF6EE]'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-6">
        <a
          href="#ana-sayfa"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C99A3B]"
          aria-label="Murat Ocak Hair Palace Ana Sayfa"
        >
          <BrandMark className="w-10 h-6 shrink-0" />
          <span className="font-editorial text-base sm:text-lg font-semibold tracking-[0.12em] uppercase">
            {SALON_BRAND.shortName}{' '}
            <span className="font-medium opacity-85">{SALON_BRAND.subName}</span>
          </span>
        </a>

        <nav
          aria-label="Ana menü"
          className="hidden xl:flex items-center gap-6 text-[13px] font-semibold tracking-wide"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#C99A3B] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C99A3B] ${
                scrolled
                  ? 'text-[#14110F]/85 hover:text-[#14110F]'
                  : 'text-[#FAF6EE]/95 hover:text-[#C99A3B]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={SALON_BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Murat Ocak Hair Palace Instagram"
            title="Instagram"
            className={`hidden sm:inline-flex items-center justify-center w-10 h-10 border transition-colors duration-200 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C99A3B] ${
              scrolled
                ? 'border-[#14110F]/25 text-[#14110F] hover:bg-[#14110F] hover:text-[#FAF6EE]'
                : 'border-[#FAF6EE]/45 text-[#FAF6EE] hover:bg-[#C99A3B] hover:border-[#C99A3B] hover:text-[#14110F]'
            }`}
          >
            <Instagram className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href={bookingHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold tracking-[0.14em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C99A3B] ${
              scrolled
                ? 'bg-[#14110F] text-[#FAF6EE] hover:bg-[#A87B22]'
                : 'bg-[#C99A3B] text-[#14110F] hover:bg-[#FAF6EE]'
            }`}
          >
            RANDEVU AL
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm transition-colors hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-[#C99A3B]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="xl:hidden border-t border-[#14110F]/12 bg-[#FAF6EE] text-[#14110F] px-6 py-6 shadow-xl"
        >
          <nav aria-label="Mobil menü" className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-semibold border-b border-[#14110F]/10 text-[#14110F] hover:text-[#A87B22] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-5 flex flex-col gap-3">
            <a
              href={bookingHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="w-full py-3.5 text-center text-xs font-bold tracking-[0.16em] uppercase bg-[#14110F] text-[#FAF6EE] hover:bg-[#A87B22] transition-colors"
            >
              WHATSAPP İLE RANDEVU AL
            </a>
            <a
              href={SALON_BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="w-full py-3.5 inline-flex items-center justify-center gap-2 text-xs font-bold tracking-[0.16em] uppercase border border-[#14110F]/30 text-[#14110F] hover:bg-[#14110F] hover:text-[#FAF6EE] transition-colors"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
              INSTAGRAM ({SALON_BRAND.instagramHandle})
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
