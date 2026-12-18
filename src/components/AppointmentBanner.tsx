import React from 'react';
import {Instagram, MessageCircle} from 'lucide-react';
import {buildWhatsAppUrl, SALON_BRAND} from '../config/brand';
import {BrandMark} from './BrandMark';
import {Reveal} from './Reveal';

export const AppointmentBanner: React.FC = () => {
  const bookingUrl = buildWhatsAppUrl(SALON_BRAND.defaultBookingMessage);

  return (
    <section className="relative py-24 sm:py-32 lg:py-36 bg-[#14110F] text-[#FAF6EE] overflow-hidden border-t border-[#C99A3B]/25">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,154,59,0.22)_0%,rgba(20,17,15,0)_65%)]"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <Reveal>
          <div className="flex justify-center mb-6">
            <BrandMark className="w-14 h-8" />
          </div>

          <p className="text-xs font-bold tracking-[0.22em] uppercase text-[#C99A3B] mb-4">
            Kişiye Özel Randevu Planlaması
          </p>

          <h2 className="font-editorial text-[clamp(2.25rem,4.4vw,4rem)] leading-[1.08] font-semibold text-[#FAF6EE] text-balance mb-6">
            Hayalinizdeki Saçlara Bir Adım Daha Yaklaşın.
          </h2>

          <p className="text-base sm:text-lg leading-relaxed text-[#FAF6EE]/85 max-w-2xl mx-auto mb-10">
            Size özel saç tasarımınızı birlikte planlayalım. Randevunuzu oluşturmak
            için bizimle iletişime geçin.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#C99A3B] text-[#14110F] text-xs font-bold tracking-[0.16em] uppercase whitespace-nowrap hover:bg-[#FAF6EE] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C99A3B]"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              WHATSAPP ÜZERİNDEN RANDEVU AL
            </a>

            <a
              href={SALON_BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 border border-[#C99A3B]/65 text-[#FAF6EE] text-xs font-bold tracking-[0.16em] uppercase whitespace-nowrap hover:bg-[#C99A3B] hover:text-[#14110F] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C99A3B]"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
              INSTAGRAM
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
