import React, {useRef, useState} from 'react';
import {
  Clock,
  Instagram,
  MapPin,
  MessageCircle,
  Navigation,
  Pause,
  Phone,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  SALON_BRAND,
  SALON_PHONE_DISPLAY,
  SALON_PHONE_TEL,
} from '../config/brand';
import {SALON_LOCATION_VIDEO} from '../data/salonData';
import {Reveal} from './Reveal';

export const ContactSection: React.FC = () => {
  const locationVideoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    const video = locationVideoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = locationVideoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <section
      id="iletisim"
      className="py-20 sm:py-28 lg:py-32 bg-[#FAF6EE] text-[#14110F]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#A87B22] mb-3">
              İletişim &amp; Konum
            </p>
            <h2 className="font-editorial text-[clamp(2.1rem,3.6vw,3.35rem)] leading-[1.1] font-semibold text-[#14110F] text-balance">
              Sizi Salonumuzda Ağırlamaktan Mutluluk Duyarız.
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Sol: İletişim Bilgileri */}
          <Reveal className="lg:col-span-7 flex flex-col justify-between bg-white p-7 sm:p-10 lg:p-12 border border-[#14110F]/12 shadow-[0_8px_30px_rgba(20,17,15,0.05)]">
            <div>
              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold tracking-wide text-[#14110F] mb-8">
                {SALON_BRAND.name}
              </h3>

              <dl className="space-y-6 text-[15px]">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="w-5 h-5 text-[#A87B22] shrink-0 mt-0.5"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-[0.16em] text-[#4A423B] mb-1">
                      Adres
                    </dt>
                    <dd className="leading-relaxed text-[#14110F]">
                      {SALON_BRAND.fullAddress}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone
                    className="w-5 h-5 text-[#A87B22] shrink-0 mt-0.5"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-[0.16em] text-[#4A423B] mb-1">
                      Telefon
                    </dt>
                    <dd>
                      <a
                        href={SALON_PHONE_TEL}
                        className="tabular-nums font-semibold text-[#14110F] hover:text-[#A87B22] transition-colors"
                      >
                        {SALON_PHONE_DISPLAY}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Instagram
                    className="w-5 h-5 text-[#A87B22] shrink-0 mt-0.5"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-[0.16em] text-[#4A423B] mb-1">
                      Instagram
                    </dt>
                    <dd>
                      <a
                        href={SALON_BRAND.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#14110F] hover:text-[#A87B22] transition-colors"
                      >
                        {SALON_BRAND.instagramHandle}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock
                    className="w-5 h-5 text-[#A87B22] shrink-0 mt-0.5"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-[0.16em] text-[#4A423B] mb-1">
                      Çalışma Bilgisi
                    </dt>
                    <dd className="text-[#14110F] font-medium tabular-nums">
                      {SALON_BRAND.closingTimeNote}.
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-10 pt-7 border-t border-[#14110F]/12 flex flex-wrap gap-3">
              <a
                href={SALON_BRAND.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#14110F] text-[#FAF6EE] text-xs font-bold tracking-[0.13em] uppercase whitespace-nowrap hover:bg-[#A87B22] transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                Yol Tarifi Al
              </a>

              <a
                href={SALON_PHONE_TEL}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#14110F]/30 text-[#14110F] text-xs font-bold tracking-[0.13em] uppercase whitespace-nowrap hover:bg-[#14110F] hover:text-[#FAF6EE] transition-colors"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                Telefon Et
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#C99A3B] text-[#14110F] text-xs font-bold tracking-[0.13em] uppercase whitespace-nowrap hover:bg-[#14110F] hover:text-[#FAF6EE] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                WhatsApp&apos;tan Ulaş
              </a>
            </div>
          </Reveal>

          {/* Sağ: Konum Rehberi Videosu */}
          <Reveal delayMs={100} className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[420px] lg:max-w-none aspect-[9/16] max-h-[600px] bg-[#14110F] border border-[#14110F]/15 overflow-hidden shadow-[0_12px_36px_rgba(20,17,15,0.14)]">
              <video
                ref={locationVideoRef}
                src={SALON_LOCATION_VIDEO}
                autoPlay
                loop
                muted={isMuted}
                playsInline
                preload="metadata"
                aria-label="Murat Ocak Hair Palace yol tarifi ve konum rehberi videosu"
                className="w-full h-full object-cover"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14110F]/85 via-transparent to-[#14110F]/35"
              />

              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                <span className="bg-[#14110F]/80 backdrop-blur-sm px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#C99A3B]">
                  Konum Rehberi
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Konum videosunu duraklat' : 'Konum videosunu oynat'}
                    className="w-9 h-9 flex items-center justify-center bg-[#14110F]/80 backdrop-blur-sm border border-[#FAF6EE]/30 text-[#FAF6EE] hover:border-[#C99A3B] hover:text-[#C99A3B] transition-colors"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? 'Konum videosu sesini aç' : 'Konum videosu sesini kapat'}
                    className="w-9 h-9 flex items-center justify-center bg-[#14110F]/80 backdrop-blur-sm border border-[#FAF6EE]/30 text-[#FAF6EE] hover:border-[#C99A3B] hover:text-[#C99A3B] transition-colors"
                  >
                    {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-6 text-[#FAF6EE]">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C99A3B] mb-1">
                  Kolay Ulaşım
                </p>
                <p className="font-editorial text-xl font-semibold leading-snug">
                  Defa Life · Şahinbey Parkı Durağı · Opet Karataş Yakını
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
