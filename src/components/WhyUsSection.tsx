import React from 'react';
import {Award, HeartHandshake, Palette, Sparkles} from 'lucide-react';
import {SALON_IMAGES, WHY_US_PILLARS} from '../data/salonData';
import {Reveal} from './Reveal';
import {SmartImage} from './SmartImage';

const PILLAR_ICONS = [Award, Palette, Sparkles, HeartHandshake];

export const WhyUsSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 lg:py-32 bg-[#F2E8D8] text-[#14110F]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Sol: Tam yükseklikte lüks salon iç mekan fotoğrafı */}
          <Reveal className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[380px] lg:min-h-full overflow-hidden bg-[#14110F] shadow-[0_14px_40px_rgba(20,17,15,0.1)]">
              <SmartImage
                src={SALON_IMAGES.salonInterior}
                alt="Murat Ocak Hair Palace lüks salon iç tasarımı"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>

          {/* Sağ: Başlık ve 4 Avantaj */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <Reveal>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#A87B22] mb-3">
                Neden Murat Ocak Hair Palace?
              </p>
              <h2 className="font-editorial text-[clamp(2.1rem,3.6vw,3.35rem)] leading-[1.1] font-semibold text-[#14110F] text-balance mb-10">
                Güzelliğinizi Uzman Ellere Emanet Edin.
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {WHY_US_PILLARS.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx] || Award;
                return (
                  <Reveal key={pillar.index} delayMs={idx * 80}>
                    <div className="h-full bg-white p-7 border border-[#14110F]/10 shadow-[0_4px_20px_rgba(20,17,15,0.04)] flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1">
                      <div>
                        <div className="flex items-center justify-between mb-6">
                          <span className="font-editorial text-2xl font-semibold text-[#C99A3B] tabular-nums">
                            {pillar.index}.
                          </span>
                          <Icon
                            className="w-5 h-5 text-[#14110F]/80"
                            strokeWidth={1.6}
                            aria-hidden="true"
                          />
                        </div>

                        <h3 className="font-editorial text-2xl font-semibold text-[#14110F] mb-3">
                          {pillar.title}
                        </h3>
                      </div>

                      <p className="text-[14px] leading-relaxed text-[#4A423B]">
                        {pillar.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
