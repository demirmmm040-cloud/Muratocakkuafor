import React, {useEffect, useState} from 'react';
import {ArrowUpRight, Check, MessageCircle, X} from 'lucide-react';
import {buildServiceWhatsAppUrl} from '../config/brand';
import {SERVICES, ServiceItem} from '../data/salonData';
import {BrandMark} from './BrandMark';
import {Reveal} from './Reveal';
import {SmartImage} from './SmartImage';

export const ServicesSection: React.FC = () => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    if (!selectedService) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedService]);

  const featuredServices = SERVICES.filter((s) => Boolean(s.image));
  const atelierServices = SERVICES.filter((s) => !s.image);

  return (
    <section
      id="uzmanlik-alanlarimiz"
      className="py-20 sm:py-28 lg:py-32 bg-[#FAF6EE] text-[#14110F]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        {/* Bölüm Başlığı */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 mb-12 border-b border-[#14110F]/12">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#A87B22] mb-3">
                Uzmanlık Alanlarımız
              </p>
              <h2 className="font-editorial text-[clamp(2.1rem,3.6vw,3.35rem)] leading-[1.1] font-semibold text-[#14110F] text-balance">
                Renklendirmede Ustalaşan Özel Uygulamalar.
              </h2>
            </div>

            <p className="text-sm sm:text-[15px] leading-relaxed text-[#4A423B] max-w-md">
              Ombre, sombre ve brushlight başta olmak üzere her saç tipine ve yüz
              formuna özel geliştirilen profesyonel hizmetlerimizle tanışın.
            </p>
          </div>
        </Reveal>

        {/* 1. Satır: Öne Çıkan Görselli İmza Uzmanlıklar */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          {featuredServices.map((service, idx) => (
            <Reveal key={service.id} delayMs={idx * 80} className="flex flex-col">
              <article className="group flex flex-col h-full bg-white border border-[#14110F]/10 shadow-[0_8px_28px_rgba(20,17,15,0.05)]">
                <button
                  type="button"
                  onClick={() => setSelectedService(service)}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#F2E8D8] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C99A3B]"
                  aria-label={`${service.shortTitle} detaylarını incele`}
                >
                  <SmartImage
                    src={service.image}
                    alt={service.alt || service.title}
                    fallbackTitle={service.title}
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#14110F]/60 via-transparent to-transparent"
                  />
                  <span className="absolute top-4 left-4 text-xs font-bold tracking-[0.16em] text-[#FAF6EE] tabular-nums bg-[#14110F]/80 px-3 py-1.5 border border-[#C99A3B]/40">
                    {service.index}. İMZA UYGULAMA
                  </span>
                </button>

                <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-editorial text-3xl font-semibold tracking-wide text-[#14110F] mb-3">
                      {service.title}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#4A423B] mb-6">
                      {service.summary}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#14110F]/10 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedService(service)}
                      className="text-xs font-bold tracking-[0.12em] uppercase text-[#14110F] hover:text-[#A87B22] transition-colors whitespace-nowrap shrink-0 py-1.5"
                    >
                      Detaylı Bilgi
                    </button>

                    <a
                      href={buildServiceWhatsAppUrl(service.shortTitle)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.1em] uppercase text-[#A87B22] hover:text-[#14110F] transition-colors whitespace-nowrap shrink-0 py-1.5"
                    >
                      WhatsApp ile Randevu
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* 2. Satır: Diğer 6 Uzmanlık Alanı */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {atelierServices.map((service, idx) => (
            <Reveal key={service.id} delayMs={(idx % 3) * 70} className="flex flex-col">
              <article className="h-full bg-white border border-[#14110F]/10 p-7 sm:p-8 flex flex-col justify-between shadow-[0_4px_20px_rgba(20,17,15,0.04)] transition-all duration-200 hover:border-[#C99A3B]/60 hover:shadow-[0_10px_28px_rgba(20,17,15,0.08)]">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="font-editorial text-2xl font-semibold text-[#C99A3B] tabular-nums">
                      {service.index}.
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4A423B]">
                      {service.durationNote}
                    </span>
                  </div>

                  <h3 className="font-editorial text-2xl sm:text-[26px] font-semibold tracking-wide text-[#14110F] mb-3">
                    {service.title}
                  </h3>

                  <p className="text-[14px] leading-relaxed text-[#4A423B] mb-7">
                    {service.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#14110F]/10 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className="text-xs font-bold tracking-[0.12em] uppercase text-[#14110F] hover:text-[#A87B22] transition-colors whitespace-nowrap shrink-0 py-1.5"
                  >
                    Detaylı Bilgi
                  </button>

                  <a
                    href={buildServiceWhatsAppUrl(service.shortTitle)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.1em] uppercase text-[#A87B22] hover:text-[#14110F] transition-colors whitespace-nowrap shrink-0 py-1.5"
                  >
                    WhatsApp ile Randevu
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Hizmet Detay Modalı */}
      {selectedService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#14110F]/80 backdrop-blur-sm"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="relative w-full max-w-3xl bg-[#FAF6EE] text-[#14110F] border border-[#C99A3B]/40 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col md:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedService(null)}
              aria-label="Detay penceresini kapat"
              className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-white text-[#14110F] hover:bg-[#14110F] hover:text-[#FAF6EE] transition-colors focus-visible:outline-2 focus-visible:outline-[#C99A3B]"
            >
              <X className="w-5 h-5" />
            </button>

            {selectedService.image ? (
              <div className="md:w-5/12 aspect-[4/3] md:aspect-auto bg-[#F2E8D8] shrink-0">
                <SmartImage
                  src={selectedService.image}
                  alt={selectedService.alt || selectedService.title}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            ) : (
              <div className="md:w-5/12 bg-[#14110F] text-[#FAF6EE] p-8 flex flex-col justify-between shrink-0">
                <BrandMark className="w-12 h-7" />
                <div className="my-8">
                  <span className="font-editorial text-5xl font-semibold text-[#C99A3B] tabular-nums block mb-3">
                    {selectedService.index}.
                  </span>
                  <p className="font-editorial text-3xl font-semibold leading-tight">
                    {selectedService.title}
                  </p>
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C99A3B]">
                  Murat Ocak Hair Palace
                </p>
              </div>
            )}

            <div className="p-6 sm:p-9 overflow-y-auto flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#A87B22] mb-2 tabular-nums">
                  {selectedService.index}. Uzmanlık <span aria-hidden="true">·</span>{' '}
                  {selectedService.durationNote}
                </p>

                <h3
                  id="service-modal-title"
                  className="font-editorial text-3xl sm:text-4xl font-semibold text-[#14110F] mb-4"
                >
                  {selectedService.title}
                </h3>

                <p className="text-[15px] leading-relaxed text-[#14110F]/85 mb-6">
                  {selectedService.details}
                </p>

                <ul className="space-y-3 mb-8">
                  {selectedService.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#14110F]/90"
                    >
                      <Check
                        className="w-4 h-4 text-[#A87B22] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-[#14110F]/12 flex flex-wrap items-center gap-3">
                <a
                  href={buildServiceWhatsAppUrl(selectedService.shortTitle)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#14110F] text-[#FAF6EE] text-xs font-bold tracking-[0.14em] uppercase hover:bg-[#A87B22] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  WhatsApp ile Randevu Al
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="px-5 py-3.5 text-xs font-bold tracking-[0.14em] uppercase text-[#4A423B] hover:text-[#14110F] transition-colors"
                >
                  Kapat
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
