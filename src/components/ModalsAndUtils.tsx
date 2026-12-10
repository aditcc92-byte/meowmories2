import React, { useEffect } from 'react';
import { LYNK_ID_URL, formatRupiah, type Article, type Product } from '../data/meowmoriesData';
import { ProductThumbnail } from './ShopSection';

const RING_CIRCUMFERENCE = 131.95;

export const ScrollProgressBar: React.FC<{ progress: number }> = ({ progress }) => (
  <div aria-hidden="true" className="fixed top-0 left-0 w-full h-[2.5px] z-50 bg-transparent pointer-events-none">
    <div
      style={{ width: `${(progress * 100).toFixed(2)}%` }}
      className="h-full bg-clay transition-[width] duration-75 ease-out"
    />
  </div>
);

export const BackToTopButton: React.FC<{
  visible: boolean;
  progress: number;
  reducedMotion: boolean;
}> = ({ visible, progress, reducedMotion }) => {
  const offset = (RING_CIRCUMFERENCE * (1 - progress)).toFixed(2);
  return (
    <button
      id="back-to-top"
      type="button"
      aria-label="Kembali ke atas"
      onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })}
      className={`${
        visible ? '' : 'btt-hidden'
      } fixed bottom-6 right-5 sm:bottom-8 sm:right-8 z-40 w-12 h-12 rounded-full bg-canvas/95 backdrop-blur-md shadow-lg border border-atelier flex items-center justify-center text-espresso hover:text-clay group`}
    >
      <svg className="w-12 h-12 -rotate-90 absolute inset-0 pointer-events-none" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="21" fill="none" stroke="rgba(30, 27, 24, 0.1)" strokeWidth="2" />
        <circle
          cx="24"
          cy="24"
          r="21"
          fill="none"
          stroke="#B85D43"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={RING_CIRCUMFERENCE}
          strokeDashoffset={offset}
        />
      </svg>
      <svg
        className="w-4 h-4 relative z-10 group-hover:-translate-y-0.5 transition-transform"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
      </svg>
    </button>
  );
};

export const QuickViewModal: React.FC<{
  product: Product | null;
  onClose: () => void;
}> = ({ product, onClose }) => {
  useEffect(() => {
    if (!product) return;
    document.body.classList.add('overflow-hidden');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('overflow-hidden');
      window.removeEventListener('keydown', onKey);
    };
  }, [product, onClose]);

  if (!product) return null;
  const targetUrl = product.lynkUrl || LYNK_ID_URL;

  return (
    <div
      id="quick-view-modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso/55 backdrop-blur-[3px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qv-title"
    >
      <div className="relative w-full max-w-3xl bg-canvas border border-atelier rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup pratinjau"
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/95 border border-atelier text-espresso hover:bg-espresso hover:text-white flex items-center justify-center transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-5 relative bg-white p-6 sm:p-8 flex items-center justify-center min-h-[320px] border-b md:border-b-0 md:border-r border-atelier overflow-hidden">
              <div className="w-full h-full max-h-[380px] flex items-center justify-center">
                <ProductThumbnail product={product} />
              </div>
            </div>

            <div className="md:col-span-7 p-6 sm:p-9 flex flex-col justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-clay mb-2">
                  {product.category}
                </p>
                <h3 id="qv-title" className="font-serif text-3xl text-espresso mb-1.5">
                  {product.name}
                </h3>
                <p className="font-serif text-2xl text-espresso mb-5 tabular-nums">
                  {formatRupiah(product.price)}
                </p>
                <p className="text-sm text-taupe leading-[1.8] mb-6">{product.description}</p>

                <div className="border-t border-atelier divide-y divide-atelier text-xs mb-7">
                  <div className="py-2.5 flex justify-between gap-2">
                    <span className="text-taupe font-semibold uppercase tracking-[0.12em] text-[10px]">
                      Ukuran Cetak
                    </span>
                    <span className="text-espresso font-semibold text-right">{product.sizes}</span>
                  </div>
                  <div className="py-2.5 flex justify-between gap-2">
                    <span className="text-taupe font-semibold uppercase tracking-[0.12em] text-[10px]">
                      Jumlah Frame
                    </span>
                    <span className="text-espresso font-semibold text-right">{product.frames}</span>
                  </div>
                  <div className="py-2.5 flex justify-between gap-2">
                    <span className="text-taupe font-semibold uppercase tracking-[0.12em] text-[10px]">
                      Kompatibilitas
                    </span>
                    <span className="text-espresso font-semibold text-right">
                      Canva Free &amp; Pro (HP / Laptop)
                    </span>
                  </div>
                  <div className="py-2.5 flex justify-between gap-2">
                    <span className="text-taupe font-semibold uppercase tracking-[0.12em] text-[10px]">
                      Pembelian Resmi
                    </span>
                    <span className="text-clay font-semibold text-right">
                      Lynk.id (Akses Instan)
                    </span>
                  </div>
                </div>
              </div>

              <a
                href={targetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 rounded-full bg-clay hover:bg-espresso active:bg-moss text-white text-center text-xs font-semibold tracking-[0.04em] transition-all duration-150 active:scale-[0.97] cursor-pointer"
              >
                Beli Sekarang di Lynk.id →
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ArticleModal: React.FC<{
  article: Article | null;
  onClose: () => void;
  onExploreTemplates: () => void;
}> = ({ article, onClose, onExploreTemplates }) => {
  useEffect(() => {
    if (!article) return;
    document.body.classList.add('overflow-hidden');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('overflow-hidden');
      window.removeEventListener('keydown', onKey);
    };
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      id="article-modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso/55 backdrop-blur-[3px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
    >
      <div className="relative w-full max-w-2xl bg-canvas border border-atelier rounded-2xl shadow-2xl overflow-hidden max-h-[88vh] flex flex-col">
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup artikel"
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/95 border border-atelier text-espresso hover:bg-espresso hover:text-white flex items-center justify-center transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="overflow-y-auto p-6 sm:p-10">
          <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.16em] text-clay mb-3">
            <span>{article.category}</span>
            <span className="text-taupe">·</span>
            <span className="text-taupe">{article.date}</span>
            <span className="text-taupe">·</span>
            <span className="text-taupe">{article.readTime}</span>
          </div>
          <h2 id="article-modal-title" className="font-serif text-2xl sm:text-3xl text-espresso leading-tight mb-6">
            {article.title}
          </h2>
          <div className="rounded-xl overflow-hidden border border-atelier bg-linen mb-6 aspect-[16/10]">
            <img
              src={article.coverImage}
              alt={article.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-4 text-sm sm:text-[15px] text-taupe leading-[1.85]">
            {article.body.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-atelier flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={onClose}
              className="text-xs font-semibold text-taupe hover:text-espresso transition-colors"
            >
              ← Kembali ke Jurnal
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onExploreTemplates();
              }}
              className="px-6 py-3 rounded-full bg-espresso hover:bg-clay active:bg-moss text-white text-xs font-semibold tracking-[0.04em] transition-all duration-150 active:scale-[0.97] cursor-pointer"
            >
              Lihat Template Photostrip →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ToastNotification: React.FC<{ message: string | null }> = ({ message }) => {
  if (!message) return null;
  return (
    <div
      id="toast"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-6 py-3.5 rounded-full bg-espresso text-white text-xs font-medium shadow-2xl border border-white/15"
    >
      <span>{message}</span>
    </div>
  );
};
