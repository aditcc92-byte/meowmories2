import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { prefersReducedMotion } from '../utils/interactions';

interface TutorialStep {
  num: string;
  startSec: number;
  timeLabel: string;
  title: string;
  text: string;
}

const EDIT_STEPS: TutorialStep[] = [
  {
    num: '01',
    startSec: 0,
    timeLabel: '00:00',
    title: 'Terima Link via Email',
    text: 'Setelah membeli produk, pelanggan akan menerima link template yang dikirim lewat email.',
  },
  {
    num: '02',
    startSec: 2,
    timeLabel: '00:02',
    title: 'Arahkan Otomatis ke Canva',
    text: 'Ketika link tersebut diklik, otomatis akan mengarahkan ke aplikasi Canva.',
  },
  {
    num: '03',
    startSec: 3.6,
    timeLabel: '00:04',
    title: 'Buat Salinan Template',
    text: 'Buat salinan templatenya terlebih dahulu di aplikasi Canva.',
  },
  {
    num: '04',
    startSec: 5.2,
    timeLabel: '00:05',
    title: 'Isi Foto, Warna & Ornamen',
    text: 'Kemudian edit tambahkan foto pada setiap bingkai pada templatenya, pelanggan juga bisa mengganti warna desain atau menambah ornamen lain dari aplikasi Canva.',
  },
  {
    num: '05',
    startSec: 8,
    timeLabel: '00:08',
    title: 'Siap Simpan, Cetak & Bagikan',
    text: 'Foto dengan desain photostrip yang keren dan estetik siap untuk disimpan, dicetak, atau dibagikan ke orang tersayang.',
  },
];

const TUTORIAL_VIDEO_SRC = '/assets/aistudio/WhatsApp_Video_2026-12-10_at_14.54.00_5c6f764d.mp4';
const TUTORIAL_POSTER_SRC = '/src/assets/images/canva_edit_tutorial_poster.jpg';

export const ShopTutorialVideoSection: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(() => !prefersReducedMotion());
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [progressPct, setProgressPct] = useState<number>(0);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (prefersReducedMotion()) {
      video.pause();
      setIsPlaying(false);
    } else {
      video.play().catch(() => setIsPlaying(false));
    }
  }, []);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;
    const t = video.currentTime;
    const dur = video.duration || 10;
    setProgressPct(Math.min(100, (t / dur) * 100));

    let found = 0;
    for (let i = EDIT_STEPS.length - 1; i >= 0; i--) {
      if (t >= EDIT_STEPS[i].startSec - 0.15) {
        found = i;
        break;
      }
    }
    setActiveStepIndex(found);
  };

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
    if (!video.muted && video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
  };

  const jumpToStep = (step: TutorialStep, idx: number) => {
    const video = videoRef.current;
    setActiveStepIndex(idx);
    if (!video) return;
    video.currentTime = step.startSec;
    video.muted = false;
    setIsMuted(false);
    video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
  };

  const replayFromStart = () => {
    jumpToStep(EDIT_STEPS[0], 0);
  };

  const activeStep = EDIT_STEPS[activeStepIndex] || EDIT_STEPS[0];

  return (
    <section
      id="cara-mengedit-template"
      aria-label="Video panduan cara mengedit template Canva"
      className="py-14 sm:py-20 bg-linen/65 border-y border-atelier"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-9">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-6 border-b border-atelier reveal-el from-bottom">
          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-clay">
              PANDUAN PENGGUNAAN TEMPLATE
            </p>
            <h2 className="font-serif text-[clamp(32px,4.2vw,48px)] font-normal leading-[1.08] tracking-[-0.02em] text-espresso">
              Cara Mengedit <em className="italic text-clay">(Sangat Mudah!)</em>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-taupe max-w-md leading-relaxed">
            Ikuti 5 langkah singkat berikut mulai dari membuka tautan di email, mengganti foto &amp; ornamen di Canva Gratis, hingga mencetak hasil photostrip.
          </p>
        </div>

        {/* Main 12-Col Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left 7 Cols: Elevated Warm Studio Video Showcase */}
          <div className="lg:col-span-7 reveal-el from-bottom">
            <div className="rounded-2xl overflow-hidden border border-atelier bg-espresso shadow-[0_26px_64px_rgba(30,27,24,0.18)]">
              {/* Top Minimal Video Header Bar */}
              <div className="px-5 py-3 bg-espresso border-b border-white/10 flex items-center justify-between gap-3 text-xs text-white">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="font-serif text-base font-semibold text-sand tabular-nums">
                    {activeStep.num}
                  </span>
                  <span aria-hidden="true" className="text-white/30">·</span>
                  <span className="font-medium truncate">{activeStep.title}</span>
                </div>
                <span className="text-[11px] text-white/65 tabular-nums shrink-0">
                  Tutorial 00:10
                </span>
              </div>

              {/* 16:9 HD Video Container */}
              <div className="relative aspect-video w-full bg-espresso group">
                <video
                  ref={videoRef}
                  src={TUTORIAL_VIDEO_SRC}
                  poster={TUTORIAL_POSTER_SRC}
                  autoPlay={!prefersReducedMotion()}
                  muted={isMuted}
                  loop
                  playsInline
                  controls
                  preload="metadata"
                  onTimeUpdate={handleTimeUpdate}
                  onVolumeChange={(e) => setIsMuted(e.currentTarget.muted)}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  className="w-full h-full object-cover block"
                />
              </div>

              {/* Slim Live Chapter Progress Track */}
              <div className="h-1 w-full bg-white/10">
                <div
                  style={{ width: `${progressPct.toFixed(1)}%` }}
                  className="h-full bg-clay transition-[width] duration-150 ease-linear"
                />
              </div>

              {/* Bottom Studio Control Bar */}
              <div className="px-4 sm:px-5 py-3.5 bg-espresso flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={togglePlay}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-clay hover:bg-white hover:text-espresso active:bg-moss active:text-white text-white text-xs font-semibold transition-all duration-150 active:scale-[0.97] cursor-pointer"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5" strokeWidth={2} />
                        <span>Jeda</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" strokeWidth={2} />
                        <span>Putar</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? 'Nyalakan suara narasi video' : 'Bisukan suara video'}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full border text-xs font-semibold transition-all duration-150 active:scale-[0.97] cursor-pointer ${
                      isMuted
                        ? 'border-white/25 bg-white/10 hover:bg-white hover:text-espresso text-white'
                        : 'border-clay bg-clay/20 hover:bg-clay text-sand hover:text-white'
                    }`}
                  >
                    {isMuted ? (
                      <>
                        <VolumeX className="w-3.5 h-3.5" strokeWidth={2} />
                        <span>Nyalakan Suara</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5" strokeWidth={2} />
                        <span>Suara Aktif</span>
                      </>
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={replayFromStart}
                  aria-label="Putar ulang video dari awal"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/20 hover:bg-white hover:text-espresso active:bg-clay active:text-white text-white/90 text-xs font-medium transition-all duration-150 active:scale-[0.97] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.9} />
                  <span>Ulangi</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Synced 5-Step Interactive Guide */}
          <div
            className="lg:col-span-5 space-y-3 reveal-el from-bottom"
            style={{ '--reveal-delay': '80ms' } as React.CSSProperties}
          >
            <div className="space-y-2.5">
              {EDIT_STEPS.map((step, idx) => {
                const isActive = idx === activeStepIndex;
                return (
                  <button
                    key={step.num}
                    type="button"
                    onClick={() => jumpToStep(step, idx)}
                    className={`w-full text-left rounded-xl border p-3.5 sm:p-4 transition-all duration-200 cursor-pointer flex items-start gap-3.5 ${
                      isActive
                        ? 'bg-white border-clay shadow-md ring-1 ring-clay/25'
                        : 'bg-canvas/90 border-atelier hover:bg-white hover:border-espresso/35'
                    }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-full font-serif text-base font-semibold flex items-center justify-center shrink-0 transition-colors ${
                        isActive
                          ? 'bg-clay text-white'
                          : 'bg-linen border border-atelier text-espresso'
                      }`}
                    >
                      {idx + 1}
                    </span>

                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span
                          className={`font-semibold ${
                            isActive ? 'text-clay' : 'text-espresso'
                          }`}
                        >
                          {step.title}
                        </span>
                        <span className="font-mono text-[10px] text-taupe tabular-nums">
                          {step.timeLabel}
                        </span>
                      </div>
                      <p
                        className={`text-xs leading-relaxed ${
                          isActive ? 'text-espresso' : 'text-taupe'
                        }`}
                      >
                        {step.text}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <p className="text-[11px] text-taupe pl-1">
              Klik salah satu langkah di atas untuk melompat langsung ke bagian video beserta narasi suaranya.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
