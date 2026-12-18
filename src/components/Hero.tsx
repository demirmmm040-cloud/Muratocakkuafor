import React, {useRef, useState} from 'react';
import {ArrowDownRight, Instagram, Pause, Play, Star, Volume2, VolumeX} from 'lucide-react';
import {buildWhatsAppUrl, SALON_BRAND} from '../config/brand';
import {SALON_HERO_VIDEO} from '../data/salonData';

export const Hero: React.FC = () => {
  const bookingUrl = buildWhatsAppUrl();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    const video = videoRef.current;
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
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <section
      id="ana-sayfa"
      className="relative min-h-[92vh] lg:min-h-screen w-full flex flex-col justify-end bg-[#14110F] text-[#FAF6EE] overflow-hidden"
    >
      {/* Tam ekran arka plan videosu */}
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          src={SALON_HERO_VIDEO}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          preload="auto"
          aria-label="Murat Ocak Hair Palace salon atmosferi ve saç tasarımı videosu"
          className="w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#14110F]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#14110F]/92 via-[#14110F]/68 to-[#14110F]/28"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#14110F]/95 via-[#14110F]/25 to-[#14110F]/45"
        />
      </div>

      {/* Video Kontrol Butonları */}
      <div className="absolute top-24 right-5 sm:right-8 z-20 flex items-center gap-2">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Arka plan videosunu duraklat' : 'Arka plan videosunu oynat'}
          className="w-10 h-10 flex items-center justify-center bg-[#14110F]/70 backdrop-blur-sm border border-[#FAF6EE]/30 text-[#FAF6EE] hover:border-[#C99A3B] hover:text-[#C99A3B] transition-colors"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </button>
        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? 'Video sesini aç' : 'Video sesini kapat'}
          className="w-10 h-10 flex items-center justify-center bg-[#14110F]/70 backdrop-blur-sm border border-[#FAF6EE]/30 text-[#FAF6EE] hover:border-[#C99A3B] hover:text-[#C99A3B] transition-colors"
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </div>

      {/* Hero ön plan tipografi ve butonlar */}
      <div className="relative z-10 max-w-[1360px] w-full mx-auto px-5 sm:px-8 pt-32 pb-12 sm:pb-16 lg:pb-20">
        <div className="max-w-3xl">
          <p className="text-xs sm:text-[13px] tracking-[0.22em] uppercase text-[#C99A3B] font-bold mb-5 drop-shadow-sm">
            GAZİANTEP <span aria-hidden="true" className="mx-2 text-[#FAF6EE]/50">•</span> LUXURY HAIR COLOR SPECIALIST
          </p>

          <h1 className="font-editorial text-[clamp(2.55rem,5.2vw,4.55rem)] leading-[1.07] font-semibold text-[#FAF6EE] tracking-tight text-balance mb-6 drop-shadow-[0_2px_18px_rgba(0,0,0,0.6)]">
            Saçınızda Sanata Dönüşen Dokunuşlar.
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-[#FAF6EE]/92 max-w-xl mb-9 font-normal drop-shadow-[0_1px_10px_rgba(0,0,0,0.6)]">
            Her saçın kendine özgü bir güzelliği var. Biz bu güzelliği profesyonel
            dokunuşlarla ortaya çıkarıyoruz.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#C99A3B] text-[#14110F] text-xs font-bold tracking-[0.16em] uppercase whitespace-nowrap shrink-0 hover:bg-[#FAF6EE] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C99A3B]"
            >
              RANDEVU OLUŞTURUN
              <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href="#calismalarimiz"
              className="inline-flex items-center justify-center px-7 py-4 bg-[#14110F]/45 backdrop-blur-sm border border-[#FAF6EE]/60 text-[#FAF6EE] text-xs font-bold tracking-[0.16em] uppercase whitespace-nowrap shrink-0 hover:bg-[#FAF6EE]/15 hover:border-[#FAF6EE] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF6EE]"
            >
              ÇALIŞMALARIMIZI KEŞFEDİN
            </a>

            <a
              href={SALON_BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#14110F]/45 backdrop-blur-sm border border-[#C99A3B]/80 text-[#FAF6EE] text-xs font-bold tracking-[0.16em] uppercase whitespace-nowrap shrink-0 hover:bg-[#C99A3B] hover:text-[#14110F] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C99A3B]"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
              INSTAGRAM
            </a>
          </div>
        </div>

        {/* Alt marka imzası ve gerçek Google değerlendirme şeridi */}
        <div className="mt-12 pt-7 border-t border-[#FAF6EE]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="font-editorial text-sm tracking-[0.2em] uppercase font-semibold text-[#FAF6EE]">
              {SALON_BRAND.shortName} <span className="text-[#C99A3B]">·</span>{' '}
              {SALON_BRAND.subName}
            </span>
            <span
              aria-hidden="true"
              className="hidden sm:inline-block h-3 w-[1px] bg-[#FAF6EE]/30"
            />
            <span className="hidden sm:inline text-xs font-medium text-[#FAF6EE]/85">
              Ombre · Sombre · Brushlight
            </span>
          </div>

          <a
            href="#musteri-yorumlari"
            className="inline-flex items-center gap-2.5 text-xs sm:text-[13px] text-[#FAF6EE]/95 hover:text-[#C99A3B] transition-colors whitespace-nowrap"
          >
            <span className="inline-flex items-center gap-0.5 text-[#C99A3B]" aria-hidden="true">
              <Star className="w-3.5 h-3.5 fill-current" />
              <Star className="w-3.5 h-3.5 fill-current" />
              <Star className="w-3.5 h-3.5 fill-current" />
              <Star className="w-3.5 h-3.5 fill-current" />
              <Star className="w-3.5 h-3.5 fill-current" />
            </span>
            <span className="tabular-nums font-semibold">
              {SALON_BRAND.googleRating} / 5 Google Puanı
            </span>
            <span aria-hidden="true" className="text-[#FAF6EE]/35">
              ·
            </span>
            <span className="tabular-nums text-[#FAF6EE]/85">
              {SALON_BRAND.googleReviewCount} Müşteri Yorumu
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};
