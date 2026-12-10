import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import {
  FAQS,
  STUDIO_IMAGES,
  WHATSAPP_NUMBER,
  type NavSectionId,
  type ProductCategory,
} from '../data/meowmoriesData';
import { SiteFooter } from './ContactFooterSection';

interface HelpPageProps {
  onNavigateHome: (section?: NavSectionId) => void;
  onOpenShopPage: () => void;
  onOpenBlogPage: () => void;
  onOpenContactPage?: () => void;
  onSelectCategoryShop: (category: ProductCategory) => void;
  onShowToast?: (message: string) => void;
}

export const HelpPage: React.FC<HelpPageProps> = ({
  onNavigateHome,
  onOpenShopPage,
  onOpenBlogPage,
  onOpenContactPage,
  onSelectCategoryShop,
  onShowToast,
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterFeedback, setNewsletterFeedback] = useState<{
    text: string;
    isError: boolean;
  } | null>(null);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newsletterEmail.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setNewsletterFeedback({
        text: 'Mohon masukkan alamat email yang valid terlebih dahulu.',
        isError: true,
      });
      return;
    }

    setNewsletterFeedback({
      text: `Terima kasih! Email ${cleaned} telah terdaftar untuk info rilis template terbaru MEOWMORIES.`,
      isError: false,
    });
    setNewsletterEmail('');
    if (onShowToast) {
      onShowToast('Berhasil berlangganan info MEOWMORIES!');
    }
  };

  return (
    <div className="min-h-screen bg-canvas text-espresso">
      {/* 1. Full-Bleed Editorial Help Header Banner */}
      <section className="relative w-full overflow-hidden bg-linen border-b border-atelier min-h-[340px] sm:min-h-[400px] flex items-center justify-center">
        <img
          src={STUDIO_IMAGES.helpHeader}
          alt="Meja linen studio MEOWMORIES dengan cetakan photostrip dan teh hangat"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-bottom"
        />

        {/* Warm Atelier Readability Gradient Scrim (higher opacity on top text zone, gentle on bottom details) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(244, 239, 232, 0.94) 0%, rgba(244, 239, 232, 0.84) 56%, rgba(244, 239, 232, 0.35) 100%)',
          }}
        />

        <div className="relative z-10 max-w-[920px] mx-auto px-5 sm:px-8 py-14 sm:py-20 text-center space-y-4 reveal-el from-bottom">
          <h1 className="font-serif text-[clamp(42px,5.4vw,72px)] font-normal leading-[1.04] tracking-[-0.02em] text-espresso text-balance">
            Frequently asked <em className="italic text-clay">questions.</em>
          </h1>

          <p className="text-base sm:text-[17px] text-espresso/80 max-w-xl mx-auto leading-[1.7]">
            Butuh bantuan atau punya pertanyaan seputar cara order dan penggunaan template Meowmories? Temukan jawabannya di sini.
          </p>

          <div className="pt-2 flex justify-center">
            {onOpenContactPage ? (
              <button
                type="button"
                onClick={onOpenContactPage}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-espresso hover:bg-clay active:bg-moss text-white text-xs font-semibold tracking-[0.04em] transition-all duration-150 active:scale-[0.97] whitespace-nowrap cursor-pointer"
              >
                <span>Hubungi Kami</span>
                <span aria-hidden="true">→</span>
              </button>
            ) : (
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  'Halo Meowmories, saya butuh bantuan seputar template photostrip.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-espresso hover:bg-clay active:bg-moss text-white text-xs font-semibold tracking-[0.04em] transition-all duration-150 active:scale-[0.97] whitespace-nowrap cursor-pointer"
              >
                <span>Hubungi Kami</span>
                <span aria-hidden="true">→</span>
              </a>
            )}
          </div>
        </div>
      </section>

      {/* 2. All 9 FAQ Accordion Items */}
      <section className="pt-12 pb-6 sm:pt-16 sm:pb-10 bg-canvas">
        <div className="max-w-[920px] mx-auto px-5 sm:px-8">
          <div className="space-y-3" id="help-faq-list">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="reveal-el from-bottom"
                  style={{ '--reveal-delay': `${Math.min(idx * 45, 220)}ms` } as React.CSSProperties}
                >
                  <div
                    className={`faq-item rounded-xl border transition-colors ${
                      isOpen
                        ? 'bg-linen border-clay/35'
                        : 'bg-white border-atelier hover:bg-linen/50'
                    }`}
                    data-open={isOpen ? 'true' : 'false'}
                  >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-5 sm:px-7 py-5 flex items-center justify-between gap-4 text-left"
                  >
                    <div className="flex items-baseline gap-3.5 min-w-0">
                      <span className="font-serif text-sm text-clay tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-serif text-lg sm:text-[21px] font-medium leading-snug text-espresso">
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-clay shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      strokeWidth={1.8}
                    />
                  </button>

                    <div className="faq-body">
                      <div className="faq-inner">
                        <p className="px-5 sm:px-7 pb-5 pl-12 sm:pl-14 text-sm text-taupe leading-[1.8]">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Rounded Newsletter / Update Card Banner above Footer (matching reference bottom CTA block) */}
      <section className="py-12 sm:py-16 bg-canvas">
        <div className="max-w-[920px] mx-auto px-5 sm:px-8">
          <div className="rounded-[24px] border border-atelier bg-linen px-6 py-10 sm:px-12 sm:py-12 text-center space-y-5 reveal-el from-bottom">
            <div className="space-y-2.5 max-w-lg mx-auto">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-clay">
                INFO RILIS TEMPLATE
              </p>
              <h2 className="font-serif text-[clamp(28px,3.6vw,38px)] font-normal leading-[1.12] tracking-[-0.02em] text-espresso">
                Dapatkan Kabar <em className="italic text-clay">Koleksi Terbaru.</em>
              </h2>
              <p className="text-xs sm:text-sm text-taupe leading-relaxed">
                Jadilah yang pertama tahu saat seri template photostrip baru dan penawaran custom acara MEOWMORIES dirilis.
              </p>
            </div>

            <form
              onSubmit={handleNewsletterSubmit}
              noValidate
              className="max-w-lg mx-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1"
            >
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Masukkan email kamu..."
                aria-label="Alamat email untuk info koleksi terbaru"
                className="flex-1 px-5 py-3.5 rounded-full bg-white border border-atelier text-sm text-espresso placeholder:text-taupe/70 focus:outline-none focus:border-clay"
              />
              <button
                type="submit"
                className="px-7 py-3.5 rounded-full bg-espresso hover:bg-clay active:bg-moss text-white text-xs font-semibold tracking-[0.04em] transition-all duration-150 active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Berlangganan →
              </button>
            </form>

            {newsletterFeedback && (
              <p
                className={`text-xs font-medium ${
                  newsletterFeedback.isError ? 'text-clay' : 'text-espresso'
                }`}
              >
                {newsletterFeedback.text}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 5. Shared Editorial Footer */}
      <div className="bg-espresso text-canvas">
        <SiteFooter
          onSelectCategoryAndScroll={onSelectCategoryShop}
          onNavigateSection={(sec) => {
            if (sec === 'shop') {
              onOpenShopPage();
            } else if (sec === 'blog') {
              onOpenBlogPage();
            } else if (sec === 'help') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            } else if (sec === 'contact' && onOpenContactPage) {
              onOpenContactPage();
            } else {
              onNavigateHome(sec);
            }
          }}
        />
      </div>
    </div>
  );
};
