import React from 'react';
import { ARTICLES, type Article, type NavSectionId, type ProductCategory } from '../data/meowmoriesData';
import { SiteFooter } from './ContactFooterSection';

interface BlogPageProps {
  onOpenArticle: (article: Article) => void;
  onNavigateHome: (section?: NavSectionId) => void;
  onSelectCategoryShop: (category: ProductCategory) => void;
  onOpenShopPage: () => void;
  onOpenHelpPage?: () => void;
  onOpenContactPage?: () => void;
}

export const BlogPage: React.FC<BlogPageProps> = ({
  onOpenArticle,
  onNavigateHome,
  onSelectCategoryShop,
  onOpenShopPage,
  onOpenHelpPage,
  onOpenContactPage,
}) => {
  return (
    <div className="min-h-screen bg-canvas">
      {/* Header Section with Exclusive Background Photograph */}
      <section className="relative overflow-hidden bg-linen border-b border-atelier py-16 sm:py-24">
        <img
          src="/src/assets/images/blog_header_atelier_1795531112585.jpg"
          alt="Meja editorial jurnal MEOWMORIES dengan photostrip, kacamata, dan kopi hangat"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Warm Atelier Readability Gradient Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden lg:block"
          style={{
            background:
              'linear-gradient(95deg, rgba(244, 239, 232, 0.96) 0%, rgba(244, 239, 232, 0.85) 48%, rgba(244, 239, 232, 0.28) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 lg:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(244, 239, 232, 0.92) 0%, rgba(244, 239, 232, 0.85) 70%, rgba(244, 239, 232, 0.78) 100%)',
          }}
        />

        <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 reveal-el from-bottom">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="font-serif text-[clamp(38px,5vw,58px)] font-normal leading-[1.06] tracking-[-0.02em] text-espresso">
                Baca Artikel <em className="italic text-clay">Terbaru.</em>
              </h1>
              <p className="mt-3 text-sm sm:text-[15px] text-espresso/80 max-w-xl leading-relaxed">
                Kumpulan panduan cetak 4R, ide pose photobooth, rekomendasi kado, serta tips mengedit template photostrip di Canva Gratis.
              </p>
            </div>
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/85 backdrop-blur-sm border border-atelier text-xs font-semibold uppercase tracking-[0.14em] text-espresso tabular-nums self-start md:self-auto">
              {ARTICLES.length} Artikel Editorial
            </span>
          </div>
        </div>
      </section>

      {/* Stacked 2-Column Article Rows matching reference screenshot layout */}
      <section className="py-14 sm:py-20 bg-canvas">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-12 sm:space-y-14">
          {ARTICLES.map((article) => (
            <article
              key={article.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center pb-12 sm:pb-14 border-b border-atelier last:border-b-0 last:pb-0"
            >
              {/* Left Cover Image */}
              <div className="lg:col-span-6 reveal-el from-bottom">
                <button
                  type="button"
                  onClick={() => onOpenArticle(article)}
                  className="group block w-full overflow-hidden rounded-2xl border border-atelier bg-linen aspect-[16/10] shadow-sm"
                >
                  <img
                    src={article.coverImage}
                    alt={article.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </button>
              </div>

              {/* Right Content */}
              <div
                className="lg:col-span-6 space-y-4 reveal-el from-bottom"
                style={{ '--reveal-delay': '100ms' } as React.CSSProperties}
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-clay">
                  {article.category}
                </p>

                <h2 className="font-serif text-[clamp(26px,3vw,34px)] font-medium leading-[1.18] tracking-[-0.01em] text-espresso">
                  <button
                    type="button"
                    onClick={() => onOpenArticle(article)}
                    className="text-left hover:text-clay transition-colors"
                  >
                    {article.title}
                  </button>
                </h2>

                <div className="flex flex-wrap items-center gap-2 text-xs text-taupe">
                  <span>oleh {article.author}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>

                <p className="text-sm sm:text-[15px] text-taupe leading-[1.8]">
                  {article.excerpt}
                </p>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenArticle(article)}
                    className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-espresso hover:bg-clay text-white text-xs font-semibold tracking-[0.04em] transition-colors"
                  >
                    <span>Baca Artikel</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Shared Footer */}
      <div className="bg-espresso text-canvas">
        <SiteFooter
          onSelectCategoryAndScroll={onSelectCategoryShop}
          onNavigateSection={(sec) => {
            if (sec === 'shop') {
              onOpenShopPage();
            } else if (sec === 'blog') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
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
