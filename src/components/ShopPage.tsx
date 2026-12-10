import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CATEGORIES,
  LYNK_ID_URL,
  PRODUCTS,
  STUDIO_IMAGES,
  WHATSAPP_NUMBER,
  formatRupiah,
  type NavSectionId,
  type Product,
  type ProductCategory,
} from '../data/meowmoriesData';
import { prefersReducedMotion } from '../utils/interactions';
import { SiteFooter } from './ContactFooterSection';
import { ProductThumbnail } from './ShopSection';
import { ShopTutorialVideoSection } from './ShopTutorialVideoSection';

interface ShopPageProps {
  activeCategory: ProductCategory;
  onSelectCategory: (cat: ProductCategory) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onOpenQuickView: (product: Product) => void;
  onNavigateHome: (section?: NavSectionId) => void;
  onOpenBlogPage?: () => void;
  onOpenHelpPage?: () => void;
  onOpenContactPage?: () => void;
}

type SortOption = 'default' | 'price-asc' | 'price-desc' | 'name-asc';

const SHOP_BANNER_PHOTOS = [
  {
    src: '/src/assets/images/shop_banner_journal_1795529975190.jpg',
    alt: 'Koleksi photostrip MEOWMORIES tertata rapi di buku jurnal studio',
  },
  {
    src: '/src/assets/images/shop_banner_friends_1795529976525.jpg',
    alt: 'Sahabat tersenyum melihat hasil cetak photostrip di studio',
  },
  {
    src: '/src/assets/images/shop_banner_scrapbook_1795529977160.jpg',
    alt: 'Photostrip 2x6 inch terjepit klip kuningan bersama secangkir kopi',
  },
  {
    src: '/src/assets/images/shop_banner_display_1795529977921.jpg',
    alt: 'Tiga strip photobooth dipajang rapi di atas dudukan kayu walnut',
  },
];

export const ShopPage: React.FC<ShopPageProps> = ({
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onOpenQuickView,
  onNavigateHome,
  onOpenBlogPage,
  onOpenHelpPage,
  onOpenContactPage,
}) => {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const [bannerIndex, setBannerIndex] = useState(0);
  const [isBannerPaused, setIsBannerPaused] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [reducedMotion] = useState<boolean>(() => prefersReducedMotion());

  // Smooth crossfade banner background auto-rotation (2s interval)
  useEffect(() => {
    if (isBannerPaused || reducedMotion) return;
    const timer = window.setInterval(() => {
      setBannerIndex((prev) => (prev + 1) % SHOP_BANNER_PHOTOS.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [isBannerPaused, reducedMotion]);

  const categoryCounts = useMemo(() => {
    const counts: Record<ProductCategory, number> = {
      Semua: PRODUCTS.length,
      Birthday: 0,
      City: 0,
      Game: 0,
      Music: 0,
      University: 0,
    };
    PRODUCTS.forEach((p) => {
      counts[p.category] += 1;
    });
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      const matchCategory = activeCategory === 'Semua' || product.category === activeCategory;
      const matchQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'name-asc') return [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [activeCategory, searchQuery, sortBy]);

  // Bidirectional scroll-down & scroll-up reveal animations scoped to ShopPage
  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;
    const elements = Array.from(root.querySelectorAll('.reveal-el'));
    if (reducedMotion) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          if (entry.isIntersecting) {
            el.classList.add('is-visible');
          } else {
            el.classList.remove('is-visible');
            if (entry.boundingClientRect.top < 0) {
              el.classList.remove('from-bottom');
              el.classList.add('from-top');
            } else {
              el.classList.remove('from-top');
              el.classList.add('from-bottom');
            }
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -16px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [reducedMotion, filteredProducts]);

  const scrollToCatalog = () => {
    const el = document.getElementById('shop-catalog-grid');
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <div ref={pageRef} className="min-h-screen bg-canvas text-espresso">
      {/* 1. Full-Bleed Edge-to-Edge Editorial Hero Banner with Crossfading Background */}
      <section className="pb-0">
        <div
          onMouseEnter={() => setIsBannerPaused(true)}
          onMouseLeave={() => setIsBannerPaused(false)}
          onTouchStart={() => setIsBannerPaused(true)}
          onTouchEnd={() => setIsBannerPaused(false)}
          className="relative w-full border-b border-atelier bg-linen overflow-hidden min-h-[440px] sm:min-h-[500px] flex items-center"
        >
          {/* Full-Bleed Rotating Background Photos (2s Fade Transition) */}
          {SHOP_BANNER_PHOTOS.map((photo, idx) => {
            const isActive = idx === bannerIndex;
            return (
              <img
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                referrerPolicy="no-referrer"
                aria-hidden={!isActive}
                className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ease-in-out ${
                  isActive ? 'opacity-100 z-0' : 'opacity-0 z-0'
                }`}
              />
            );
          })}

          {/* Warm Editorial Readability Gradient Overlay */}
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

          {/* Single Fixed Copy Overlay aligned with page container */}
          <div className="relative z-20 w-full max-w-[1280px] mx-auto px-5 sm:px-14 lg:px-16 py-12 sm:py-16 pb-16 sm:pb-20 reveal-el from-bottom">
            <div className="max-w-2xl flex flex-col justify-between gap-7">
              <div className="space-y-5">
                <span className="inline-block px-3.5 py-1 rounded-full bg-white/90 border border-atelier text-[11px] font-semibold tracking-[0.06em] text-clay">
                  Koleksi Terbaru 2026
                </span>

                <h1 className="font-serif text-[clamp(42px,5.4vw,72px)] font-normal leading-[1.04] tracking-[-0.02em] text-espresso">
                  Bingkai estetik &amp; rapi{' '}
                  <em className="italic text-clay block sm:inline">di setiap momen.</em>
                </h1>

                <p className="text-base sm:text-[17px] text-espresso/80 leading-[1.7] max-w-xl">
                  Temukan template photostrip 2×6 inch dan 4R yang mudah diedit langsung di Canva Gratis tanpa watermark.
                </p>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={scrollToCatalog}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-espresso hover:bg-clay active:bg-moss text-white text-xs font-semibold tracking-[0.04em] transition-all duration-150 active:scale-[0.97] cursor-pointer"
                  >
                    <span>Jelajahi Koleksi</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>

              {/* 3 Compact Feature Badges */}
              <div className="pt-5 border-t border-espresso/15 grid grid-cols-3 gap-3 text-[11px] text-espresso/80 max-w-md">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-clay shrink-0" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="leading-tight font-medium">100% Canva Free</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-clay shrink-0" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h10" />
                  </svg>
                  <span className="leading-tight font-medium">Ukuran 2×6 &amp; 4R</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-clay shrink-0" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span className="leading-tight font-medium">Link Instan</span>
                </div>
              </div>
            </div>
          </div>

          {/* Left / Right Hero Arrows */}
          <button
            type="button"
            aria-label="Banner sebelumnya"
            onClick={() =>
              setBannerIndex(
                (prev) =>
                  (prev - 1 + SHOP_BANNER_PHOTOS.length) % SHOP_BANNER_PHOTOS.length
              )
            }
            className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-white/90 hover:bg-espresso text-espresso hover:text-white border border-atelier shadow-sm items-center justify-center transition-colors"
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Banner berikutnya"
            onClick={() =>
              setBannerIndex((prev) => (prev + 1) % SHOP_BANNER_PHOTOS.length)
            }
            className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-white/90 hover:bg-espresso text-espresso hover:text-white border border-atelier shadow-sm items-center justify-center transition-colors"
          >
            ›
          </button>

          {/* Bottom Center Fade Dots */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/85 backdrop-blur-sm border border-atelier">
            {SHOP_BANNER_PHOTOS.map((photo, idx) => {
              const isActive = idx === bannerIndex;
              return (
                <button
                  key={photo.src}
                  type="button"
                  aria-label={`Latar banner ${idx + 1}`}
                  onClick={() => setBannerIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isActive ? 'w-6 bg-clay' : 'w-2 bg-espresso/25 hover:bg-espresso/50'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Text-Only Category Strip ("Jelajahi Kategori") */}
      <section className="py-7 sm:py-8">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-4 reveal-el from-bottom">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-clay mb-1">
                PILIH KATEGORI
              </p>
              <h2 className="font-serif text-[clamp(28px,3.6vw,40px)] font-normal leading-[1.1] tracking-[-0.02em] text-espresso">
                Jelajahi sesuai <em className="italic">momen.</em>
              </h2>
            </div>

            <button
              type="button"
              onClick={() => {
                onSelectCategory('Semua');
                scrollToCatalog();
              }}
              className="text-xs font-semibold text-taupe hover:text-espresso transition-colors self-start sm:self-auto"
            >
              Lihat semua kategori →
            </button>
          </div>

          <div
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 reveal-el from-bottom"
            style={{ '--reveal-delay': '80ms' } as React.CSSProperties}
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    onSelectCategory(category);
                    scrollToCatalog();
                  }}
                  className={`px-4 py-3.5 rounded-xl border text-center transition-all duration-200 flex items-center justify-center gap-1.5 whitespace-nowrap ${
                    isSelected
                      ? 'bg-espresso text-white border-espresso shadow-sm'
                      : 'bg-linen text-espresso border-atelier hover:bg-white hover:border-espresso/30 hover:text-clay'
                  }`}
                >
                  <span className="text-xs sm:text-[13px] font-semibold tracking-[0.02em]">
                    {category}
                  </span>
                  <span
                    className={`text-[11px] tabular-nums ${
                      isSelected ? 'text-white/75' : 'text-taupe'
                    }`}
                  >
                    ({categoryCounts[category]})
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Main Product Grid ("3 ke samping x 4 ke bawah", Card layout identical to Home) */}
      <section id="shop-catalog-grid" className="pt-4 pb-10 sm:pt-5 sm:pb-14 scroll-mt-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 mb-8 border-b border-atelier reveal-el from-bottom">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-clay mb-1.5">
                KATALOG TEMPLATE
              </p>
              <h2 className="font-serif text-[clamp(30px,4vw,44px)] font-normal leading-[1.08] tracking-[-0.02em] text-espresso">
                Koleksi pilihan <em className="italic">untukmu.</em>
              </h2>
            </div>

            {/* Search & Sort Controls */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Cari nama template..."
                  aria-label="Cari nama template"
                  className="w-52 sm:w-60 pl-9 pr-8 py-2.5 rounded-full bg-linen border border-atelier text-xs text-espresso placeholder:text-taupe/70 focus:outline-none focus:border-clay"
                />
                <svg
                  className="w-3.5 h-3.5 text-taupe absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 105.25 5.25a7.5 7.5 0 0011.4 11.4z"
                  />
                </svg>
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Hapus pencarian"
                    onClick={() => onSearchChange('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-taupe hover:text-espresso text-xs"
                  >
                    ✕
                  </button>
                )}
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Urutkan template"
                className="px-4 py-2.5 rounded-full bg-linen border border-atelier text-xs font-medium text-espresso focus:outline-none focus:border-clay"
              >
                <option value="default">Urutan Kurasi</option>
                <option value="price-asc">Harga Terendah</option>
                <option value="price-desc">Harga Tertinggi</option>
                <option value="name-asc">Nama A–Z</option>
              </select>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="py-16 px-6 text-center rounded-2xl bg-linen border border-atelier space-y-4">
              <p className="font-serif text-2xl text-espresso">Template tidak ditemukan</p>
              <p className="text-sm text-taupe max-w-md mx-auto">
                Tidak ada template yang cocok dengan pencarianmu. Reset filter untuk melihat seluruh koleksi MEOWMORIES.
              </p>
              <button
                type="button"
                onClick={() => {
                  onSelectCategory('Semua');
                  onSearchChange('');
                }}
                className="px-6 py-3 rounded-full bg-espresso hover:bg-clay active:bg-moss text-white text-xs font-semibold transition-all duration-150 active:scale-[0.97] cursor-pointer"
              >
                Reset Filter &amp; Pencarian
              </button>
            </div>
          ) : (
            /* 3 Columns Across x 4 Rows Down (12 Products) matching Home Card Design */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product, idx) => {
                const targetUrl = product.lynkUrl || LYNK_ID_URL;
                return (
                  <div
                    key={product.id}
                    className="reveal-el from-bottom h-full"
                    style={{ '--reveal-delay': `${(idx % 3) * 80}ms` } as React.CSSProperties}
                  >
                    <article className="film-card group rounded-xl overflow-hidden flex flex-col h-full">
                      {/* 1. Gambar Produk (Ukuran Sedang) */}
                      <div
                        onClick={() => onOpenQuickView(product)}
                        className="relative aspect-[4/3] bg-white border-b border-atelier cursor-pointer overflow-hidden"
                      >
                        <ProductThumbnail product={product} />
                      </div>

                      {/* 2. Judul Produk, 3. Harga, 4. Button Detail & Beli */}
                      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                        <h3
                          onClick={() => onOpenQuickView(product)}
                          className="font-serif text-[21px] font-medium leading-snug text-espresso cursor-pointer group-hover:text-clay transition-colors truncate"
                        >
                          {product.name}
                        </h3>

                        <div className="flex items-center justify-between gap-2 pt-3 border-t border-atelier">
                          <strong className="font-serif text-xl font-semibold text-espresso tabular-nums shrink-0">
                            {formatRupiah(product.price)}
                          </strong>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => onOpenQuickView(product)}
                              className="inline-flex items-center justify-center px-3.5 py-2 rounded-full border border-atelier bg-white hover:bg-espresso hover:text-white hover:border-espresso active:bg-clay active:text-white active:border-clay text-espresso text-xs font-semibold tracking-[0.02em] transition-all duration-150 active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              Detail
                            </button>
                            <a
                              href={targetUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-espresso hover:bg-clay active:bg-moss text-white text-xs font-semibold tracking-[0.04em] transition-all duration-150 active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              Beli →
                            </a>
                          </div>
                        </div>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 3B. Video Tutorial Cara Mengedit Template Canva (Right Below Products) */}
      <ShopTutorialVideoSection />

      {/* 4. Secondary Rounded Custom Promo Banner matching reference screenshot */}
      <section className="py-8 sm:py-12">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="rounded-[24px] border border-atelier bg-gradient-to-r from-linen via-linen to-sand/70 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center reveal-el from-bottom">
            <div className="lg:col-span-7 p-8 sm:p-12 space-y-4">
              <span className="inline-block px-3.5 py-1 rounded-full bg-white border border-atelier text-[11px] font-semibold tracking-[0.06em] text-clay">
                Custom Acara Spesial
              </span>
              <h2 className="font-serif text-[clamp(30px,3.8vw,44px)] font-normal leading-[1.08] tracking-[-0.02em] text-espresso">
                Ingin desain khusus <em className="italic text-clay">untuk acaramu?</em>
              </h2>
              <p className="text-sm text-taupe leading-[1.75] max-w-lg">
                Kami siap merancang bingkai photostrip eksklusif dengan monogram pengantin, tema ulang tahun, maupun identitas acara kampusmu.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    'Halo Meowmories, saya ingin pesan template photostrip custom'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-clay hover:bg-espresso active:bg-moss text-white text-xs font-semibold tracking-[0.04em] transition-all duration-150 active:scale-[0.97] cursor-pointer"
                >
                  <span>Pesan Custom Sekarang</span>
                  <span aria-hidden="true">→</span>
                </a>
                <button
                  type="button"
                  onClick={() => onNavigateHome('home')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-atelier bg-white hover:bg-espresso hover:text-white hover:border-espresso active:bg-clay active:text-white active:border-clay text-espresso text-xs font-semibold tracking-[0.04em] transition-all duration-150 active:scale-[0.97] cursor-pointer"
                >
                  Kembali ke Home
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 h-60 sm:h-72 lg:h-full relative overflow-hidden">
              <img
                src={STUDIO_IMAGES.customEvents}
                alt="Template photostrip custom acara pernikahan dan ulang tahun"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-sand/70 to-transparent"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. 4-Column Trust Strip above Footer matching reference screenshot */}
      <section className="border-t border-atelier bg-white py-8 sm:py-10 mt-6">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6 text-xs reveal-el from-bottom">
          <div className="flex items-start gap-3">
            <svg className="w-5 h-5 text-clay shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <div>
              <p className="font-semibold text-espresso">100% Canva Gratis</p>
              <p className="text-taupe mt-0.5">Tanpa watermark atau akun Pro</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <svg className="w-5 h-5 text-clay shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2m-2-4H8v8h8v-8z" />
            </svg>
            <div>
              <p className="font-semibold text-espresso">Ukuran 2×6 &amp; 4R</p>
              <p className="text-taupe mt-0.5">Presisi lengkap garis potong</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <svg className="w-5 h-5 text-clay shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <div>
              <p className="font-semibold text-espresso">Akses Link Instan</p>
              <p className="text-taupe mt-0.5">Langsung pakai berulang kali</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <svg className="w-5 h-5 text-clay shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <div>
              <p className="font-semibold text-espresso">Dukungan Admin</p>
              <p className="text-taupe mt-0.5">Panduan cepat via WhatsApp</p>
            </div>
          </div>
        </div>
      </section>

      {/* Shared Footer */}
      <div className="bg-espresso text-canvas">
        <SiteFooter
          onSelectCategoryAndScroll={(cat) => {
            onSelectCategory(cat);
            scrollToCatalog();
          }}
          onNavigateSection={(sec) => {
            if (sec === 'shop') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            } else if (sec === 'blog' && onOpenBlogPage) {
              onOpenBlogPage();
            } else if (sec === 'help' && onOpenHelpPage) {
              onOpenHelpPage();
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
