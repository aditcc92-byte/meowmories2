import React, { useEffect, useRef, useState } from 'react';
import { STUDIO_IMAGES } from '../data/meowmoriesData';
import { prefersReducedMotion } from '../utils/interactions';

interface PhotoboothVideoSectionProps {
  onOpenShopPage: () => void;
}

export const PhotoboothVideoSection: React.FC<PhotoboothVideoSectionProps> = ({
  onOpenShopPage,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(() => !prefersReducedMotion());
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (prefersReducedMotion()) {
      video.pause();
      setIsPlaying(false);
    } else {
      video.play().catch(() => {
        setIsPlaying(false);
      });
    }
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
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
      aria-label="Video momen foto bersama"
      className="bg-linen/60 border-t border-atelier py-16 sm:py-24"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="reveal-el from-bottom flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-8 border-b border-atelier">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-clay mb-2.5">
              MOMEN PHOTOBOOTH
            </p>
            <h2 className="font-serif text-[clamp(32px,4.4vw,50px)] font-normal leading-[1.08] tracking-[-0.02em] text-espresso">
              Abadikan keseruan <em className="italic">di setiap jepretan.</em>
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenShopPage}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-espresso hover:bg-clay active:bg-moss text-white text-xs font-semibold tracking-[0.04em] transition-all duration-150 active:scale-[0.97] whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
          >
            <span>Pilih Template Photostrip</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>

        {/* 100% Responsive Full-Width Video Frame */}
        <div className="reveal-el from-bottom relative w-full rounded-2xl overflow-hidden border border-atelier bg-espresso shadow-[0_24px_60px_rgba(30,27,24,0.12)]">
          <div className="relative w-full aspect-video max-h-[640px]">
            <video
              ref={videoRef}
              src={STUDIO_IMAGES.photoboothVideo}
              poster={STUDIO_IMAGES.videoPoster}
              autoPlay={!prefersReducedMotion()}
              muted={isMuted}
              loop
              playsInline
              preload="metadata"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              className="w-full h-full object-cover block"
            />

            {/* Subtle Bottom Readability Gradient on sm+ */}
            <div
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-espresso/85 via-espresso/30 to-transparent"
            />
          </div>

          {/* Responsive Caption & Video Controls (stacked bar on mobile, overlay on sm+) */}
          <div className="p-4 sm:p-7 bg-espresso sm:bg-transparent sm:absolute sm:inset-x-0 sm:bottom-0 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-lg text-white">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-sand">
                REKAM TAWA &amp; GAYA SPONTAN
              </p>
              <p className="mt-1 font-serif text-lg sm:text-2xl leading-snug text-white">
                Dari pose seru bersama teman hingga cetak rapi ke bingkai photostrip MEOWMORIES.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Jeda video' : 'Putar video'}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 text-white text-xs font-semibold transition-colors"
              >
                <span>{isPlaying ? 'Jeda' : 'Putar'}</span>
              </button>
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? 'Nyalakan suara video' : 'Bisukan video'}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 text-white text-xs font-semibold transition-colors"
              >
                <span>{isMuted ? 'Suara Mati' : 'Suara Aktif'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
