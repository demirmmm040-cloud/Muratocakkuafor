import React from 'react';
import {ArrowUpRight, Instagram} from 'lucide-react';
import {SALON_BRAND} from '../config/brand';
import {INSTAGRAM_HIGHLIGHTS} from '../data/salonData';
import {Reveal} from './Reveal';

export const InstagramSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 bg-[#F2E8D8] text-[#14110F] border-t border-[#14110F]/10">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-[#A87B22] mb-3">
                <Instagram className="w-4 h-4" aria-hidden="true" />
                <span>{SALON_BRAND.instagramHandle}</span>
              </div>
              <h2 className="font-editorial text-[clamp(2.1rem,3.6vw,3.35rem)] leading-[1.1] font-semibold text-[#14110F] text-balance mb-3">
                Instagram&apos;da Bizi Takip Edin.
              </h2>
              <p className="text-[15px] text-[#4A423B] max-w-xl">
                En yeni saç tasarımlarımızı, dönüşümlerimizi ve çalışmalarımızı keşfedin.
              </p>
            </div>

            <a
              href={SALON_BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#14110F] text-[#FAF6EE] text-xs font-bold tracking-[0.15em] uppercase whitespace-nowrap shrink-0 hover:bg-[#A87B22] transition-colors duration-200"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
              INSTAGRAM&apos;DA KEŞFET
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {INSTAGRAM_HIGHLIGHTS.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 70}>
              <a
                href={SALON_BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group h-full bg-white border border-[#14110F]/10 p-7 flex flex-col justify-between shadow-[0_4px_20px_rgba(20,17,15,0.04)] transition-colors duration-200 hover:bg-[#14110F] hover:text-[#FAF6EE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C99A3B]"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-editorial text-2xl font-semibold text-[#C99A3B] tabular-nums">
                      {item.index}.
                    </span>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#4A423B] group-hover:text-[#C99A3B] transition-colors"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="font-editorial text-2xl font-semibold mb-3">
                    {item.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-[#4A423B] group-hover:text-[#FAF6EE]/80 transition-colors">
                    {item.description}
                  </p>
                </div>

                <p className="mt-7 pt-4 border-t border-[#14110F]/10 group-hover:border-[#FAF6EE]/15 text-xs font-bold tracking-[0.14em] uppercase text-[#A87B22] group-hover:text-[#C99A3B]">
                  {SALON_BRAND.instagramHandle}
                </p>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
