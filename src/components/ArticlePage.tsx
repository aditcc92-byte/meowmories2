import React from 'react';
import { ARTICLES, type Article, type NavSectionId, type ProductCategory } from '../data/meowmoriesData';
import { SiteFooter } from './ContactFooterSection';

interface ArticlePageProps {
  article: Article;
  onBackToBlog: () => void;
  onOpenArticle: (article: Article) => void;
  onOpenShopPage: () => void;
  onOpenHelpPage?: () => void;
  onOpenContactPage?: () => void;
  onNavigateHome: (section?: NavSectionId) => void;
  onSelectCategoryShop: (category: ProductCategory) => void;
}

export const ArticlePage: React.FC<ArticlePageProps> = ({
  article,
  onBackToBlog,
  onOpenArticle,
  onOpenShopPage,
  onOpenHelpPage,
  onOpenContactPage,
  onNavigateHome,
  onSelectCategoryShop,
}) => {
  const otherArticles = ARTICLES.filter((a) => a.id !== article.id).slice(0, 2);

  return (
    <div className="min-h-screen bg-white text-espresso">
      {/* Clean Plain-White Reading Column */}
      <article className="max-w-[780px] mx-auto px-5 sm:px-8 pt-10 pb-20 sm:pt-14 sm:pb-24">
        <button
          type="button"
          onClick={onBackToBlog}
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-taupe hover:text-espresso transition-colors mb-8"
        >
          <span aria-hidden="true">←</span>
          <span>Kembali ke Blog</span>
        </button>

        {/* Metadata & Title */}
        <header className="space-y-4 mb-8">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-taupe">
            <span className="text-clay">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>oleh {article.author}</span>
            <span aria-hidden="true">·</span>
            <span>{article.date}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>

          <h1 className="font-serif text-[clamp(32px,4.5vw,48px)] font-medium leading-[1.12] tracking-[-0.02em] text-espresso">
            {article.title}
          </h1>
        </header>

        {/* Identical Cover Image from Blog Card */}
        <div className="rounded-2xl overflow-hidden border border-atelier bg-linen aspect-[16/10] mb-10">
          <img
            src={article.coverImage}
            alt={article.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Clean Plain-White Article Body */}
        <div className="space-y-6 text-base sm:text-[17px] text-espresso/85 leading-[1.9]">
          {article.body.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        {/* Bottom Navigation & Template CTA */}
        <div className="mt-14 pt-8 border-t border-atelier flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToBlog}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-atelier bg-white hover:bg-espresso hover:text-white hover:border-espresso active:bg-clay active:text-white active:border-clay text-xs font-semibold text-espresso transition-all duration-150 active:scale-[0.97] cursor-pointer"
          >
            ← Semua Artikel Blog
          </button>

          <button
            type="button"
            onClick={onOpenShopPage}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-espresso hover:bg-clay active:bg-moss text-white text-xs font-semibold tracking-[0.04em] transition-all duration-150 active:scale-[0.97] cursor-pointer"
          >
            Lihat Template Photostrip →
          </button>
        </div>

        {/* Related Reads */}
        {otherArticles.length > 0 && (
          <div className="mt-16 pt-10 border-t border-atelier">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-taupe mb-6">
              Artikel Lainnya
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {otherArticles.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onOpenArticle(rel)}
                  className="group text-left rounded-xl border border-atelier bg-white overflow-hidden hover:border-espresso/30 transition-colors"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-linen">
                    <img
                      src={rel.coverImage}
                      alt={rel.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-clay mb-1">
                      {rel.category}
                    </p>
                    <h2 className="font-serif text-lg text-espresso leading-snug group-hover:text-clay transition-colors">
                      {rel.title}
                    </h2>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </article>

      {/* Shared Footer */}
      <div className="bg-espresso text-canvas">
        <SiteFooter
          onSelectCategoryAndScroll={onSelectCategoryShop}
          onNavigateSection={(sec) => {
            if (sec === 'shop') {
              onOpenShopPage();
            } else if (sec === 'blog') {
              onBackToBlog();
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
