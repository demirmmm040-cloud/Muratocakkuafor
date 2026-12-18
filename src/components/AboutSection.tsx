import React from 'react';
import {ArrowUpRight} from 'lucide-react';
import {buildWhatsAppUrl, SALON_BRAND} from '../config/brand';
import {SALON_IMAGES} from '../data/salonData';
import {BrandMark} from './BrandMark';
import {Reveal} from './Reveal';
import {SmartImage} from './SmartImage';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="hakkimizda"
      className="py-20 sm:py-28 lg:py-32 bg-[#FAF6EE] text-[#14110F] border-b border-[#14110F]/10"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Sol editoryal metin sütunu */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <Reveal>
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#A87B22] mb-4">
                Hakkımızda <span aria-hidden="true" className="mx-1.5 text-[#4A423B]/50">·</span>{' '}
                {SALON_BRAND.city}
              </p>

              <h2 className="font-editorial text-[clamp(2.1rem,3.6vw,3.35rem)] leading-[1.1] font-semibold text-[#14110F] text-balance mb-7">
                Güzellik Detaylarda Saklıdır.
              </h2>

              <p className="text-base sm:text-[17px] leading-[1.75] text-[#14110F]/90 mb-6">
                Murat Ocak Hair Palace olarak saç tasarımını yalnızca bir uygulama değil,
                kişiye özel bir güzellik deneyimi olarak görüyoruz. Saçınızın yapısını,
                karakterini ve beklentilerinizi ön planda tutarak size en uygun görünümü
                tasarlıyoruz.
              </p>

              <p className="text-[15px] leading-[1.75] text-[#4A423B] mb-8">
                Saç sağlığını koruma ilkesini her işlemin merkezine koyuyor; özellikle ombre,
                sombre, brushlight ve doğal renk geçişlerinde yüz hatlarınızla bütünleşen,
                uzadıkça zarafetini koruyan sonuçlar üretiyoruz.
              </p>

              <div className="pt-6 border-t border-[#14110F]/12 space-y-3 mb-9">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A87B22]">
                  Uzmanlık İmzası
                </p>
                <p className="font-editorial text-xl sm:text-2xl text-[#14110F] italic">
                  “{SALON_BRAND.instagramBio.join(' — ')}”
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={120}>
              <div className="flex flex-wrap items-center gap-6">
                <a
                  href={buildWhatsAppUrl(
                    'Merhaba Murat Ocak Hair Palace, saç analizi ve randevu hakkında bilgi almak istiyorum.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#14110F] text-[#FAF6EE] text-xs font-bold tracking-[0.15em] uppercase whitespace-nowrap shrink-0 hover:bg-[#A87B22] transition-colors duration-200"
                >
                  Ücretsiz Ön Görüşme
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#4A423B]">
                    Kurucu &amp; Renk Uzmanı
                  </p>
                  <p className="font-editorial text-xl font-semibold text-[#14110F]">
                    {SALON_BRAND.owner}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Sağ: Murat Ocak gerçek salon fotoğrafı ve editoryal felsefe kartı */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch">
            <Reveal className="sm:col-span-7 flex flex-col">
              <div className="relative flex-1 min-h-[380px] sm:min-h-[480px] overflow-hidden bg-[#F2E8D8] shadow-[0_12px_36px_rgba(20,17,15,0.08)]">
                <SmartImage
                  src={SALON_IMAGES.realMuratOcakWork}
                  alt="Murat Ocak ve müşterisi - doğal geçişli sarı saç tasarımı"
                  className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="pt-3 flex items-center justify-between text-xs font-medium text-[#4A423B]">
                <span>Murat Ocak · Kişiye Özel Sarı Saç Tasarımı</span>
                <span>Şahinbey Studio</span>
              </div>
            </Reveal>

            <Reveal delayMs={120} className="sm:col-span-5 flex flex-col justify-between gap-5">
              <div className="bg-[#14110F] text-[#FAF6EE] p-7 sm:p-8 flex-1 flex flex-col justify-between shadow-[0_12px_36px_rgba(20,17,15,0.12)]">
                <div>
                  <BrandMark className="w-12 h-7 mb-6" />
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C99A3B] mb-3">
                    Renklendirme Disiplini
                  </p>
                  <h3 className="font-editorial text-2xl sm:text-3xl leading-snug font-semibold text-[#FAF6EE] mb-4">
                    Her Saçın Kimliğine Özel Tonlama.
                  </h3>
                  <p className="text-sm leading-relaxed text-[#FAF6EE]/80">
                    Kalıp renkler yerine ten renginiz, göz tonunuz ve saç telinizin
                    yapısıyla uyumlu özgün formüller hazırlıyoruz.
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-[#FAF6EE]/15 flex items-baseline justify-between">
                  <span className="font-editorial text-3xl font-semibold text-[#C99A3B] tabular-nums">
                    {SALON_BRAND.googleRating} / 5
                  </span>
                  <span className="text-xs font-medium text-[#FAF6EE]/75 tabular-nums">
                    {SALON_BRAND.googleReviewCount} Google Yorumu
                  </span>
                </div>
              </div>

              <div className="bg-[#F2E8D8] border border-[#14110F]/10 p-6 sm:p-7">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A87B22] mb-2">
                  Salon Felsefemiz
                </p>
                <p className="font-editorial text-xl font-semibold leading-snug text-[#14110F] mb-3">
                  Saçınızın sağlığına zarar verecek hiçbir uygulamayı önermiyoruz.
                </p>
                <p className="text-[13px] leading-relaxed text-[#4A423B]">
                  Her işlem öncesi saç telinin elastikiyetini değerlendiriyor, şeffaf ve
                  dürüst danışmanlıkla kalıcı güzellik sunuyoruz.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
