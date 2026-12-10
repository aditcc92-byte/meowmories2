import React, { useState } from 'react';
import { Globe, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  INSTAGRAM_URL,
  LYNK_ID_URL,
  STUDIO_IMAGES,
  TIKTOK_URL,
  WHATSAPP_NUMBER,
  type NavSectionId,
  type ProductCategory,
} from '../data/meowmoriesData';
import { SiteFooter } from './ContactFooterSection';
import { ComplaintSection } from './ComplaintSection';

interface ContactPageProps {
  onNavigateHome: (section?: NavSectionId) => void;
  onOpenShopPage: () => void;
  onOpenBlogPage: () => void;
  onOpenHelpPage: () => void;
  onSelectCategoryShop: (category: ProductCategory) => void;
  onShowToast?: (message: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  onNavigateHome,
  onOpenShopPage,
  onOpenBlogPage,
  onOpenHelpPage,
  onSelectCategoryShop,
  onShowToast,
}) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [feedback, setFeedback] = useState<{ text: string; isError: boolean } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fName = firstName.trim();
    const lName = lastName.trim();
    const mail = email.trim();
    const wa = phone.trim();
    const msg = message.trim();

    if (!fName || (!mail && !wa) || !msg) {
      setFeedback({
        text: 'Mohon lengkapi nama depan, kontak (email atau nomor WhatsApp), dan pesan terlebih dahulu.',
        isError: true,
      });
      return;
    }

    if (mail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) {
      setFeedback({
        text: 'Format email kurang tepat. Periksa kembali alamat email kamu.',
        isError: true,
      });
      return;
    }

    const fullName = [fName, lName].filter(Boolean).join(' ');
    const contactChannel = wa || mail;

    setFeedback({
      text: `Terima kasih, ${fullName}! Pesan kamu sudah kami terima dan tim MEOWMORIES akan segera menghubungimu via ${contactChannel}.`,
      isError: false,
    });
    setFirstName('');
    setLastName('');
    setEmail('');
    setPhone('');
    setMessage('');

    if (onShowToast) {
      onShowToast('Pesan berhasil dikirim ke MEOWMORIES!');
    }
  };

  const buildWhatsAppHref = () => {
    const fullName = [firstName.trim(), lastName.trim()].filter(Boolean).join(' ') || 'Calon Pelanggan';
    const mail = email.trim();
    const wa = phone.trim();
    const body =
      message.trim() || 'Halo Meowmories, saya ingin konsultasi seputar template atau custom photostrip.';

    const lines = [
      `Halo MEOWMORIES, saya ${fullName}.`,
      mail ? `Email: ${mail}` : '',
      wa ? `WhatsApp: ${wa}` : '',
      `Pesan: ${body}`,
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines)}`;
  };

  return (
    <div className="min-h-screen bg-canvas text-espresso">
      {/* 1. Full-Bleed Contact Us Editorial Header Banner */}
      <section className="relative w-full overflow-hidden bg-espresso border-b border-atelier min-h-[440px] sm:min-h-[500px] flex items-center">
        <img
          src={STUDIO_IMAGES.contactHeader}
          alt="Meja studio stationery MEOWMORIES dengan pena kuningan, amplop linen, dan photostrip"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Editorial Left-Weighted Scrim for Crisp Typography */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(22, 19, 17, 0.84) 0%, rgba(22, 19, 17, 0.62) 52%, rgba(22, 19, 17, 0.36) 100%)',
          }}
        />

        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 sm:px-14 lg:px-16 py-12 sm:py-16 pb-16 sm:pb-20 reveal-el from-bottom">
          <div className="max-w-2xl space-y-5">
            <h1 className="font-serif text-[clamp(42px,5.4vw,72px)] font-normal leading-[1.04] tracking-[-0.02em] text-white">
              Ceritakan momenmu{' '}
              <em className="italic block text-sand">kepada kami.</em>
            </h1>

            <p className="text-base sm:text-[17px] text-white/85 leading-[1.7] max-w-xl">
              Punya ide desain photostrip custom, butuh bantuan edit template Canva Gratis, atau ingin kolaborasi untuk acaramu? Tim MEOWMORIES siap membantu mewujudkannya.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Two-Column Contact Info & Support Inquiry Form (matching Screenshot 1 layout) */}
      <section className="py-16 sm:py-24 bg-canvas">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Speak With Us + 2x2 Contact Details */}
            <div className="lg:col-span-6 space-y-8 reveal-el from-bottom">
              <div className="space-y-4">
                <span className="inline-flex w-10 h-10 rounded-full bg-linen border border-atelier items-center justify-center text-clay">
                  <MessageCircle className="w-5 h-5" strokeWidth={1.6} />
                </span>
                <h2 className="font-serif text-[clamp(32px,3.8vw,44px)] font-normal leading-[1.1] tracking-[-0.02em] text-espresso">
                  Bicara Dengan <em className="italic text-clay">Kami.</em>
                </h2>
                <p className="text-sm sm:text-[15px] text-taupe leading-[1.8] max-w-md">
                  Ada pertanyaan mengenai link template Canva, format cetak 2×6 &amp; 4R, atau ingin memesan bingkai custom untuk acara spesialmu? Hubungi tim studio kami langsung.
                </p>
              </div>

              {/* 2x2 Structured Contact Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-full bg-linen border border-atelier text-espresso flex items-center justify-center shrink-0">
                    <MapPin className="w-[18px] h-[18px] text-clay" strokeWidth={1.7} />
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-medium text-espresso">Alamat Studio</h3>
                    <p className="mt-1 text-xs sm:text-sm text-taupe leading-relaxed">
                      Solo Baru, Sukoharjo,
                      <br />
                      Jawa Tengah, Indonesia
                    </p>
                  </div>
                </div>

                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3.5"
                >
                  <span className="w-10 h-10 rounded-full bg-linen border border-atelier text-espresso group-hover:bg-clay group-hover:text-white group-hover:border-clay flex items-center justify-center shrink-0 transition-colors">
                    <Phone className="w-[18px] h-[18px] text-clay group-hover:text-white transition-colors" strokeWidth={1.7} />
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-medium text-espresso group-hover:text-clay transition-colors">
                      WhatsApp Studio
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-taupe tabular-nums">
                      +628817609021
                    </p>
                  </div>
                </a>

                <a
                  href="mailto:imay12790@gmail.com"
                  className="group flex items-start gap-3.5"
                >
                  <span className="w-10 h-10 rounded-full bg-linen border border-atelier text-espresso group-hover:bg-clay group-hover:text-white group-hover:border-clay flex items-center justify-center shrink-0 transition-colors">
                    <Mail className="w-[18px] h-[18px] text-clay group-hover:text-white transition-colors" strokeWidth={1.7} />
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-medium text-espresso group-hover:text-clay transition-colors">
                      Email Kami
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-taupe">
                      imay12790@gmail.com
                    </p>
                  </div>
                </a>

                <a
                  href={LYNK_ID_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3.5"
                >
                  <span className="w-10 h-10 rounded-full bg-linen border border-atelier text-espresso group-hover:bg-clay group-hover:text-white group-hover:border-clay flex items-center justify-center shrink-0 transition-colors">
                    <Globe className="w-[18px] h-[18px] text-clay group-hover:text-white transition-colors" strokeWidth={1.7} />
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-medium text-espresso group-hover:text-clay transition-colors">
                      Lynk.id
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-taupe group-hover:text-clay transition-colors">
                      @meowmories
                    </p>
                  </div>
                </a>
              </div>

              {/* Subtle Studio Markers Strip */}
              <div className="pt-6 border-t border-atelier flex flex-wrap items-center gap-x-8 gap-y-3 text-xs tracking-[0.14em] uppercase text-taupe/85 font-semibold">
                <span>Canva Free Ready</span>
                <span aria-hidden="true" className="text-atelier">·</span>
                <span>2×6 Inch</span>
                <span aria-hidden="true" className="text-atelier">·</span>
                <span>4R Printable</span>
              </div>
            </div>

            {/* Right: Tinted Support Inquiry Panel */}
            <div
              className="lg:col-span-6 reveal-el from-bottom"
              style={{ '--reveal-delay': '100ms' } as React.CSSProperties}
            >
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl bg-linen border border-atelier p-7 sm:p-10 space-y-6"
              >
                <div className="space-y-2">
                  <span className="inline-flex w-10 h-10 rounded-full bg-white border border-atelier items-center justify-center text-clay">
                    <Mail className="w-5 h-5" strokeWidth={1.6} />
                  </span>
                  <h2 className="font-serif text-[clamp(28px,3.2vw,38px)] font-normal leading-[1.12] tracking-[-0.02em] text-espresso">
                    Layanan <em className="italic text-clay">Pesan Cepat.</em>
                  </h2>
                  <p className="text-xs sm:text-sm text-taupe leading-relaxed">
                    Isi formulir di bawah ini untuk bantuan akses template, konsultasi desain khusus acara, maupun kerja sama.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-page-firstname"
                      className="sr-only"
                    >
                      Nama Depan
                    </label>
                    <input
                      id="contact-page-firstname"
                      type="text"
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="Nama Depan"
                      className="w-full px-4 py-3 rounded-xl bg-white/85 border border-atelier text-sm text-espresso placeholder:text-taupe/65 focus:outline-none focus:border-clay"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-page-lastname"
                      className="sr-only"
                    >
                      Nama Belakang
                    </label>
                    <input
                      id="contact-page-lastname"
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Nama Belakang"
                      className="w-full px-4 py-3 rounded-xl bg-white/85 border border-atelier text-sm text-espresso placeholder:text-taupe/65 focus:outline-none focus:border-clay"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-page-email"
                      className="sr-only"
                    >
                      Alamat Email
                    </label>
                    <input
                      id="contact-page-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Alamat Email"
                      className="w-full px-4 py-3 rounded-xl bg-white/85 border border-atelier text-sm text-espresso placeholder:text-taupe/65 focus:outline-none focus:border-clay"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-page-phone"
                      className="sr-only"
                    >
                      Nomor WhatsApp
                    </label>
                    <input
                      id="contact-page-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Nomor WhatsApp"
                      className="w-full px-4 py-3 rounded-xl bg-white/85 border border-atelier text-sm text-espresso placeholder:text-taupe/65 focus:outline-none focus:border-clay"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-page-message" className="sr-only">
                    Pesan Tambahan
                  </label>
                  <textarea
                    id="contact-page-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tulis pesan, pertanyaan, atau detail konsep custom acara kamu di sini..."
                    className="w-full px-4 py-3 rounded-xl bg-white/85 border border-atelier text-sm text-espresso placeholder:text-taupe/65 focus:outline-none focus:border-clay resize-none"
                  />
                </div>

                {feedback && (
                  <div
                    className={`rounded-xl px-4 py-3 text-xs leading-relaxed border ${
                      feedback.isError
                        ? 'bg-clay/10 border-clay/35 text-clay font-medium'
                        : 'bg-white border-atelier text-espresso'
                    }`}
                  >
                    {feedback.text}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="px-7 py-3.5 rounded-full bg-espresso hover:bg-clay active:bg-moss text-white text-xs font-semibold tracking-[0.04em] transition-all duration-150 active:scale-[0.97] whitespace-nowrap cursor-pointer"
                  >
                    Kirim Pesan →
                  </button>
                  <a
                    href={buildWhatsAppHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3.5 rounded-full border border-atelier bg-white hover:bg-espresso hover:text-white hover:border-espresso active:bg-clay active:text-white active:border-clay text-espresso text-xs font-semibold tracking-[0.04em] transition-all duration-150 active:scale-[0.97] whitespace-nowrap cursor-pointer"
                  >
                    Chat via WhatsApp
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 2B. Shopee-Inspired Customer Complaint & Photo Evidence Center */}
      <ComplaintSection onShowToast={onShowToast} />

      {/* 3. Social Media Showcase: TikTok & Instagram with Provided Screenshots + Kunjungi Buttons */}
      <section className="py-14 sm:py-20 bg-linen/70 border-y border-atelier">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-10">
          {/* Intro Heading */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 reveal-el from-bottom">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-clay mb-2">
                MEDIA SOSIAL RESMI
              </p>
              <h2 className="font-serif text-[clamp(30px,3.8vw,44px)] font-normal leading-[1.1] tracking-[-0.02em] text-espresso">
                Ikuti keseruan kami di{' '}
                <em className="italic text-clay">Instagram &amp; TikTok.</em>
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-taupe max-w-md leading-relaxed">
              Lihat tutorial edit Canva 5 menit, inspirasi pose photobooth, dan rilisan template terbaru MEOWMORIES.
            </p>
          </div>

          {/* 2-Column Side-by-Side Showcase Cards adapted for vertical mobile screenshots */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Card 1: Instagram Showcase */}
            <div
              className="reveal-el from-bottom rounded-2xl bg-white border border-atelier p-6 sm:p-8 shadow-sm flex flex-col gap-6"
              style={{ '--reveal-delay': '60ms' } as React.CSSProperties}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <span className="w-10 h-10 rounded-full bg-espresso text-white flex items-center justify-center shrink-0">
                    <Instagram className="w-4 h-4" strokeWidth={1.8} />
                  </span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-clay">
                      INSTAGRAM
                    </p>
                    <h3 className="font-serif text-2xl sm:text-3xl text-espresso leading-tight">
                      @meow_moriesss
                    </h3>
                  </div>
                </div>

                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-espresso hover:bg-clay active:bg-moss text-white text-xs font-semibold tracking-[0.04em] transition-all duration-150 active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Kunjungi</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>

              <p className="text-xs sm:text-sm text-taupe leading-relaxed">
                Katalog visual koleksi bingkai terbaru, inspirasi kado photostrip, serta hasil cetak pelanggan MEOWMORIES.
              </p>

              {/* Framed Portrait Screenshot Container */}
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group block w-full max-w-[290px] mx-auto rounded-[22px] border border-atelier bg-espresso overflow-hidden shadow-[0_18px_38px_rgba(30,27,24,0.12)]"
              >
                <div className="aspect-[9/16] w-full overflow-hidden">
                  <img
                    src="https://i.ibb.co.com/PZJ8rtgj/Whats-App-Image-2026-11-26-at-09-59-17.jpg"
                    alt="Tangkapan layar profil Instagram @meow_moriesss"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
              </a>
            </div>

            {/* Card 2: TikTok Showcase */}
            <div
              className="reveal-el from-bottom rounded-2xl bg-white border border-atelier p-6 sm:p-8 shadow-sm flex flex-col gap-6"
              style={{ '--reveal-delay': '120ms' } as React.CSSProperties}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <span className="w-10 h-10 rounded-full bg-espresso text-white flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64c.298 0 .593.046.875.137V9.4a6.33 6.33 0 00-.875-.06A6.34 6.34 0 003.1 15.68 6.34 6.34 0 009.44 22a6.34 6.34 0 006.34-6.34V8.81a8.26 8.26 0 004.81 1.54V6.9a4.85 4.85 0 01-1-.21z" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-clay">
                      TIKTOK
                    </p>
                    <h3 className="font-serif text-2xl sm:text-3xl text-espresso leading-tight">
                      @meowmorissss
                    </h3>
                  </div>
                </div>

                <a
                  href={TIKTOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-espresso hover:bg-clay active:bg-moss text-white text-xs font-semibold tracking-[0.04em] transition-all duration-150 active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Kunjungi</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>

              <p className="text-xs sm:text-sm text-taupe leading-relaxed">
                Video tutorial cara edit template Canva, panduan order, dan cuplikan desain custom frame photostrip.
              </p>

              {/* Framed Portrait Screenshot Container */}
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group block w-full max-w-[290px] mx-auto rounded-[22px] border border-atelier bg-espresso overflow-hidden shadow-[0_18px_38px_rgba(30,27,24,0.12)]"
              >
                <div className="aspect-[9/16] w-full overflow-hidden">
                  <img
                    src="https://i.ibb.co.com/d4BZgFxY/Gambar-Akun-media-social-Tiktok.jpg"
                    alt="Tangkapan layar profil TikTok @meowmorissss"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Full-Width Editorial Bottom Banner (matching Screenshot 1 bottom visual banner) */}
      <section className="relative w-full overflow-hidden bg-espresso border-t border-white/10 py-20 sm:py-24">
        <img
          src={STUDIO_IMAGES.contactBanner}
          alt="Menyusun cetakan photostrip MEOWMORIES ke dalam album kenangan"
          loading="lazy"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(30, 27, 24, 0.72) 0%, rgba(30, 27, 24, 0.80) 100%)',
          }}
        />

        <div className="relative z-10 max-w-[780px] mx-auto px-5 sm:px-8 text-center space-y-5 reveal-el from-bottom">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sand">
            SIAP CETAK DALAM 5 MENIT
          </p>
          <h2 className="font-serif text-[clamp(30px,4.2vw,46px)] font-normal leading-[1.1] tracking-[-0.02em] text-white">
            Mulai Abadikan Momen <em className="italic text-sand">Berhargamu Sekarang.</em>
          </h2>
          <p className="text-sm sm:text-[15px] text-white/80 max-w-lg mx-auto leading-[1.8]">
            Jelajahi seluruh katalog template 2×6 inch dan 4R kami atau baca panduan lengkap sebelum memesan.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onOpenShopPage}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-clay hover:bg-white hover:text-espresso active:bg-moss active:text-white text-white text-xs font-semibold tracking-[0.04em] transition-all duration-150 active:scale-[0.97] cursor-pointer"
            >
              <span>Jelajahi Katalog Shop</span>
              <span aria-hidden="true">→</span>
            </button>
            <button
              type="button"
              onClick={onOpenHelpPage}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/30 hover:bg-white hover:text-espresso hover:border-white active:bg-clay active:text-white active:border-clay text-white text-xs font-semibold tracking-[0.04em] transition-all duration-150 active:scale-[0.97] cursor-pointer"
            >
              Lihat Pertanyaan Help
            </button>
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
              onOpenHelpPage();
            } else if (sec === 'contact') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
              onNavigateHome(sec);
            }
          }}
        />
      </div>
    </div>
  );
};
