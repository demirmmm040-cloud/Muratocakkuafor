import React from 'react';
import {Instagram, MessageCircle} from 'lucide-react';
import {buildWhatsAppUrl, SALON_BRAND} from '../config/brand';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5">
      <a
        href={SALON_BRAND.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram sayfamızı ziyaret et"
        title="Instagram"
        className="group inline-flex items-center justify-center w-12 h-12 bg-[#14110F] text-[#FAF6EE] border border-[#C99A3B] shadow-[0_10px_30px_rgba(20,17,15,0.32)] hover:bg-[#C99A3B] hover:text-[#14110F] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C99A3B]"
      >
        <Instagram
          className="w-5 h-5 text-[#C99A3B] group-hover:text-[#14110F] transition-colors shrink-0"
          aria-hidden="true"
        />
      </a>

      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp üzerinden randevu al"
        className="group inline-flex items-center gap-2.5 px-4 sm:px-5 h-12 bg-[#C99A3B] text-[#14110F] border border-[#14110F]/15 shadow-[0_10px_30px_rgba(20,17,15,0.28)] hover:bg-[#14110F] hover:text-[#FAF6EE] hover:border-[#C99A3B] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C99A3B]"
      >
        <MessageCircle
          className="w-5 h-5 shrink-0"
          aria-hidden="true"
        />
        <span className="hidden sm:inline text-xs font-bold tracking-[0.14em] uppercase whitespace-nowrap">
          WhatsApp Randevu
        </span>
      </a>
    </div>
  );
};
