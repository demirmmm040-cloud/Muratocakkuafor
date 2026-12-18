import React, {useEffect, useState} from 'react';
import {ChevronLeft, ChevronRight, Star} from 'lucide-react';
import {SALON_BRAND} from '../config/brand';
import {TESTIMONIALS} from '../data/salonData';
import {Reveal} from './Reveal';

export const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const total = TESTIMONIALS.length;

  useEffect(() => {
    if (isPaused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5500);

    return () => window.clearInterval(timer);
  }, [isPaused, total]);

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const visibleItems = [
    TESTIMONIALS[activeIndex % total],
    TESTIMONIALS[(activeIndex + 1) % total],
    TESTIMONIALS[(activeIndex + 2) % total],
  ];

  return (
    <section
      id="musteri-yorumlari"
      className="py-20 sm:py-28 lg:py-32 bg-[#FAF6EE] text-[#14110F]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 mb-12 border-b border-[#14110F]/12">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#A87B22] mb-3">
                Müşteri Yorumları
              </p>
              <h2 className="font-editorial text-[clamp(2.1rem,3.6vw,3.35rem)] leading-[1.1] font-semibold text-[#14110F] text-balance">
                Mutlu Müşteriler, Güzel Hikâyeler.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <div>
                <div className="flex items-center gap-2.5 mb-1">
                  <span className="font-editorial text-4xl font-semibold text-[#14110F] tabular-nums">
                    {SALON_BRAND.googleRating} / 5
                  </span>
                  <span
                    className="inline-flex items-center gap-0.5 text-[#C99A3B]"
                    aria-label="5 üzerinden 4,9 yıldız"
                  >
                    <Star className="w-4 h-4 fill-current" aria-hidden="true" />
                    <Star className="w-4 h-4 fill-current" aria-hidden="true" />
                    <Star className="w-4 h-4 fill-current" aria-hidden="true" />
                    <Star className="w-4 h-4 fill-current" aria-hidden="true" />
                    <Star className="w-4 h-4 fill-current" aria-hidden="true" />
                  </span>
                </div>
                <p className="text-xs font-medium text-[#4A423B] tabular-nums">
                  Google İşletme Profili · {SALON_BRAND.googleReviewCount} Doğrulanmış Yorum
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Önceki müşteri yorumu"
                  className="w-11 h-11 flex items-center justify-center bg-white border border-[#14110F]/20 text-[#14110F] hover:bg-[#14110F] hover:text-[#FAF6EE] transition-colors focus-visible:outline-2 focus-visible:outline-[#C99A3B]"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Sonraki müşteri yorumu"
                  className="w-11 h-11 flex items-center justify-center bg-white border border-[#14110F]/20 text-[#14110F] hover:bg-[#14110F] hover:text-[#FAF6EE] transition-colors focus-visible:outline-2 focus-visible:outline-[#C99A3B]"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {visibleItems.map((review, idx) => (
            <article
              key={`${review.id}-${idx}`}
              className={`bg-white border border-[#14110F]/10 shadow-[0_6px_24px_rgba(20,17,15,0.05)] p-8 flex flex-col justify-between min-h-[270px] transition-opacity duration-300 ${
                idx > 0 ? 'hidden lg:flex' : 'flex'
              }`}
            >
              <div>
                <div
                  className="flex items-center gap-1 text-[#C99A3B] mb-6"
                  aria-label={`${review.rating} yıldız`}
                >
                  {Array.from({length: review.rating}).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="w-4 h-4 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="font-editorial text-[21px] leading-[1.48] text-[#14110F] mb-8">
                  “{review.quote}”
                </blockquote>
              </div>

              <footer className="pt-5 border-t border-[#14110F]/10 flex items-center justify-between gap-4">
                <cite className="not-italic text-sm font-bold text-[#14110F]">
                  {review.author}
                </cite>
                <span className="text-xs font-medium text-[#4A423B]">
                  {review.source}
                </span>
              </footer>
            </article>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-center gap-2">
          {TESTIMONIALS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`${idx + 1}. yorumu göster (${item.author})`}
              className={`h-1.5 transition-all duration-300 ${
                idx === activeIndex
                  ? 'w-8 bg-[#14110F]'
                  : 'w-3 bg-[#14110F]/25 hover:bg-[#14110F]/55'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
