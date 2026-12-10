import React from 'react';
import { ARTICLES, type Article } from '../data/meowmoriesData';

interface BlogSectionProps {
  onOpenArticle: (article: Article) => void;
  onOpenBlogPage: () => void;
}

export const BlogSection: React.FC<BlogSectionProps> = ({ onOpenArticle, onOpenBlogPage }) => {
  const leadArticle = ARTICLES[0];
  const indexArticles = ARTICLES.slice(1);

  return (
    <section id="blog" className="bg-linen/50 border-t border-atelier py-20 sm:py-24 scroll-mt-20">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="reveal-el from-bottom flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-10 border-b border-atelier">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-clay mb-2.5">
              BLOG &amp; ARTIKEL TERBARU
            </p>
            <h2 className="font-serif text-[clamp(32px,4.4vw,50px)] font-normal leading-[1.08] tracking-[-0.02em] text-espresso">
              Inspirasi, tips cetak &amp;{' '}
              <em className="italic">cerita photostrip.</em>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <p className="text-xs text-taupe max-w-xs leading-relaxed">
              Panduan praktis mengatur kertas 4R, ide pose seru, hingga rekomendasi kado personal.
            </p>
            <button
              type="button"
              onClick={onOpenBlogPage}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-espresso/25 bg-white hover:bg-espresso hover:text-white hover:border-espresso active:bg-clay active:text-white active:border-clay text-xs font-semibold text-espresso transition-all duration-150 active:scale-[0.97] whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
            >
              <span>Lihat Semua ({ARTICLES.length})</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        {/* Magazine-style Split: 1 Lead Story Card + 4 Numbered Editorial Index Rows */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Lead Story */}
          <article className="lg:col-span-6 reveal-el from-bottom bg-white rounded-2xl border border-atelier overflow-hidden shadow-sm">
            <button
              type="button"
              onClick={() => onOpenArticle(leadArticle)}
              className="group block w-full text-left"
            >
              <div className="aspect-[16/10] overflow-hidden bg-sand">
                <img
                  src={leadArticle.coverImage}
                  alt={leadArticle.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-7 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-taupe mb-3">
                  <span className="text-clay">{leadArticle.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>oleh {leadArticle.author}</span>
                  <span aria-hidden="true">·</span>
                  <span>{leadArticle.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{leadArticle.readTime}</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl text-espresso leading-snug group-hover:text-clay transition-colors">
                  {leadArticle.title}
                </h3>
                <p className="mt-3 text-sm text-taupe leading-relaxed line-clamp-2">
                  {leadArticle.excerpt}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-espresso group-hover:text-clay transition-colors">
                  Baca Artikel →
                </span>
              </div>
            </button>
          </article>

          {/* Editorial Index List */}
          <div className="lg:col-span-6 border-t border-atelier divide-y divide-atelier">
            {indexArticles.map((article, idx) => (
              <article
                key={article.id}
                className="reveal-el from-bottom"
                style={{ '--reveal-delay': `${60 + idx * 60}ms` } as React.CSSProperties}
              >
                <button
                  type="button"
                  onClick={() => onOpenArticle(article)}
                  className="group w-full py-6 px-3 -mx-3 rounded-xl hover:bg-white transition-colors flex items-start justify-between gap-5 text-left"
                >
                  <div className="flex items-start gap-4">
                    <span className="font-serif text-lg text-clay tabular-nums mt-0.5 shrink-0">
                      0{idx + 2}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-taupe mb-1.5">
                        <span className="text-clay">{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.date}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h3 className="font-serif text-xl sm:text-2xl text-espresso leading-snug group-hover:text-clay transition-colors">
                        {article.title}
                      </h3>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="text-taupe group-hover:text-clay group-hover:translate-x-1 transition-all shrink-0 mt-2"
                  >
                    →
                  </span>
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
