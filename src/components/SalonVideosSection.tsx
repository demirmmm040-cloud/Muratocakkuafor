import React, {useEffect, useRef, useState} from 'react';
import {Film, Pause, Play, Upload, Volume2, VolumeX} from 'lucide-react';
import {SALON_REELS, SalonReelItem} from '../data/salonData';
import {Reveal} from './Reveal';

interface VideoSlotCardProps {
  reel: SalonReelItem;
}

const VideoSlotCard: React.FC<VideoSlotCardProps> = ({reel}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [customVideoUrl, setCustomVideoUrl] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const activeVideoSrc = customVideoUrl || reel.videoUrl;

  useEffect(() => {
    return () => {
      if (customVideoUrl) {
        URL.revokeObjectURL(customVideoUrl);
      }
    };
  }, [customVideoUrl]);

  const handleTogglePlay = () => {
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

  const handleToggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const handleSelectLocalVideo = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (customVideoUrl) {
      URL.revokeObjectURL(customVideoUrl);
    }
    const objectUrl = URL.createObjectURL(file);
    setCustomVideoUrl(objectUrl);
    setIsPlaying(true);
  };

  return (
    <article className="flex flex-col bg-[#1E1916] text-[#FAF6EE] border border-[#C99A3B]/25 overflow-hidden shadow-[0_14px_40px_rgba(0,0,0,0.3)]">
      <div className="relative aspect-[9/16] w-full bg-[#14110F] overflow-hidden">
        {activeVideoSrc ? (
          <>
            <video
              ref={videoRef}
              src={activeVideoSrc}
              loop
              muted={isMuted}
              playsInline
              preload="metadata"
              autoPlay={Boolean(customVideoUrl)}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              className="w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14110F]/85 via-transparent to-[#14110F]/30"
            />

            <div className="absolute inset-x-0 bottom-0 p-5 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label={isPlaying ? `${reel.title} duraklat` : `${reel.title} oynat`}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#C99A3B] text-[#14110F] text-xs font-bold tracking-[0.14em] uppercase hover:bg-[#FAF6EE] transition-colors"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    Duraklat
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    Videoyu Oynat
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={isMuted ? 'Sesi aç' : 'Sesi kapat'}
                className="w-10 h-10 flex items-center justify-center bg-[#14110F]/80 border border-[#FAF6EE]/30 text-[#FAF6EE] hover:border-[#C99A3B] hover:text-[#C99A3B] transition-colors"
              >
                {isMuted ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>
            </div>
          </>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-[#231D19] via-[#1A1512] to-[#14110F]">
            <div className="w-14 h-14 border border-[#C99A3B]/60 flex items-center justify-center mb-5 text-[#C99A3B]">
              <Film className="w-6 h-6" strokeWidth={1.5} aria-hidden="true" />
            </div>

            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C99A3B] mb-2 tabular-nums">
              Video Alanı {reel.index}
            </span>

            <h3 className="font-editorial text-2xl font-semibold text-[#FAF6EE] mb-3">
              {reel.title}
            </h3>

            <p className="text-[13px] leading-relaxed text-[#FAF6EE]/75 max-w-xs mb-6">
              {reel.subtitle}
            </p>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-5 py-3 border border-[#C99A3B] text-[#C99A3B] text-xs font-bold tracking-[0.14em] uppercase hover:bg-[#C99A3B] hover:text-[#14110F] transition-colors"
            >
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
              Video Seç &amp; Önizle
            </button>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="video/*"
          onChange={handleSelectLocalVideo}
          className="hidden"
          aria-label={`${reel.title} için video dosyası seç`}
        />
      </div>

      <div className="p-5 sm:p-6 flex items-center justify-between gap-4 border-t border-[#FAF6EE]/12">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C99A3B] mb-1 tabular-nums">
            {reel.index}. <span aria-hidden="true">·</span> {reel.category}
          </p>
          <p className="font-editorial text-xl font-semibold text-[#FAF6EE]">
            {reel.title}
          </p>
        </div>

        {activeVideoSrc && (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FAF6EE]/75 hover:text-[#C99A3B] transition-colors whitespace-nowrap shrink-0"
          >
            Değiştir
          </button>
        )}
      </div>
    </article>
  );
};

export const SalonVideosSection: React.FC = () => {
  return (
    <section
      id="salon-videolari"
      className="py-20 sm:py-24 bg-[#14110F] text-[#FAF6EE] border-t border-[#C99A3B]/20"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 mb-12 border-b border-[#FAF6EE]/15">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#C99A3B] mb-3">
                Salon Videolarımız
              </p>
              <h2 className="font-editorial text-[clamp(2.1rem,3.6vw,3.35rem)] leading-[1.1] font-semibold text-[#FAF6EE] text-balance">
                Atölyeden Canlı Uygulamalar.
              </h2>
            </div>

            <p className="text-sm sm:text-[15px] leading-relaxed text-[#FAF6EE]/78 max-w-md">
              Renklendirme, kesim ve bakım süreçlerimizden seçili 3 dikey video vitrini.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SALON_REELS.map((reel, idx) => (
            <Reveal key={reel.id} delayMs={idx * 80}>
              <VideoSlotCard reel={reel} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
