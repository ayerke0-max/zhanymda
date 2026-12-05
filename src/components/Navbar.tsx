import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Lang, PageId } from '../types';
import { UI_TEXT, t } from '../data/translations';

interface NavbarProps {
  currentPage: PageId;
  lang: Lang;
  onNavigate: (page: PageId) => void;
  onLangChange: (lang: Lang) => void;
}

export function Navbar({ currentPage, lang, onNavigate, onLangChange }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { id: PageId; label: { kk: string; ru: string } }[] = [
    { id: 'support', label: UI_TEXT.nav.support },
    { id: 'mood', label: UI_TEXT.nav.mood },
    { id: 'tests', label: UI_TEXT.nav.tests },
    { id: 'blog', label: UI_TEXT.nav.blog },
    { id: 'emergency', label: UI_TEXT.nav.emergency },
  ];

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#A995CE]/20 bg-[#FCFAFF]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 rounded-lg py-1 transition-opacity hover:opacity-85"
          aria-label={t(UI_TEXT.brand, lang)}
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#E9E1F4] text-[#584182]"
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 20c-4.5-2.8-7-6.2-7-10a4.5 4.5 0 0 1 7-3.7A4.5 4.5 0 0 1 19 10c0 3.8-2.5 7.2-7 10z" />
            </svg>
          </span>
          <span className="font-display text-xl font-semibold tracking-tight text-[#302B39]">
            {t(UI_TEXT.brand, lang)}
          </span>
        </button>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary">
          {navItems.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  active
                    ? 'text-[#584182]'
                    : 'text-[#5F586C] hover:text-[#302B39]'
                }`}
              >
                {t(item.label, lang)}
                {active && (
                  <span
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#6D5499]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher & Primary Action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div
            className="flex items-center rounded-xl bg-[#E9E1F4]/70 p-1"
            role="group"
            aria-label={lang === 'kk' ? 'Тілді таңдау' : 'Выбор языка'}
          >
            <button
              type="button"
              onClick={() => onLangChange('kk')}
              className={`min-h-[32px] rounded-lg px-2.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-150 ${
                lang === 'kk'
                  ? 'bg-[#FCFAFF] text-[#302B39] shadow-xs'
                  : 'text-[#5F586C] hover:text-[#302B39]'
              }`}
            >
              ҚАЗ
            </button>
            <button
              type="button"
              onClick={() => onLangChange('ru')}
              className={`min-h-[32px] rounded-lg px-2.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-150 ${
                lang === 'ru'
                  ? 'bg-[#FCFAFF] text-[#302B39] shadow-xs'
                  : 'text-[#5F586C] hover:text-[#302B39]'
              }`}
            >
              РУС
            </button>
          </div>

          <button
            type="button"
            onClick={() => handleNav('support')}
            className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-xl bg-[#6D5499] px-4 py-2 text-sm font-semibold text-[#FCFAFF] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#584182]"
          >
            {t(UI_TEXT.nav.getHelp, lang)}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#A995CE]/30 text-[#302B39] lg:hidden"
            aria-expanded={mobileOpen}
            aria-label={lang === 'kk' ? 'Мәзірді ашу' : 'Открыть меню'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#A995CE]/20 bg-[#FCFAFF] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className={`min-h-[44px] rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                currentPage === 'home'
                  ? 'bg-[#E9E1F4] text-[#302B39]'
                  : 'text-[#5F586C] hover:bg-[#F4EFFB]'
              }`}
            >
              {t(UI_TEXT.nav.home, lang)}
            </button>
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`min-h-[44px] rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                  currentPage === item.id
                    ? 'bg-[#E9E1F4] text-[#302B39]'
                    : 'text-[#5F586C] hover:bg-[#F4EFFB]'
                }`}
              >
                {t(item.label, lang)}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleNav('support')}
              className="mt-2 min-h-[44px] w-full rounded-xl bg-[#6D5499] px-4 py-2.5 text-center text-sm font-semibold text-[#FCFAFF] transition-colors hover:bg-[#584182]"
            >
              {t(UI_TEXT.nav.getHelp, lang)}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
