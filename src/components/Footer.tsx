import { Phone } from 'lucide-react';
import { Lang, PageId } from '../types';
import { UI_TEXT, t } from '../data/translations';

interface FooterProps {
  lang: Lang;
  onNavigate: (page: PageId) => void;
  onLangChange: (lang: Lang) => void;
}

export function Footer({ lang, onNavigate, onLangChange }: FooterProps) {
  const links: { id: PageId; label: { kk: string; ru: string } }[] = [
    { id: 'home', label: UI_TEXT.nav.home },
    { id: 'support', label: UI_TEXT.nav.support },
    { id: 'mood', label: UI_TEXT.nav.mood },
    { id: 'tests', label: UI_TEXT.nav.tests },
    { id: 'blog', label: UI_TEXT.nav.blog },
    { id: 'emergency', label: UI_TEXT.nav.emergency },
  ];

  return (
    <footer className="border-t border-[#A995CE]/25 bg-[#F4EFFB]/60">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-display text-2xl font-semibold text-[#302B39] hover:opacity-80"
            >
              {t(UI_TEXT.brand, lang)}
            </button>
            <p className="text-sm font-medium text-[#584182]">{t(UI_TEXT.subtitle, lang)}</p>
            <p className="max-w-md text-sm leading-relaxed text-[#5F586C]">
              {t(UI_TEXT.footer.privacyBanner, lang)}
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="mb-3 text-xs font-semibold tracking-wide text-[#5F586C]">
              {lang === 'kk' ? 'Бөлімдер' : 'Разделы'}
            </p>
            <ul className="grid grid-cols-2 gap-2.5">
              {links.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-sm text-[#302B39] transition-colors hover:text-[#6D5499]"
                  >
                    {t(item.label, lang)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-4">
            <div>
              <p className="mb-2 text-xs font-semibold tracking-wide text-[#5F586C]">
                {lang === 'kk' ? 'Қазақстан · Шұғыл көмек' : 'Казахстан · Экстренно'}
              </p>
              <a
                href="tel:112"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#2E6B56]/30 bg-[#E7F3ED] px-4 py-2 text-sm font-semibold text-[#2E6B56] transition-colors hover:bg-[#d7ecdf]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span className="tabular-nums">112</span>
              </a>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onLangChange('kk')}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                  lang === 'kk' ? 'bg-[#E9E1F4] text-[#302B39]' : 'text-[#5F586C] hover:text-[#302B39]'
                }`}
              >
                Қазақша
              </button>
              <span className="text-[#A995CE]" aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onLangChange('ru')}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                  lang === 'ru' ? 'bg-[#E9E1F4] text-[#302B39]' : 'text-[#5F586C] hover:text-[#302B39]'
                }`}
              >
                Русский
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-[#A995CE]/20 pt-6 text-xs text-[#5F586C]">
          {t(UI_TEXT.footer.copyright, lang)}
        </div>
      </div>
    </footer>
  );
}
