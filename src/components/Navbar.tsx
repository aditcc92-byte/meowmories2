import React, { useEffect, useRef, useState } from 'react';
import { type NavSectionId } from '../data/meowmoriesData';

interface NavbarProps {
  currentPage: 'home' | 'shop' | 'blog' | 'article' | 'help' | 'contact';
  activeNav: NavSectionId;
  onNavigate: (page: 'home' | 'shop' | 'blog' | 'help' | 'contact', section?: NavSectionId) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  headerScrolled: boolean;
  isSearchOpen: boolean;
  setIsSearchOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const NAV_ITEMS: { id: NavSectionId; label: string; page: 'home' | 'shop' | 'blog' | 'help' | 'contact' }[] = [
  { id: 'home', label: 'Home', page: 'home' },
  { id: 'shop', label: 'Shop', page: 'shop' },
  { id: 'blog', label: 'Blog', page: 'blog' },
  { id: 'help', label: 'Help', page: 'help' },
  { id: 'contact', label: 'Contact', page: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  activeNav,
  onNavigate,
  searchQuery,
  onSearchChange,
  headerScrolled,
  isSearchOpen,
  setIsSearchOpen,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isSearchOpen) {
      const t = window.setTimeout(() => searchInputRef.current?.focus(), 60);
      return () => window.clearTimeout(t);
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent,
    page: 'home' | 'shop' | 'blog' | 'help' | 'contact',
    section?: NavSectionId
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(page, section);
  };

  const isNavItemActive = (item: (typeof NAV_ITEMS)[number]) => {
    if (item.page === 'shop') return currentPage === 'shop';
    if (item.page === 'blog') return currentPage === 'blog' || currentPage === 'article';
    if (item.page === 'help') return currentPage === 'help';
    if (item.page === 'contact') return currentPage === 'contact';
    return currentPage === 'home' && activeNav === item.id;
  };

  return (
    <header
      id="site-header"
      className={`atelier-header sticky top-0 z-40 w-full ${headerScrolled ? 'is-scrolled' : ''}`}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home', 'home')}
          className="flex items-center shrink-0 group"
          aria-label="MEOWMORIES Home"
        >
          <span className="relative block w-[104px] h-[54px] overflow-hidden shrink-0">
            <img
              src="/assets/aistudio/20261008_153211_5105d8a7.png"
              alt="MEOWMORIES"
              className="absolute left-1/2 top-1/2 w-[240px] h-[240px] max-w-none -translate-x-[49.5%] -translate-y-[50.4%] object-contain mix-blend-multiply pointer-events-none select-none transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </span>
        </a>

        {/* Zone 2: Single-line Nav Links */}
        <nav className="hidden md:flex items-center gap-1.5" aria-label="Navigasi Utama">
          {NAV_ITEMS.map((item) => {
            const isActive = isNavItemActive(item);
            return (
              <a
                key={item.id}
                href={item.page === 'home' ? `#${item.id}` : `#/${item.page}`}
                onClick={(e) => handleNavClick(e, item.page, item.id)}
                className={`atelier-nav-link px-3.5 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 ${
                  isActive ? 'is-active text-espresso font-semibold' : 'text-taupe hover:text-espresso'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Search Toggle + Primary CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            aria-label="Cari template"
            aria-expanded={isSearchOpen}
            onClick={() => setIsSearchOpen((prev) => !prev)}
            className="w-10 h-10 rounded-full border border-atelier text-espresso hover:bg-linen flex items-center justify-center transition-colors"
          >
            <svg className="w-[17px] h-[17px]" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 105.25 5.25a7.5 7.5 0 0011.4 11.4z"
              />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('shop')}
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-espresso hover:bg-clay active:bg-moss text-white text-xs font-semibold tracking-[0.04em] transition-all duration-150 active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Semua Produk
          </button>

          <button
            type="button"
            aria-label="Buka menu navigasi"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden w-11 h-11 rounded-full border border-atelier flex flex-col items-center justify-center gap-[5px] text-espresso"
          >
            <span
              className={`block w-[18px] h-[2px] rounded-full bg-espresso transition-transform duration-300 ${
                mobileOpen ? 'translate-y-[7px] rotate-45' : ''
              }`}
            />
            <span
              className={`block w-[18px] h-[2px] rounded-full bg-espresso transition-opacity duration-300 ${
                mobileOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block w-[18px] h-[2px] rounded-full bg-espresso transition-transform duration-300 ${
                mobileOpen ? '-translate-y-[7px] -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {isSearchOpen && (
        <div className="border-t border-atelier bg-canvas">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-3.5 flex items-center gap-3">
            <svg className="w-4 h-4 text-taupe shrink-0" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 105.25 5.25a7.5 7.5 0 0011.4 11.4z"
              />
            </svg>
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  setIsSearchOpen(false);
                  onNavigate('shop');
                }
              }}
              placeholder="Cari template photostrip (contoh: Music, City, University, Birthday, Game)..."
              className="w-full bg-transparent text-sm text-espresso placeholder:text-taupe/70 focus:outline-none"
            />
            {searchQuery.trim().length > 0 && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="text-xs font-semibold text-clay hover:text-espresso px-2 py-1 shrink-0"
              >
                Reset
              </button>
            )}
            <button
              type="button"
              aria-label="Tutup pencarian"
              onClick={() => setIsSearchOpen(false)}
              className="p-1.5 rounded-full text-taupe hover:text-espresso shrink-0"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {mobileOpen && (
        <nav
          aria-label="Navigasi Mobile"
          className="md:hidden border-t border-atelier bg-canvas px-6 pt-3 pb-7 flex flex-col gap-1 shadow-lg"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = isNavItemActive(item);
            return (
              <a
                key={item.id}
                href={item.page === 'home' ? `#${item.id}` : `#/${item.page}`}
                onClick={(e) => handleNavClick(e, item.page, item.id)}
                className={`py-3.5 px-1 border-b border-atelier text-[15px] ${
                  isActive ? 'text-clay font-semibold' : 'text-taupe font-medium'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigate('shop');
            }}
            className="mt-4 py-3.5 px-6 rounded-full bg-espresso hover:bg-clay active:bg-moss text-white text-xs font-semibold text-center transition-all duration-150 active:scale-[0.97] cursor-pointer"
          >
            Semua Produk
          </button>
        </nav>
      )}
    </header>
  );
};
