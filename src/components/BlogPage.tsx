import { useEffect, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { Article, BlogCategory, Lang, PageId } from '../types';
import { UI_TEXT, t } from '../data/translations';
import { BLOG_ARTICLES } from '../data/blogData';
import { ArticleVisual } from './ArticleVisual';

interface BlogPageProps {
  lang: Lang;
  initialArticleId?: string | null;
  initialCategory?: BlogCategory | null;
  onConsumeInitialBlogTarget: () => void;
  onNavigate: (page: PageId) => void;
}

const CATEGORIES: { id: BlogCategory; label: { kk: string; ru: string } }[] = [
  { id: 'all', label: UI_TEXT.blogPage.allCategories },
  { id: 'anxiety', label: { kk: 'Мазасыздық', ru: 'Тревожность' } },
  { id: 'stress', label: { kk: 'Күйзеліс', ru: 'Стресс' } },
  { id: 'loneliness', label: { kk: 'Жалғыздық', ru: 'Одиночество' } },
  { id: 'self_esteem', label: { kk: 'Өзін-өзі бағалау', ru: 'Самооценка' } },
  { id: 'relationships', label: { kk: 'Қарым-қатынас', ru: 'Отношения' } },
  { id: 'emotional_health', label: { kk: 'Эмоциялық денсаулық', ru: 'Эмоциональное здоровье' } },
];

export function BlogPage({
  lang,
  initialArticleId,
  initialCategory,
  onConsumeInitialBlogTarget,
  onNavigate,
}: BlogPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory>('all');
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);

  useEffect(() => {
    if (initialCategory || initialArticleId) {
      if (initialCategory) {
        setSelectedCategory(initialCategory);
      }
      if (initialArticleId) {
        const found = BLOG_ARTICLES.find((a) => a.id === initialArticleId);
        if (found) setActiveArticle(found);
      }
      onConsumeInitialBlogTarget();
    }
  }, [initialArticleId, initialCategory, onConsumeInitialBlogTarget]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveArticle(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredArticles =
    selectedCategory === 'all'
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((a) => a.category === selectedCategory);

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
      <div className="mb-8 max-w-2xl">
        <h1 className="font-display text-2xl font-semibold text-[#302B39] sm:text-3xl">
          {t(UI_TEXT.blogPage.title, lang)}
        </h1>
        <p className="mt-2 text-base text-[#5F586C]">{t(UI_TEXT.blogPage.subtitle, lang)}</p>
      </div>

      {/* Category Filter Tabs */}
      <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label={t(UI_TEXT.blogPage.title, lang)}>
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(cat.id)}
              className={`min-h-[40px] rounded-xl px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors sm:text-sm ${
                active
                  ? 'bg-[#6D5499] text-[#FCFAFF]'
                  : 'border border-[#A995CE]/25 bg-white text-[#5F586C] hover:bg-[#F4EFFB] hover:text-[#302B39]'
              }`}
            >
              {t(cat.label, lang)}
            </button>
          );
        })}
      </div>

      {/* Article Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredArticles.map((article) => (
          <article
            key={article.id}
            className="flex flex-col overflow-hidden rounded-3xl border border-[#A995CE]/25 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A995CE]"
          >
            <ArticleVisual article={article} lang={lang} className="h-48 w-full" />
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="mb-2.5 flex items-center gap-2 text-xs font-medium text-[#5F586C]">
                  <span className="text-[#584182]">{t(article.categoryLabel, lang)}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{t(article.readTime, lang)}</span>
                </div>
                <h2 className="font-display text-lg font-semibold leading-snug text-[#302B39]">
                  {t(article.title, lang)}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#5F586C]">
                  {t(article.excerpt, lang)}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveArticle(article)}
                className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[#584182] hover:text-[#302B39]"
              >
                <span>{t(UI_TEXT.blogPage.readMore, lang)}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#302B39]/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-[#FCFAFF] shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <ArticleVisual article={activeArticle} lang={lang} className="h-56 w-full sm:h-64" />
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label={t(UI_TEXT.blogPage.closeArticle, lang)}
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#FCFAFF]/90 text-[#302B39] shadow-sm hover:bg-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="mb-3 flex items-center gap-2 text-xs font-medium text-[#5F586C]">
                <span className="text-[#584182]">{t(activeArticle.categoryLabel, lang)}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{t(activeArticle.readTime, lang)}</span>
              </div>

              <h2
                id="article-modal-title"
                className="font-display text-2xl font-semibold leading-snug text-[#302B39]"
              >
                {t(activeArticle.title, lang)}
              </h2>

              <div className="mt-5 space-y-4 text-base leading-relaxed text-[#302B39]/90">
                {activeArticle.paragraphs[lang].map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-[#C5E0D3] bg-[#E7F3ED] p-4">
                <p className="text-xs font-semibold text-[#2E6B56]">
                  {t(UI_TEXT.blogPage.keyTakeaway, lang)}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#302B39]">
                  {t(activeArticle.takeaway, lang)}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#A995CE]/20 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    setActiveArticle(null);
                    onNavigate('support');
                  }}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#6D5499] px-4 py-2 text-sm font-semibold text-[#FCFAFF] hover:bg-[#584182]"
                >
                  <span>{t(UI_TEXT.nav.getOnlineSupport, lang)}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="inline-flex min-h-[42px] items-center rounded-xl border border-[#A995CE]/30 px-4 py-2 text-sm font-semibold text-[#302B39] hover:bg-[#E9E1F4]/50"
                >
                  {t(UI_TEXT.blogPage.closeArticle, lang)}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
