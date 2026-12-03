import React, { useCallback, useEffect, useState } from 'react';
import { ArticlePage } from './components/ArticlePage';
import { BlogPage } from './components/BlogPage';
import { SiteFooter } from './components/ContactFooterSection';
import { ContactPage } from './components/ContactPage';
import { HelpPage } from './components/HelpPage';
import { HelpSection } from './components/HelpSection';
import { HeroSection } from './components/HeroSection';
import {
  BackToTopButton,
  QuickViewModal,
  ScrollProgressBar,
  ToastNotification,
} from './components/ModalsAndUtils';
import { Navbar } from './components/Navbar';
import { PhotoboothVideoSection } from './components/PhotoboothVideoSection';
import { ShopPage } from './components/ShopPage';
import { ShopSection } from './components/ShopSection';
import {
  ARTICLES,
  NAV_SECTIONS,
  type Article,
  type NavSectionId,
  type Product,
  type ProductCategory,
} from './data/meowmoriesData';
import { prefersReducedMotion, scrollToSection } from './utils/interactions';

type AppPage = 'home' | 'shop' | 'blog' | 'article' | 'help' | 'contact';

interface ParsedRoute {
  page: AppPage;
  articleId: string | null;
}

function parseRouteFromLocation(): ParsedRoute {
  if (typeof window === 'undefined') {
    return { page: 'home', articleId: null };
  }
  const hash = window.location.hash;
  const pathname = window.location.pathname;

  if (hash === '#/shop' || pathname === '/shop') {
    return { page: 'shop', articleId: null };
  }
  if (hash === '#/blog' || pathname === '/blog') {
    return { page: 'blog', articleId: null };
  }
  if (hash === '#/help' || pathname === '/help') {
    return { page: 'help', articleId: null };
  }
  if (hash === '#/contact' || pathname === '/contact') {
    return { page: 'contact', articleId: null };
  }
  if (hash.startsWith('#/blog/')) {
    const slug = decodeURIComponent(hash.slice('#/blog/'.length));
    const found = ARTICLES.find((a) => a.id === slug);
    if (found) {
      return { page: 'article', articleId: found.id };
    }
    return { page: 'blog', articleId: null };
  }
  return { page: 'home', articleId: null };
}

export default function App() {
  const [route, setRoute] = useState<ParsedRoute>(parseRouteFromLocation);
  const currentPage = route.page;

  const [activeNav, setActiveNav] = useState<NavSectionId>(() => {
    const initial = parseRouteFromLocation();
    if (initial.page === 'shop') return 'shop';
    if (initial.page === 'blog' || initial.page === 'article') return 'blog';
    if (initial.page === 'help') return 'help';
    if (initial.page === 'contact') return 'contact';
    return 'home';
  });
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [scrollY, setScrollY] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => prefersReducedMotion());

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === message ? null : curr));
    }, 3400);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Sync browser hash navigation (Back / Forward)
  useEffect(() => {
    const onHashChange = () => {
      const next = parseRouteFromLocation();
      setRoute(next);
      if (next.page === 'shop') setActiveNav('shop');
      else if (next.page === 'blog' || next.page === 'article') setActiveNav('blog');
      else if (next.page === 'help') setActiveNav('help');
      else if (next.page === 'contact') setActiveNav('contact');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Scroll Reveal Observer (bidirectional scroll-down & scroll-up across pages)
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.reveal-el'));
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
  }, [reducedMotion, currentPage]);

  // ScrollSpy + Header Shadow + Scroll Progress
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, currentY / maxScroll));

        setScrollY(currentY);
        setScrollProgress(progress);
        setHeaderScrolled(currentY > 16);

        if (currentPage === 'home') {
          const scrollMarker = currentY + 180;
          let currentSection: NavSectionId = NAV_SECTIONS[0];
          NAV_SECTIONS.forEach((id) => {
            const sec = document.getElementById(id);
            if (sec && sec.offsetTop <= scrollMarker) {
              currentSection = id;
            }
          });
          setActiveNav(currentSection);
        }
        ticking = false;
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage]);

  const handleNavigate = useCallback(
    (page: 'home' | 'shop' | 'blog' | 'help' | 'contact', section?: NavSectionId) => {
      if (page === 'shop') {
        setRoute({ page: 'shop', articleId: null });
        setActiveNav('shop');
        if (window.location.hash !== '#/shop') {
          window.history.pushState(null, '', '#/shop');
        }
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
        return;
      }

      if (page === 'blog') {
        setRoute({ page: 'blog', articleId: null });
        setActiveNav('blog');
        if (window.location.hash !== '#/blog') {
          window.history.pushState(null, '', '#/blog');
        }
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
        return;
      }

      if (page === 'help') {
        setRoute({ page: 'help', articleId: null });
        setActiveNav('help');
        if (window.location.hash !== '#/help') {
          window.history.pushState(null, '', '#/help');
        }
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
        return;
      }

      if (page === 'contact') {
        setRoute({ page: 'contact', articleId: null });
        setActiveNav('contact');
        if (window.location.hash !== '#/contact') {
          window.history.pushState(null, '', '#/contact');
        }
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
        return;
      }

      const wasSeparatePage = currentPage !== 'home';
      setRoute({ page: 'home', articleId: null });
      const targetSection = section || 'home';
      setActiveNav(targetSection);

      if (window.location.hash.startsWith('#/')) {
        window.history.pushState(null, '', `#${targetSection}`);
      }

      if (wasSeparatePage) {
        window.setTimeout(() => {
          if (targetSection === 'home') {
            window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
          } else {
            scrollToSection(targetSection);
          }
        }, 60);
      } else if (targetSection === 'home') {
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
      } else {
        scrollToSection(targetSection);
      }
    },
    [currentPage, reducedMotion]
  );

  const handleOpenArticle = useCallback(
    (article: Article) => {
      setRoute({ page: 'article', articleId: article.id });
      setActiveNav('blog');
      const nextHash = `#/blog/${encodeURIComponent(article.id)}`;
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    },
    [reducedMotion]
  );

  const handleResetSearchAndFilter = useCallback(() => {
    setActiveCategory('Semua');
    setSearchQuery('');
  }, []);

  const handleSelectCategoryAndScroll = useCallback(
    (category: ProductCategory) => {
      setActiveCategory(category);
      handleNavigate('shop');
    },
    [handleNavigate]
  );

  const activeArticle =
    currentPage === 'article'
      ? ARTICLES.find((a) => a.id === route.articleId) || ARTICLES[0]
      : null;

  return (
    <div className="min-h-screen bg-canvas text-espresso font-sans">
      <ScrollProgressBar progress={scrollProgress} />

      <Navbar
        currentPage={currentPage}
        activeNav={activeNav}
        onNavigate={handleNavigate}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        headerScrolled={headerScrolled}
        isSearchOpen={isSearchOpen}
        setIsSearchOpen={setIsSearchOpen}
      />

      {currentPage === 'shop' ? (
        <main>
          <ShopPage
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onOpenQuickView={setQuickViewProduct}
            onNavigateHome={(sec) => handleNavigate('home', sec)}
            onOpenBlogPage={() => handleNavigate('blog')}
            onOpenHelpPage={() => handleNavigate('help')}
            onOpenContactPage={() => handleNavigate('contact')}
          />
        </main>
      ) : currentPage === 'blog' ? (
        <main>
          <BlogPage
            onOpenArticle={handleOpenArticle}
            onNavigateHome={(sec) => handleNavigate('home', sec)}
            onSelectCategoryShop={handleSelectCategoryAndScroll}
            onOpenShopPage={() => handleNavigate('shop')}
            onOpenHelpPage={() => handleNavigate('help')}
            onOpenContactPage={() => handleNavigate('contact')}
          />
        </main>
      ) : currentPage === 'article' && activeArticle ? (
        <main>
          <ArticlePage
            article={activeArticle}
            onBackToBlog={() => handleNavigate('blog')}
            onOpenArticle={handleOpenArticle}
            onOpenShopPage={() => handleNavigate('shop')}
            onOpenHelpPage={() => handleNavigate('help')}
            onOpenContactPage={() => handleNavigate('contact')}
            onNavigateHome={(sec) => handleNavigate('home', sec)}
            onSelectCategoryShop={handleSelectCategoryAndScroll}
          />
        </main>
      ) : currentPage === 'help' ? (
        <main>
          <HelpPage
            onNavigateHome={(sec) => handleNavigate('home', sec)}
            onOpenShopPage={() => handleNavigate('shop')}
            onOpenBlogPage={() => handleNavigate('blog')}
            onOpenContactPage={() => handleNavigate('contact')}
            onSelectCategoryShop={handleSelectCategoryAndScroll}
            onShowToast={showToast}
          />
        </main>
      ) : currentPage === 'contact' ? (
        <main>
          <ContactPage
            onNavigateHome={(sec) => handleNavigate('home', sec)}
            onOpenShopPage={() => handleNavigate('shop')}
            onOpenBlogPage={() => handleNavigate('blog')}
            onOpenHelpPage={() => handleNavigate('help')}
            onSelectCategoryShop={handleSelectCategoryAndScroll}
            onShowToast={showToast}
          />
        </main>
      ) : (
        <main>
          <HeroSection />

          <ShopSection
            searchQuery={searchQuery}
            onResetSearch={handleResetSearchAndFilter}
            onOpenQuickView={setQuickViewProduct}
            onOpenShopPage={() => handleNavigate('shop')}
          />

          <HelpSection
            onOpenHelpPage={() => handleNavigate('help')}
          />

          <PhotoboothVideoSection
            onOpenShopPage={() => handleNavigate('shop')}
          />

          <div id="contact" className="bg-espresso text-canvas scroll-mt-20">
            <SiteFooter
              onSelectCategoryAndScroll={handleSelectCategoryAndScroll}
              onNavigateSection={(sec) => {
                if (sec === 'shop') {
                  handleNavigate('shop');
                } else if (sec === 'blog') {
                  handleNavigate('blog');
                } else if (sec === 'help') {
                  handleNavigate('help');
                } else if (sec === 'contact') {
                  handleNavigate('contact');
                } else if (sec === 'home') {
                  window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
                } else {
                  scrollToSection(sec);
                }
              }}
            />
          </div>
        </main>
      )}

      <BackToTopButton
        visible={scrollY > 360}
        progress={scrollProgress}
        reducedMotion={reducedMotion}
      />

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />

      <ToastNotification message={toastMessage} />
    </div>
  );
}
