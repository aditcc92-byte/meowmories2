import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  LYNK_ID_URL,
  PRODUCTS,
  formatRupiah,
  type Product,
} from '../data/meowmoriesData';
import { prefersReducedMotion } from '../utils/interactions';

interface ShopSectionProps {
  searchQuery: string;
  onResetSearch: () => void;
  onOpenQuickView: (product: Product) => void;
  onOpenShopPage: () => void;
}

const SLIDE_INTERVAL_MS = 2000;
const CARD_GAP_PX = 24;

export const ProductThumbnail: React.FC<{ product: Product }> = ({ product }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-linen">
        <div
          className="w-24 rounded-md p-2 shadow-md border border-atelier flex flex-col gap-1.5"
          style={{ backgroundColor: product.accentHex }}
        >
          <div className="flex justify-between items-center text-[6px] uppercase tracking-wider text-white/75">
            <span>{product.category}</span>
            <span>2×6</span>
          </div>
          {[1, 2, 3, 4].map((slot) => (
            <div
              key={slot}
              className="h-7 rounded-[2px] bg-white/90 flex items-center justify-center text-[7px] font-semibold text-espresso/60"
            >
              0{slot}
            </div>
          ))}
          <div className="pt-1 text-center text-[6.5px] font-bold text-white uppercase truncate">
            {product.name}
          </div>
        </div>
      </div>
    );
  }

  return (
    <img
      src={product.image}
      alt={product.name}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className="w-full h-full object-contain bg-white p-2.5 transition-transform duration-500 group-hover:scale-[1.04]"
    />
  );
};

export const ShopSection: React.FC<ShopSectionProps> = ({
  searchQuery,
  onResetSearch,
  onOpenQuickView,
  onOpenShopPage,
}) => {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const [isPaused, setIsPaused] = useState(false);
  const [pauseCycle, setPauseCycle] = useState(0);
  const [isTransitionEnabled, setIsTransitionEnabled] = useState(true);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => prefersReducedMotion());
  const [metrics, setMetrics] = useState<{
    viewportWidth: number;
    cardWidth: number;
    gap: number;
  }>({
    viewportWidth: 0,
    cardWidth: 0,
    gap: CARD_GAP_PX,
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter(
      (product) =>
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const total = filteredProducts.length;
  const hasMultiple = total > 1;
  const copies = !hasMultiple ? 1 : total < 4 ? 5 : 3;
  const middleOffset = hasMultiple ? Math.floor(copies / 2) * total : 0;

  const [trackIndex, setTrackIndex] = useState<number>(middleOffset);

  const carouselItems = useMemo(() => {
    if (!hasMultiple) return filteredProducts;
    const expanded: Product[] = [];
    for (let c = 0; c < copies; c++) {
      expanded.push(...filteredProducts);
    }
    return expanded;
  }, [filteredProducts, hasMultiple, copies]);

  // Reset position when search query changes product list
  useEffect(() => {
    setIsTransitionEnabled(false);
    setTrackIndex(middleOffset);
    const raf1 = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setIsTransitionEnabled(true);
      });
    });
    return () => cancelAnimationFrame(raf1);
  }, [middleOffset, total]);

  // Measure unscaled layout dimensions so the active card lands strictly in the center
  useEffect(() => {
    const measure = () => {
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track) return;
      const firstCard = track.children[0] as HTMLElement | undefined;
      if (!firstCard) return;
      const computedTrack = window.getComputedStyle(track);
      const parsedGap = parseFloat(computedTrack.columnGap || computedTrack.gap || '') || CARD_GAP_PX;
      setMetrics({
        viewportWidth: viewport.clientWidth,
        cardWidth: firstCard.offsetWidth,
        gap: parsedGap,
      });
    };

    const raf = requestAnimationFrame(measure);
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && viewportRef.current) {
      ro = new ResizeObserver(measure);
      ro.observe(viewportRef.current);
    }
    window.addEventListener('resize', measure);
    return () => {
      cancelAnimationFrame(raf);
      ro?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [carouselItems.length]);

  const activeSlide = total > 0 ? ((trackIndex % total) + total) % total : 0;

  const stepSlide = useCallback(
    (delta: number) => {
      if (!hasMultiple) return;
      setIsTransitionEnabled(!reducedMotion);
      setTrackIndex((prev) => {
        const next = prev + delta;
        const maxIdx = carouselItems.length - 1;
        if (next < 0) return middleOffset + (((next % total) + total) % total);
        if (next > maxIdx) return middleOffset + (next % total);
        return next;
      });
    },
    [hasMultiple, reducedMotion, carouselItems.length, middleOffset, total]
  );

  const goToSlide = useCallback(
    (targetLogicalIdx: number) => {
      if (!hasMultiple) return;
      setIsTransitionEnabled(!reducedMotion);
      setTrackIndex(middleOffset + targetLogicalIdx);
    },
    [hasMultiple, reducedMotion, middleOffset]
  );

  // Pause for SLIDE_INTERVAL_MS (3.5s) then advance to the next slide
  useEffect(() => {
    if (!hasMultiple || isPaused || reducedMotion) return;
    const timer = window.setTimeout(() => {
      stepSlide(1);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [hasMultiple, isPaused, reducedMotion, trackIndex, stepSlide]);

  // Seamlessly re-center onto middle block after loop boundary transition finishes
  const handleTrackTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    if (e.target !== trackRef.current || e.propertyName !== 'transform') return;
    if (!hasMultiple) return;

    if (trackIndex < middleOffset || trackIndex >= middleOffset + total) {
      const normalized = middleOffset + (((trackIndex % total) + total) % total);
      setIsTransitionEnabled(false);
      setTrackIndex(normalized);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsTransitionEnabled(true);
        });
      });
    }
  };

  const translateX = useMemo(() => {
    if (!hasMultiple || metrics.viewportWidth === 0 || metrics.cardWidth === 0) return 0;
    const cardStep = metrics.cardWidth + metrics.gap;
    return (metrics.viewportWidth - metrics.cardWidth) / 2 - trackIndex * cardStep;
  }, [hasMultiple, metrics.viewportWidth, metrics.cardWidth, metrics.gap, trackIndex]);

  return (
    <section id="shop" className="bg-canvas py-20 sm:py-24 scroll-mt-20">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Catalog Header */}
        <div className="reveal-el from-bottom flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-8 border-b border-atelier">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-clay mb-2.5">
              KATALOG TEMPLATE
            </p>
            <h2 className="font-serif text-[clamp(34px,4.4vw,52px)] font-normal leading-[1.08] tracking-[-0.02em] text-espresso">
              Pilih bingkai <em className="italic">photostrip</em> favoritmu.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {hasMultiple && (
              <div className="flex items-center gap-2 mr-1">
                <button
                  type="button"
                  aria-label="Slide produk sebelumnya"
                  onClick={() => stepSlide(-1)}
                  className="w-10 h-10 rounded-full border border-atelier text-espresso hover:bg-espresso hover:text-white flex items-center justify-center transition-colors"
                >
                  ←
                </button>
                <button
                  type="button"
                  aria-label="Slide produk berikutnya"
                  onClick={() => stepSlide(1)}
                  className="w-10 h-10 rounded-full border border-atelier text-espresso hover:bg-espresso hover:text-white flex items-center justify-center transition-colors"
                >
                  →
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={onOpenShopPage}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-espresso hover:bg-clay active:bg-moss text-white text-xs font-semibold tracking-[0.04em] transition-all duration-150 active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Lihat Semua ({PRODUCTS.length}) →</span>
            </button>
          </div>
        </div>

        {/* Active Search Banner (if searching from header) */}
        {searchQuery.trim().length > 0 && (
          <div className="mb-8 px-5 py-3.5 rounded-xl bg-linen border border-atelier flex items-center justify-between gap-4 text-xs text-espresso">
            <span>
              Hasil pencarian untuk <strong>“{searchQuery.trim()}”</strong>
            </span>
            <button
              type="button"
              onClick={onResetSearch}
              className="font-semibold text-clay hover:text-espresso underline underline-offset-4"
            >
              Reset Pencarian
            </button>
          </div>
        )}

        {/* Stepped Auto-Slide Spotlight Carousel */}
        {total === 0 ? (
          <div className="py-16 px-6 text-center rounded-2xl bg-linen border border-atelier space-y-4">
            <p className="font-serif text-2xl text-espresso">Template tidak ditemukan</p>
            <p className="text-sm text-taupe max-w-md mx-auto">
              Coba kata kunci lain atau tampilkan kembali seluruh template photostrip MEOWMORIES.
            </p>
            <button
              type="button"
              onClick={onResetSearch}
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-espresso hover:bg-clay active:bg-moss text-white text-xs font-semibold transition-all duration-150 active:scale-[0.97] cursor-pointer"
            >
              Tampilkan Semua Template
            </button>
          </div>
        ) : (
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => {
              setIsPaused(false);
              setPauseCycle((c) => c + 1);
            }}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => {
              window.setTimeout(() => {
                setIsPaused(false);
                setPauseCycle((c) => c + 1);
              }, 1200);
            }}
          >
            <div ref={viewportRef} className="product-carousel-viewport py-8 sm:py-10">
              <div
                ref={trackRef}
                onTransitionEnd={handleTrackTransitionEnd}
                style={{
                  transform: hasMultiple
                    ? `translate3d(${translateX.toFixed(2)}px, 0, 0)`
                    : 'none',
                  justifyContent: hasMultiple ? 'flex-start' : 'center',
                  transition:
                    isTransitionEnabled && !reducedMotion
                      ? 'transform 700ms cubic-bezier(0.22, 1, 0.36, 1)'
                      : 'none',
                }}
                className="product-carousel-track"
              >
                {carouselItems.map((product, index) => {
                  const targetUrl = product.lynkUrl || LYNK_ID_URL;
                  const isActiveCard = !hasMultiple || index === trackIndex;

                  return (
                    <article
                      key={`${product.id}-${index}`}
                      className={`product-slide-card film-card group rounded-xl overflow-hidden flex flex-col ${
                        isActiveCard ? 'is-slide-active' : 'is-slide-inactive'
                      }`}
                    >
                      {/* 1. Gambar Produk (Ukuran Sedang) */}
                      <div
                        onClick={() => onOpenQuickView(product)}
                        className="relative aspect-[4/3] bg-white border-b border-atelier cursor-pointer overflow-hidden"
                      >
                        <ProductThumbnail product={product} />
                      </div>

                      {/* 2. Judul Produk, 3. Harga, 4. Button Detail & Beli */}
                      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                        <h3
                          onClick={() => onOpenQuickView(product)}
                          className="font-serif text-[20px] font-medium leading-snug text-espresso cursor-pointer group-hover:text-clay transition-colors truncate"
                        >
                          {product.name}
                        </h3>

                        <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-atelier">
                          <strong className="font-serif text-lg sm:text-xl font-semibold text-espresso tabular-nums shrink-0">
                            {formatRupiah(product.price)}
                          </strong>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => onOpenQuickView(product)}
                              className="inline-flex items-center justify-center px-3 py-1.5 rounded-full border border-atelier bg-white hover:bg-espresso hover:text-white hover:border-espresso active:bg-clay active:text-white active:border-clay text-espresso text-[11px] font-semibold tracking-[0.02em] transition-all duration-150 active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              Detail
                            </button>
                            <a
                              href={targetUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center px-3.5 py-1.5 rounded-full bg-espresso hover:bg-clay active:bg-moss text-white text-[11px] font-semibold tracking-[0.04em] transition-all duration-150 active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              Beli →
                            </a>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* Animated Slide Indicator Dots */}
            {hasMultiple && (
              <div
                className="mt-4 flex items-center justify-center gap-2"
                role="tablist"
                aria-label="Navigasi slide produk"
              >
                {filteredProducts.map((product, idx) => {
                  const isActiveDot = idx === activeSlide;
                  return (
                    <button
                      key={product.id}
                      type="button"
                      role="tab"
                      aria-selected={isActiveDot}
                      aria-label={`Tampilkan ${product.name}`}
                      onClick={() => goToSlide(idx)}
                      className={`relative overflow-hidden rounded-full transition-all duration-500 ease-out ${
                        isActiveDot
                          ? 'w-8 h-2.5 bg-clay/25'
                          : 'w-2 h-2 bg-espresso/20 hover:bg-espresso/45'
                      }`}
                    >
                      {isActiveDot && (
                        <span
                          key={`fill-${activeSlide}-${total}-${pauseCycle}`}
                          style={
                            {
                              '--slide-interval': `${SLIDE_INTERVAL_MS}ms`,
                            } as React.CSSProperties
                          }
                          className={`slide-dot-fill absolute inset-0 rounded-full bg-clay ${
                            isPaused || reducedMotion ? 'is-paused' : ''
                          }`}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
