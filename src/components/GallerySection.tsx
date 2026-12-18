import React, {useEffect, useMemo, useState} from 'react';
import {ArrowUpRight, ChevronLeft, ChevronRight, Expand, X} from 'lucide-react';
import {buildServiceWhatsAppUrl} from '../config/brand';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GalleryCategory,
} from '../data/salonData';
import {Reveal} from './Reveal';
import {SmartImage} from './SmartImage';

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('Tümü');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'Tümü') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const activeItem =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length,
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, filteredItems.length]);

  const handleCategoryChange = (cat: GalleryCategory) => {
    setActiveCategory(cat);
    setLightboxIndex(null);
  };

  return (
    <section
      id="calismalarimiz"
      className="py-20 sm:py-28 lg:py-32 bg-[#FAF6EE] text-[#14110F] border-t border-[#14110F]/10"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#A87B22] mb-3">
                Öne Çıkan Çalışmalarımız
              </p>
              <h2 className="font-editorial text-[clamp(2.1rem,3.6vw,3.35rem)] leading-[1.1] font-semibold text-[#14110F] text-balance mb-3">
                Her Dokunuşta Fark Yaratan Sonuçlar.
              </h2>
              <p className="text-[15px] text-[#4A423B]">
                İlham veren saç tasarımlarımızdan bazıları.
              </p>
            </div>

            <div
              role="group"
              aria-label="Çalışma kategorileri"
              className="flex flex-wrap items-center gap-1.5 bg-[#F2E8D8] p-1.5 border border-[#14110F]/10"
            >
              {GALLERY_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategoryChange(category)}
                    className={`px-3.5 py-2 text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#C99A3B] ${
                      isActive
                        ? 'bg-[#14110F] text-[#FAF6EE]'
                        : 'text-[#14110F]/80 hover:text-[#14110F] hover:bg-white/75'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div
          className={`grid gap-5 ${
            filteredItems.length === 1
              ? 'grid-cols-1 max-w-xl'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-6'
          }`}
        >
          {filteredItems.map((item, idx) => {
            const spanClass =
              filteredItems.length === 1
                ? 'aspect-[4/5]'
                : idx < 2
                  ? 'lg:col-span-3 h-[380px] sm:h-[420px]'
                  : 'lg:col-span-2 h-[360px]';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`group relative overflow-hidden bg-[#14110F] text-left shadow-[0_10px_30px_rgba(20,17,15,0.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C99A3B] ${spanClass}`}
                aria-label={`${item.title} çalışmasını büyüt`}
              >
                <SmartImage
                  src={item.image}
                  alt={item.alt}
                  fallbackTitle={item.title}
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#14110F]/90 via-[#14110F]/25 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300"
                />

                <span
                  aria-hidden="true"
                  className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center bg-[#14110F]/65 backdrop-blur-sm text-[#FAF6EE] border border-[#C99A3B]/45 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                >
                  <Expand className="w-4 h-4" />
                </span>

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-[#FAF6EE]">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C99A3B] mb-1">
                    {item.category}
                    {item.isRealSalonWork ? ' · Salon Çalışmamız' : ''}
                  </p>
                  <h3 className="font-editorial text-xl sm:text-2xl font-semibold leading-tight">
                    {item.title}
                  </h3>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Görüntüleyici */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#14110F]/94 backdrop-blur-md p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Galeriyi kapat"
            className="absolute top-5 right-5 z-20 w-11 h-11 flex items-center justify-center bg-[#FAF6EE]/12 text-[#FAF6EE] hover:bg-[#C99A3B] hover:text-[#14110F] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {filteredItems.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(
                    (lightboxIndex - 1 + filteredItems.length) %
                      filteredItems.length,
                  );
                }}
                aria-label="Önceki çalışma"
                className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 flex items-center justify-center bg-[#FAF6EE]/12 text-[#FAF6EE] hover:bg-[#C99A3B] hover:text-[#14110F] transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
                }}
                aria-label="Sonraki çalışma"
                className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 flex items-center justify-center bg-[#FAF6EE]/12 text-[#FAF6EE] hover:bg-[#C99A3B] hover:text-[#14110F] transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <div
            className="relative max-w-4xl w-full max-h-[88vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full max-h-[70vh] overflow-hidden bg-[#14110F] flex items-center justify-center">
              <SmartImage
                src={activeItem.image}
                alt={activeItem.alt}
                className="max-h-[70vh] w-auto max-w-full object-contain"
              />
            </div>

            <div className="w-full mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[#FAF6EE]">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C99A3B] mb-1">
                  {activeItem.category}{' '}
                  <span aria-hidden="true">·</span>{' '}
                  <span className="tabular-nums">
                    {lightboxIndex + 1} / {filteredItems.length}
                  </span>
                </p>
                <h3 className="font-editorial text-2xl sm:text-3xl font-semibold">
                  {activeItem.title}
                </h3>
                <p className="text-sm text-[#FAF6EE]/80 mt-1">
                  {activeItem.subtitle}
                </p>
              </div>

              <a
                href={buildServiceWhatsAppUrl(activeItem.category)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#C99A3B] text-[#14110F] text-xs font-bold tracking-[0.14em] uppercase whitespace-nowrap shrink-0 hover:bg-[#FAF6EE] transition-colors"
              >
                Benzer Tasarım İçin Randevu
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
