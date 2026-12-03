import React from 'react';
import { STUDIO_IMAGES, WHATSAPP_NUMBER } from '../data/meowmoriesData';
import { scrollToSection } from '../utils/interactions';

export const HeroSection: React.FC = () => {
  return (
    <>
      {/* Split Asymmetric Editorial Hero */}
      <section
        id="home"
        className="relative bg-canvas pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 overflow-hidden scroll-mt-20"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
            {/* Left Editorial Column */}
            <div className="lg:col-span-6 space-y-6 reveal-el from-bottom">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-clay">
                MEOWMORIES STUDIO · CANVA PHOTOSTRIP
              </p>

              <h1 className="font-serif text-[clamp(44px,5.8vw,78px)] font-normal leading-[1.03] tracking-[-0.02em] text-espresso max-w-xl">
                Abadikan tawa dalam{' '}
                <em className="italic text-clay">bingkai photostrip.</em>
              </h1>

              <p className="text-[15px] sm:text-base text-taupe leading-[1.85] max-w-lg">
                Koleksi template photostrip editorial yang dirancang untuk momen wisuda, ulang tahun, konser, hingga kado personal. Langsung diedit di Canva Gratis lewat HP atau laptop, presisi cetak 2×6 inch dan lembar 4R.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => scrollToSection('shop')}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-clay hover:bg-espresso text-white text-xs font-semibold tracking-[0.06em] uppercase transition-colors whitespace-nowrap shrink-0"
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
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-espresso/30 hover:border-espresso hover:bg-linen text-espresso text-xs font-semibold tracking-[0.06em] uppercase transition-colors whitespace-nowrap shrink-0"
                >
                  Pesan Custom
                </a>
              </div>

              {/* Clean unboxed typographic metadata strip */}
              <div className="pt-6 border-t border-atelier flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-taupe">
                <span className="font-semibold text-espresso tabular-nums">12+ Kurasi Tema</span>
                <span aria-hidden="true">·</span>
                <span>100% Canva Free</span>
                <span aria-hidden="true">·</span>
                <span>Format 2×6 &amp; 4R</span>
              </div>
            </div>

              {/* Right Framed Studio Visual */}
            <div className="lg:col-span-6 relative reveal-el from-bottom" style={{ '--reveal-delay': '100ms' } as React.CSSProperties}>
              <div className="relative rounded-2xl overflow-hidden border border-atelier bg-linen shadow-[0_24px_60px_rgba(30,27,24,0.08)]">
                <div className="aspect-[4/3] sm:aspect-[16/11] overflow-hidden">
                  <img
                    src={STUDIO_IMAGES.hero}
                    alt="Koleksi photostrip cetak dan kamera analog studio MEOWMORIES"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="px-5 py-3.5 bg-linen border-t border-atelier flex items-center justify-between text-[11px] text-taupe">
                  <span className="font-semibold uppercase tracking-[0.14em] text-espresso">
                    Editorial Archive
                  </span>
                  <span>300 DPI Print Ready</span>
                </div>
              </div>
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
