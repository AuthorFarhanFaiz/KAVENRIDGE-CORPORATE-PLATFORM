import React, {useEffect, useRef, useState} from 'react';
import {ChevronDown, Menu, Moon, Sun, X} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {BUSINESS_DIVISIONS} from '../data/kavenridgeData';
import {BrandMark} from './BrandMark';

const NAV_ITEMS = [
  {label: 'Home', path: '/'},
  {label: 'About Us', path: '/about'},
  {label: 'Our Businesses', path: '/businesses', hasDropdown: true},
  {label: 'Solutions', path: '/solutions'},
  {label: 'Leadership', path: '/leadership'},
  {label: 'Partnerships', path: '/partnerships'},
  {label: 'FAQ', path: '/faq'},
];

export const Header: React.FC = () => {
  const {path, navigate, theme, toggleTheme} = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [divisionsOpen, setDivisionsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDivisionsOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDivisionsOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const handleNav = (target: string) => {
    setMobileOpen(false);
    setDivisionsOpen(false);
    navigate(target);
  };

  const isActive = (itemPath: string) => {
    if (itemPath === '/') return path === '/';
    if (itemPath === '/businesses') {
      return (
        path === '/businesses' ||
        path.startsWith('/businesses/') ||
        path === '/sectors' ||
        path.startsWith('/sectors/')
      );
    }
    return path === itemPath || path.startsWith(`${itemPath}/`);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full kr-transition border-b ${
        scrolled
          ? 'bg-white/95 dark:bg-[#071321]/95 backdrop-blur-md border-[#DCE2E8] dark:border-[#C4CBD3]/15'
          : 'bg-white dark:bg-[#071321] border-[#DCE2E8] dark:border-[#C4CBD3]/10'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#0B1B2B] focus:text-white focus:outline-none focus:ring-2 focus:ring-[#C4CBD3]"
      >
        Skip to main content
      </a>

      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('/');
          }}
          className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B2B] dark:focus-visible:ring-[#C4CBD3] py-1"
          aria-label="KAVENRIDGE GROUP OF INDUSTRIES — Home"
        >
          <BrandMark size="sm" />
        </a>

        {/* Zone 2: Desktop Single-Line Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) =>
            item.hasDropdown ? (
              <div
                key={item.path}
                ref={dropdownRef}
                className="relative flex items-center"
                onMouseLeave={() => setDivisionsOpen(false)}
              >
                <a
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.path);
                  }}
                  onMouseEnter={() => setDivisionsOpen(true)}
                  className={`text-[13px] font-medium whitespace-nowrap shrink-0 py-1 border-b kr-transition ${
                    isActive(item.path)
                      ? 'text-[#0B1B2B] dark:text-white border-[#0B1B2B] dark:border-[#C4CBD3]'
                      : 'text-[#525F6E] dark:text-[#8995A3] border-transparent hover:text-[#0B1B2B] dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
                <button
                  type="button"
                  aria-label="Toggle Our Businesses menu"
                  aria-expanded={divisionsOpen}
                  aria-haspopup="true"
                  onClick={() => setDivisionsOpen((prev) => !prev)}
                  className="ml-1 p-1 text-[#525F6E] dark:text-[#8995A3] hover:text-[#0B1B2B] dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B2B] dark:focus-visible:ring-[#C4CBD3]"
                >
                  <ChevronDown
                    className={`w-3.5 h-3.5 kr-transition ${divisionsOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {divisionsOpen && (
                  <div
                    role="menu"
                    aria-label="Our Businesses"
                    className="absolute left-0 top-full pt-3 w-[360px]"
                  >
                    <div className="bg-white dark:bg-[#0B1B2B] border border-[#DCE2E8] dark:border-[#C4CBD3]/20 shadow-xl p-2">
                      <a
                        href="/businesses"
                        role="menuitem"
                        onClick={(e) => {
                          e.preventDefault();
                          handleNav('/businesses');
                        }}
                        className="block px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0B1B2B] dark:text-white border-b border-[#DCE2E8] dark:border-[#C4CBD3]/10 hover:bg-[#F4F6F8] dark:hover:bg-[#1C2632] kr-transition"
                      >
                        All Five Business Divisions
                      </a>
                      <div className="py-1">
                        {BUSINESS_DIVISIONS.map((division) => (
                          <a
                            key={division.id}
                            href={`/businesses/${division.slug}`}
                            role="menuitem"
                            onClick={(e) => {
                              e.preventDefault();
                              handleNav(`/businesses/${division.slug}`);
                            }}
                            className="flex items-baseline gap-3 px-3 py-2 text-[13px] text-[#1C2632] dark:text-[#C4CBD3] hover:bg-[#F4F6F8] dark:hover:bg-[#1C2632] hover:text-[#0B1B2B] dark:hover:text-white kr-transition"
                          >
                            <span className="font-mono-tech text-[11px] text-[#525F6E] dark:text-[#8995A3]">
                              {division.index}
                            </span>
                            <span className="truncate">{division.title}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.path);
                }}
                className={`text-[13px] font-medium whitespace-nowrap shrink-0 py-1 border-b kr-transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B2B] dark:focus-visible:ring-[#C4CBD3] ${
                  isActive(item.path)
                    ? 'text-[#0B1B2B] dark:text-white border-[#0B1B2B] dark:border-[#C4CBD3]'
                    : 'text-[#525F6E] dark:text-[#8995A3] border-transparent hover:text-[#0B1B2B] dark:hover:text-white'
                }`}
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        {/* Zone 3: Theme Toggle + Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-10 h-10 inline-flex items-center justify-center border border-[#DCE2E8] dark:border-[#C4CBD3]/20 text-[#1C2632] dark:text-[#C4CBD3] hover:bg-[#F4F6F8] dark:hover:bg-[#1C2632] kr-transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B2B] dark:focus-visible:ring-[#C4CBD3]"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/contact');
            }}
            className="hidden sm:inline-flex items-center justify-center px-5 h-10 text-[13px] font-semibold tracking-wide whitespace-nowrap shrink-0 bg-[#0B1B2B] text-white hover:bg-[#1C2632] dark:bg-white dark:text-[#071321] dark:hover:bg-[#C4CBD3] kr-transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B2B] dark:focus-visible:ring-[#C4CBD3]"
          >
            Contact
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="xl:hidden w-10 h-10 inline-flex items-center justify-center border border-[#DCE2E8] dark:border-[#C4CBD3]/20 text-[#0B1B2B] dark:text-white hover:bg-[#F4F6F8] dark:hover:bg-[#1C2632] kr-transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B2B] dark:focus-visible:ring-[#C4CBD3]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-[#DCE2E8] dark:border-[#C4CBD3]/15 bg-white dark:bg-[#071321]">
          <nav aria-label="Mobile Navigation" className="max-w-[1360px] mx-auto px-5 py-4 space-y-1">
            {NAV_ITEMS.map((item) => (
              <div key={item.path}>
                <a
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.path);
                  }}
                  className={`flex items-center justify-between min-h-[44px] px-3 text-sm font-medium border-b border-[#DCE2E8]/60 dark:border-[#C4CBD3]/10 ${
                    isActive(item.path)
                      ? 'text-[#0B1B2B] dark:text-white bg-[#F4F6F8] dark:bg-[#0B1B2B]'
                      : 'text-[#1C2632] dark:text-[#C4CBD3]'
                  }`}
                >
                  <span>{item.label}</span>
                </a>
                {item.hasDropdown && (
                  <div className="pl-4 py-1 border-b border-[#DCE2E8]/40 dark:border-[#C4CBD3]/10 space-y-0.5">
                    {BUSINESS_DIVISIONS.map((division) => (
                      <a
                        key={division.id}
                        href={`/businesses/${division.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNav(`/businesses/${division.slug}`);
                        }}
                        className="flex items-center gap-2.5 min-h-[38px] px-3 text-xs text-[#525F6E] dark:text-[#8995A3] hover:text-[#0B1B2B] dark:hover:text-white"
                      >
                        <span className="font-mono-tech text-[11px]">{division.index}</span>
                        <span>{division.title}</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-3">
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNav('/contact');
                }}
                className="flex items-center justify-center w-full min-h-[44px] text-sm font-semibold bg-[#0B1B2B] text-white dark:bg-white dark:text-[#071321]"
              >
                Contact KAVENRIDGE
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
