import React from 'react';
import { STUDIO_IMAGES, WHATSAPP_NUMBER } from '../data/meowmoriesData';
import { scrollToSection } from '../utils/interactions';

export const HeroSection: React.FC = () => {
  return (
    <>
      {/* Full-Bleed Editorial Hero with Warm Atelier Gradient Overlay */}
      <section
        id="home"
        className="relative w-full bg-linen overflow-hidden min-h-[480px] sm:min-h-[540px] flex items-center scroll-mt-20"
      >
        {/* Full-Bleed Background Photo */}
        <img
          src={STUDIO_IMAGES.hero}
          alt="Koleksi photostrip cetak dan kamera analog studio MEOWMORIES"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Warm Atelier Readability Gradient Overlay (matching Shop page gradient, not dark) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 hidden lg:block"
          style={{
            background:
              'linear-gradient(95deg, rgba(244, 239, 232, 0.96) 0%, rgba(244, 239, 232, 0.86) 44%, rgba(244, 239, 232, 0.14) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 lg:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(244, 239, 232, 0.92) 0%, rgba(244, 239, 232, 0.85) 68%, rgba(244, 239, 232, 0.72) 100%)',
          }}
        />

        <div className="relative z-20 w-full max-w-[1280px] mx-auto px-5 sm:px-8 py-14 sm:py-20 reveal-el from-bottom">
          <div className="max-w-2xl space-y-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-clay">
              MEOWMORIES STUDIO · CANVA PHOTOSTRIP
            </p>

            <h1 className="font-serif text-[clamp(42px,5.4vw,72px)] font-normal leading-[1.04] tracking-[-0.02em] text-espresso">
              Abadikan moment indahmu{' '}
              <em className="italic text-clay">dalam bingkai photostrip</em>
            </h1>

            <p className="text-base sm:text-[17px] text-espresso/80 leading-[1.7] max-w-xl">
              Abadikan setiap momen spesialmu dengan photo strip yang estetik dan penuh cerita. Karena setiap tawa, kebersamaan, dan keseruan layak untuk dikenang.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => scrollToSection('shop')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-clay hover:bg-espresso active:bg-moss text-white text-xs font-semibold tracking-[0.06em] uppercase transition-all duration-150 active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Jelajahi Katalog</span>
                <span aria-hidden="true">→</span>
              </button>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  'Halo Meowmories, saya ingin pesan template photostrip custom'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-espresso/30 bg-white/80 hover:bg-espresso hover:text-white hover:border-espresso active:bg-clay active:text-white active:border-clay text-espresso text-xs font-semibold tracking-[0.06em] uppercase transition-all duration-150 active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Pesan Custom
              </a>
            </div>

            {/* Clean unboxed typographic metadata strip */}
            <div className="pt-5 border-t border-espresso/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-espresso/75">
              <span className="font-semibold text-espresso tabular-nums">12+ Kurasi Tema</span>
              <span aria-hidden="true">·</span>
              <span>100% Canva Free</span>
              <span aria-hidden="true">·</span>
              <span>Format 2×6 &amp; 4R</span>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Editorial Feature Strip */}
      <section aria-label="Keunggulan Studio" className="bg-linen border-y border-atelier py-4">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 flex flex-wrap items-center justify-center md:justify-between gap-x-8 gap-y-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-taupe">
          <span className="text-espresso">100% Canva Free</span>
          <span className="hidden sm:inline text-clay">/</span>
          <span>Akses Instan Seumur Hidup</span>
          <span className="hidden sm:inline text-clay">/</span>
          <span>Edit Mudah di HP &amp; Laptop</span>
          <span className="hidden sm:inline text-clay">/</span>
          <span>Presisi 2×6 Inch &amp; 4R</span>
        </div>
      </section>
    </>
  );
};
