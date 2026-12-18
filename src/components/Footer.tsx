import React from 'react';
import {Instagram, MapPin, Phone} from 'lucide-react';
import {
  buildServiceWhatsAppUrl,
  SALON_BRAND,
  SALON_PHONE_DISPLAY,
  SALON_PHONE_TEL,
} from '../config/brand';
import {BrandMark} from './BrandMark';

const QUICK_LINKS = [
  {label: 'Ana Sayfa', href: '#ana-sayfa'},
  {label: 'Hakkımızda', href: '#hakkimizda'},
  {label: 'Uzmanlık Alanlarımız', href: '#uzmanlik-alanlarimiz'},
  {label: 'Çalışmalarımız', href: '#calismalarimiz'},
  {label: 'Müşteri Yorumları', href: '#musteri-yorumlari'},
  {label: 'İletişim', href: '#iletisim'},
] as const;

const FEATURED_SPECIALTIES = [
  'Ombre',
  'Sombre',
  'Brushlight',
  'Blonde Specialist',
  'Hair Extension',
  'Keratin & Hair Care',
] as const;

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#14110F] text-[#FAF6EE] pt-16 sm:pt-20 pb-10 border-t border-[#C99A3B]/25">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-[#FAF6EE]/12">
          <div className="lg:col-span-4">
            <a
              href="#ana-sayfa"
              className="inline-flex items-center gap-3.5 mb-5"
              aria-label="Murat Ocak Hair Palace"
            >
              <BrandMark className="w-12 h-7" />
              <div className="leading-tight">
                <span className="block font-editorial text-xl tracking-[0.14em] uppercase font-semibold text-[#FAF6EE]">
                  {SALON_BRAND.shortName}
                </span>
                <span className="block text-[11px] font-bold tracking-[0.26em] uppercase text-[#C99A3B]">
                  {SALON_BRAND.subName}
                </span>
              </div>
            </a>

            <p className="font-editorial text-xl text-[#FAF6EE]/85 leading-relaxed max-w-sm mb-6">
              “Saç tasarımında uzmanlık, güzellikte özgün dokunuşlar.”
            </p>

            <a
              href={SALON_BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.15em] uppercase text-[#C99A3B] hover:text-[#FAF6EE] transition-colors"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
              {SALON_BRAND.instagramHandle}
            </a>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold tracking-[0.18em] uppercase text-[#C99A3B] mb-5">
              Hızlı Bağlantılar
            </h3>
            <ul className="space-y-3 text-sm text-[#FAF6EE]/80">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#C99A3B] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold tracking-[0.18em] uppercase text-[#C99A3B] mb-5">
              Uzmanlık Alanları
            </h3>
            <ul className="space-y-3 text-sm text-[#FAF6EE]/80">
              {FEATURED_SPECIALTIES.map((item) => (
                <li key={item}>
                  <a
                    href={buildServiceWhatsAppUrl(item)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#C99A3B] transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold tracking-[0.18em] uppercase text-[#C99A3B] mb-5">
              Salon İletişim
            </h3>
            <div className="space-y-4 text-sm text-[#FAF6EE]/80">
              <p className="flex items-start gap-2.5 leading-relaxed">
                <MapPin
                  className="w-4 h-4 text-[#C99A3B] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <span>{SALON_BRAND.fullAddress}</span>
              </p>

              <p className="flex items-center gap-2.5">
                <Phone
                  className="w-4 h-4 text-[#C99A3B] shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={SALON_PHONE_TEL}
                  className="tabular-nums hover:text-[#C99A3B] transition-colors"
                >
                  {SALON_PHONE_DISPLAY}
                </a>
              </p>

              <p className="text-xs text-[#FAF6EE]/65 pt-1">
                {SALON_BRAND.closingTimeNote}.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF6EE]/60">
          <p>© 2026 Murat Ocak Hair Palace. Tüm hakları saklıdır.</p>
          <p>Gaziantep · Şahinbey</p>
        </div>
      </div>
    </footer>
  );
};
