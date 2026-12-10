import React, { useState } from 'react';
import { FAQS, STUDIO_IMAGES, TESTIMONIALS } from '../data/meowmoriesData';
import { scrollToSection } from '../utils/interactions';

const STEPS = [
  {
    number: '01',
    title: 'Klik Link Template Canva',
    tip: 'Tersedia selamanya di akun Canva Free kamu.',
    image: STUDIO_IMAGES.canvaDesk,
    alt: 'Membuka template Canva di laptop dan smartphone',
    description:
      'Setelah checkout via Lynk.id atau WhatsApp, kamu langsung menerima tautan template Canva berakses seumur hidup untuk dibuka di aplikasi HP maupun browser laptop.',
  },
  {
    number: '02',
    title: 'Drag & Drop Foto Favorit',
    tip: 'Otomatis rapi di dalam 3–4 frame presisi.',
    image: STUDIO_IMAGES.hero,
    alt: 'Menyusun foto ke dalam frame photostrip',
    description:
      'Unggah foto dari galeri lalu seret langsung ke dalam kotak frame yang tersedia. Kamu bebas mengganti teks tanggal, nama acara, atau menyesuaikan warna latar.',
  },
  {
    number: '03',
    title: 'Download & Cetak 2×6 / 4R',
    tip: 'Resolusi 300 DPI tanpa watermark Canva.',
    image: STUDIO_IMAGES.printCutter,
    alt: 'Mencetak hasil photostrip ukuran 2x6 dan 4R',
    description:
      'Simpan sebagai PNG atau PDF Print beresolusi tinggi tanpa watermark. Setiap paket sudah dilengkapi lembar 4R (isi 2 strip) lengkap dengan garis bantu potong tipis.',
  },
];

interface HelpSectionProps {
  onOpenHelpPage?: () => void;
}

export const HelpSection: React.FC<HelpSectionProps> = ({ onOpenHelpPage }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const currentStep = STEPS[activeStep];
  const featuredFaqs = FAQS.slice(0, 3);

  return (
    <section id="help" className="scroll-mt-20">
      {/* A. Interactive 2-Column Studio Guide on Warm Linen */}
      <div className="bg-linen border-y border-atelier py-20 sm:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Interactive Step Selector */}
            <div className="lg:col-span-6 space-y-8 reveal-el from-bottom">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-clay mb-3">
                  PANDUAN CANVA FREE
                </p>
                <h2 className="font-serif text-[clamp(32px,4.2vw,48px)] font-normal leading-[1.08] tracking-[-0.02em] text-espresso">
                  Tiga langkah sederhana,{' '}
                  <em className="italic">langsung siap cetak.</em>
                </h2>
              </div>

              <div className="border-t border-atelier divide-y divide-atelier">
                {STEPS.map((step, idx) => {
                  const isActive = idx === activeStep;
                  return (
                    <button
                      key={step.number}
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      className={`w-full py-5 px-4 -mx-4 rounded-xl text-left transition-colors flex items-start gap-4 ${
                        isActive ? 'bg-white shadow-sm' : 'hover:bg-white/60'
                      }`}
                    >
                      <span
                        className={`font-serif text-xl tabular-nums shrink-0 mt-0.5 ${
                          isActive ? 'text-clay font-semibold' : 'text-taupe'
                        }`}
                      >
                        {step.number}
                      </span>
                      <div>
                        <h3 className="font-serif text-xl sm:text-2xl text-espresso">
                          {step.title}
                        </h3>
                        <p className="mt-1.5 text-xs sm:text-sm text-taupe leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => scrollToSection('shop')}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-espresso hover:bg-clay active:bg-moss text-white text-xs font-semibold tracking-[0.06em] uppercase transition-all duration-150 active:scale-[0.97] cursor-pointer"
                >
                  <span>Pilih Template Sekarang</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>

            {/* Right Active Visual Preview Frame */}
            <div className="lg:col-span-6 reveal-el from-bottom" style={{ '--reveal-delay': '90ms' } as React.CSSProperties}>
              <div className="rounded-2xl overflow-hidden border border-atelier bg-white shadow-[0_20px_50px_rgba(30,27,24,0.08)]">
                <div className="aspect-[4/3] overflow-hidden bg-sand">
                  <img
                    src={currentStep.image}
                    alt={currentStep.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-all duration-500"
                  />
                </div>
                <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-atelier">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-clay">
                      Langkah {currentStep.number} · {currentStep.title}
                    </p>
                    <p className="mt-1 text-sm text-espresso font-medium">{currentStep.tip}</p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {STEPS.map((s, idx) => (
                      <button
                        key={s.number}
                        type="button"
                        aria-label={`Pilih langkah ${s.number}`}
                        onClick={() => setActiveStep(idx)}
                        className={`h-2 rounded-full transition-all ${
                          idx === activeStep ? 'w-6 bg-clay' : 'w-2 bg-sand hover:bg-taupe'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* B. Testimonials & FAQ Accordion on Clean Canvas */}
      <div className="bg-canvas py-20 sm:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          {/* Testimoni */}
          <div className="pb-16 mb-16 border-b border-atelier">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-8 border-b border-atelier reveal-el from-bottom">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-clay mb-2.5">
                  TESTIMONI PEMBELI
                </p>
                <h2 className="font-serif text-[clamp(30px,3.8vw,44px)] font-normal leading-[1.12] tracking-[-0.02em] text-espresso">
                  Cerita mereka yang <em className="italic">sudah mencetak.</em>
                </h2>
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-taupe tabular-nums">
                Rating 4.9 / 5.0 · 2.400+ Pembeli
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((item, idx) => (
                <figure
                  key={item.author}
                  className="reveal-el from-bottom p-6 sm:p-7 rounded-xl bg-linen/70 border border-atelier flex flex-col justify-between space-y-6"
                  style={{ '--reveal-delay': `${40 + idx * 70}ms` } as React.CSSProperties}
                >
                  <blockquote className="text-sm text-espresso/90 leading-[1.8]">
                    {item.quote}
                  </blockquote>
                  <figcaption className="flex items-center justify-between pt-4 border-t border-atelier">
                    <div>
                      <p className="text-xs font-bold text-espresso">{item.author}</p>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-taupe mt-0.5">
                        {item.city}
                      </p>
                    </div>
                    <span className="text-xs text-clay tracking-widest">★★★★★</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-4 reveal-el from-bottom">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-clay">FAQ</p>
              <h2 className="font-serif text-[clamp(30px,3.5vw,42px)] font-normal leading-[1.12] tracking-[-0.02em] text-espresso">
                Pertanyaan yang <em className="italic">sering diajukan.</em>
              </h2>
              <p className="text-sm text-taupe leading-[1.8]">
                Informasi seputar tautan Canva Gratis, ukuran cetak 2×6 inch dan 4R, serta pemesanan template custom.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="border-t border-atelier" id="faq-accordion">
                {featuredFaqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      key={faq.question}
                      className="faq-item reveal-el from-bottom border-b border-atelier"
                      data-open={isOpen ? 'true' : 'false'}
                      style={{ '--reveal-delay': `${40 + idx * 45}ms` } as React.CSSProperties}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="faq-btn w-full py-5 px-2 -mx-2 rounded-lg flex items-center justify-between gap-4 text-left"
                        aria-expanded={isOpen}
                      >
                        <span className="font-serif text-xl text-espresso">{faq.question}</span>
                        <span className="faq-plus text-2xl font-light text-clay shrink-0 w-7 h-7 flex items-center justify-center">
                          +
                        </span>
                      </button>
                      <div className="faq-body">
                        <div className="faq-inner">
                          <p className="pb-5 pr-8 text-sm text-taupe leading-[1.8]">{faq.answer}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 reveal-el from-bottom">
                <button
                  type="button"
                  onClick={() => {
                    if (onOpenHelpPage) {
                      onOpenHelpPage();
                    } else {
                      scrollToSection('help');
                    }
                  }}
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-espresso hover:bg-clay active:bg-moss text-white text-xs font-semibold tracking-[0.04em] transition-all duration-150 active:scale-[0.97] cursor-pointer"
                >
                  <span>Lihat Semua Pertanyaan di Help</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
