import React, { useState } from 'react';
import {
  CATEGORIES,
  INSTAGRAM_URL,
  NAV_SECTIONS,
  STUDIO_IMAGES,
  TIKTOK_URL,
  WHATSAPP_NUMBER,
  type NavSectionId,
  type ProductCategory,
} from '../data/meowmoriesData';
import { scrollToSection } from '../utils/interactions';

interface ContactFooterSectionProps {
  onSelectCategoryAndScroll: (category: ProductCategory) => void;
  onShowToast: (message: string) => void;
  onOpenShopPage?: () => void;
  onOpenBlogPage?: () => void;
}

const MENU_LABELS: Record<NavSectionId, string> = {
  home: 'Home',
  shop: 'Shop',
  blog: 'Blog',
  help: 'Help',
  contact: 'Contact',
};

export const ContactFooterSection: React.FC<ContactFooterSectionProps> = ({
  onSelectCategoryAndScroll,
  onShowToast,
  onOpenShopPage,
  onOpenBlogPage,
}) => {
  const [name, setName] = useState('');
  const [channel, setChannel] = useState('');
  const [message, setMessage] = useState('');
  const [feedback, setFeedback] = useState<{ text: string; isError: boolean } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedChannel = channel.trim();
    const trimmedMsg = message.trim();

    if (!trimmedName || !trimmedChannel || !trimmedMsg) {
      setFeedback({
        text: 'Mohon lengkapi nama, kontak (Email/WA), dan pesan terlebih dahulu.',
        isError: true,
      });
      return;
    }

    setFeedback({
      text: `Terima kasih, ${trimmedName}! Pesanmu sudah kami catat. Tim MEOWMORIES akan segera menghubungimu via ${trimmedChannel}.`,
      isError: false,
    });
    setName('');
    setChannel('');
    setMessage('');
    onShowToast('Pesan cepat berhasil dikirim!');
  };

  const buildWhatsAppHref = () => {
    const cleanName = name.trim() || 'Calon Pelanggan';
    const cleanChannel = channel.trim();
    const cleanMsg =
      message.trim() || 'Halo MEOWMORIES, saya ingin bertanya tentang template photostrip.';
    const fullText = [
      `Halo MEOWMORIES, saya ${cleanName}.`,
      cleanChannel ? `Kontak: ${cleanChannel}` : '',
      `Pesan: ${cleanMsg}`,
    ]
      .filter(Boolean)
      .join('\n');
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(fullText)}`;
  };

  return (
    <section id="contact" className="bg-espresso text-canvas scroll-mt-20">
      {/* Custom Event & Quick Inquiry Atelier */}
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-20 sm:py-24 border-b border-white/15">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Event Photo + Custom Service Copy */}
          <div className="lg:col-span-7 space-y-6 reveal-el from-bottom">
            <div className="rounded-2xl overflow-hidden border border-white/15 aspect-[16/9] max-h-[300px]">
              <img
                src={STUDIO_IMAGES.customEvents}
                alt="Custom photostrip untuk acara pernikahan dan ulang tahun"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-clay">
                CUSTOM PHOTOSTRIP ACARA
              </p>
              <h2 className="font-serif text-[clamp(32px,4.2vw,48px)] font-normal leading-[1.08] tracking-[-0.02em] text-white">
                Bingkai eksklusif untuk{' '}
                <em className="italic text-sand">Wedding, Birthday &amp; Brand.</em>
              </h2>
              <p className="text-sm sm:text-[15px] text-white/75 leading-[1.85] max-w-xl">
                Ingin photostrip dengan monogram inisial pengantin, tema ulang tahun khusus, atau logo aktivasi brand? Kami merancang template Canva siap cetak yang selaras dengan dekorasi acaramu.
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-sand/85 pt-1">
                <span>Wedding</span>
                <span aria-hidden="true">·</span>
                <span>Birthday</span>
                <span aria-hidden="true">·</span>
                <span>Wisuda</span>
                <span aria-hidden="true">·</span>
                <span>Brand Activation</span>
              </div>
            </div>
          </div>

          {/* Right: Quick Inquiry Form */}
          <div className="lg:col-span-5 reveal-el from-bottom" style={{ '--reveal-delay': '100ms' } as React.CSSProperties}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl bg-white/[0.05] border border-white/15 p-6 sm:p-8 space-y-4"
            >
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-clay">
                  QUICK INQUIRY
                </p>
                <h3 className="font-serif text-2xl text-white mt-1">Kirim Pesan Cepat</h3>
              </div>

              <div className="space-y-3.5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-white/60 mb-1.5"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Nadia Putri"
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.06] border border-white/15 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-clay"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-channel"
                    className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-white/60 mb-1.5"
                  >
                    Email / Nomor WhatsApp
                  </label>
                  <input
                    id="contact-channel"
                    type="text"
                    required
                    value={channel}
                    onChange={(e) => setChannel(e.target.value)}
                    placeholder="Contoh: 0812-xxxx-xxxx"
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.06] border border-white/15 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-clay"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-white/60 mb-1.5"
                  >
                    Jenis Acara / Pesan
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ceritakan tema warna, tanggal acara, atau pertanyaanmu..."
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.06] border border-white/15 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-clay resize-none"
                  />
                </div>
              </div>

              {feedback && (
                <div
                  className={`rounded-xl px-4 py-3 text-xs leading-relaxed border ${
                    feedback.isError
                      ? 'bg-clay/20 border-clay/50 text-white'
                      : 'bg-white/10 border-white/25 text-white'
                  }`}
                >
                  {feedback.text}
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  type="submit"
                  className="flex-1 py-3.5 px-5 rounded-full bg-clay hover:bg-white hover:text-espresso active:bg-moss active:text-white text-white text-xs font-semibold uppercase tracking-[0.06em] transition-all duration-150 active:scale-[0.97] cursor-pointer"
                >
                  Kirim Pesan →
                </button>
                <a
                  href={buildWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onShowToast('Membuka WhatsApp...')}
                  className="text-center py-3.5 px-5 rounded-full border border-white/25 hover:bg-white hover:text-espresso hover:border-white active:bg-clay active:text-white active:border-clay text-white text-xs font-semibold uppercase tracking-[0.06em] transition-all duration-150 active:scale-[0.97] cursor-pointer"
                >
                  Chat WA
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Structured 4-Column Editorial Footer */}
      <SiteFooter
        onSelectCategoryAndScroll={onSelectCategoryAndScroll}
        onNavigateSection={(sec) => {
          if (sec === 'shop' && onOpenShopPage) {
            onOpenShopPage();
          } else if (sec === 'blog' && onOpenBlogPage) {
            onOpenBlogPage();
          } else {
            scrollToSection(sec);
          }
        }}
      />
    </section>
  );
};

export const SiteFooter: React.FC<{
  onSelectCategoryAndScroll: (category: ProductCategory) => void;
  onNavigateSection: (sec: NavSectionId) => void;
}> = ({ onSelectCategoryAndScroll, onNavigateSection }) => (
  <footer className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-14 pb-9">
    <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15 text-xs">
      <div className="md:col-span-5 space-y-3">
        <span className="font-serif text-3xl text-white tracking-[0.04em] block">
          MEOWMORIES
        </span>
        <p className="text-sm text-white/65 max-w-sm leading-relaxed">
          Abadikan momen favoritmu dan ubah setiap foto menjadi kenangan indah yang bisa dikenang selamanya.
        </p>
      </div>

      <div className="md:col-span-2">
        <h3 className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/50 mb-4">
          Menu
        </h3>
        <ul className="space-y-2.5 text-white/80">
          {NAV_SECTIONS.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection(id);
                }}
                className="hover:text-clay transition-colors"
              >
                {MENU_LABELS[id]}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="md:col-span-2">
        <h3 className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/50 mb-4">
          Kategori
        </h3>
        <ul className="space-y-2.5 text-white/80">
          {CATEGORIES.map((cat) => (
            <li key={cat}>
              <button
                type="button"
                onClick={() => onSelectCategoryAndScroll(cat)}
                className="hover:text-clay transition-colors"
              >
                {cat}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="md:col-span-3">
        <h3 className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/50 mb-4">
          Kontak Studio
        </h3>
        <ul className="space-y-2.5 text-white/80">
          <li>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-clay transition-colors"
            >
              WhatsApp: +628817609021
            </a>
          </li>
          <li>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-clay transition-colors"
            >
              Instagram: @meow_moriesss
            </a>
          </li>
          <li>
            <a
              href={TIKTOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-clay transition-colors"
            >
              TikTok: @meowmorissss
            </a>
          </li>
          <li>
            <a href="mailto:imay12790@gmail.com" className="hover:text-clay transition-colors">
              Email: imay12790@gmail.com
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div className="pt-6 flex flex-col sm:flex-row justify-between gap-2 text-[11px] text-white/50">
      <span>© 2026 MEOWMORIES</span>
      <span>100% Canva Free · Siap Cetak 2×6 &amp; 4R</span>
    </div>
  </footer>
);
