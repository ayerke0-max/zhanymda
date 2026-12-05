import { ArrowRight, BookOpen, HeartHandshake, Lock, MessageCircleHeart, Phone, ShieldCheck, Sparkles } from 'lucide-react';
import { BlogCategory, Lang, PageId, PsychTest } from '../types';
import { UI_TEXT, t } from '../data/translations';
import { BLOG_ARTICLES } from '../data/blogData';
import { SafeImage } from './SafeImage';
import { ArticleVisual } from './ArticleVisual';

interface HomePageProps {
  lang: Lang;
  onNavigate: (page: PageId) => void;
  onOpenSupportWithPrompt: (prompt: string) => void;
  onOpenTest: (testId: PsychTest['id']) => void;
  onOpenBlogArticle: (articleId: string, category?: BlogCategory) => void;
}

export function HomePage({
  lang,
  onNavigate,
  onOpenSupportWithPrompt,
  onOpenTest,
  onOpenBlogArticle,
}: HomePageProps) {
  const featuredArticles = BLOG_ARTICLES.slice(0, 3);

  const handleNeedCardClick = (card: (typeof UI_TEXT.needs.cards)[number]) => {
    if (card.id === 'listen' && 'initialPrompt' in card) {
      onOpenSupportWithPrompt(t(card.initialPrompt, lang));
      return;
    }
    if (card.id === 'anxiety' && 'testId' in card) {
      onOpenTest(card.testId);
      return;
    }
    if (card.id === 'loneliness') {
      onOpenBlogArticle('loneliness-connection', 'loneliness');
      return;
    }
    onNavigate('emergency');
  };

  const cardIcons = [
    <MessageCircleHeart key="listen" className="h-5 w-5 text-[#6D5499]" aria-hidden="true" />,
    <Sparkles key="anxiety" className="h-5 w-5 text-[#2E6B56]" aria-hidden="true" />,
    <BookOpen key="loneliness" className="h-5 w-5 text-[#6D5499]" aria-hidden="true" />,
    <HeartHandshake key="prof" className="h-5 w-5 text-[#2E6B56]" aria-hidden="true" />,
  ];

  return (
    <div className="space-y-20 pb-20 lg:space-y-28 lg:pb-24">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden pt-8 sm:pt-12 lg:pt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="mb-4 text-sm font-medium text-[#584182]">
                {t(UI_TEXT.hero.kicker, lang)}
              </p>

              <h1
                className="font-display font-semibold tracking-tight text-[#302B39]"
                style={{ fontSize: 'clamp(2.15rem, 3.8vw, 3.35rem)', lineHeight: 1.15, textWrap: 'balance' }}
              >
                {t(UI_TEXT.hero.slogan, lang)}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5F586C] sm:text-lg">
                {t(UI_TEXT.hero.description, lang)}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('support')}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-[#6D5499] px-7 py-3 text-base font-semibold text-[#FCFAFF] whitespace-nowrap shrink-0 shadow-sm transition-all duration-150 hover:bg-[#584182]"
                >
                  <span>{t(UI_TEXT.hero.primaryCta, lang)}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('blog')}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-2xl border border-[#A995CE]/45 bg-[#FCFAFF] px-7 py-3 text-base font-semibold text-[#302B39] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E9E1F4]/60"
                >
                  {t(UI_TEXT.hero.secondaryCta, lang)}
                </button>
              </div>

              {/* Clean typographic trust row — no pill clutter */}
              <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-[#A995CE]/20 pt-5 text-xs font-medium text-[#5F586C] sm:text-sm">
                {UI_TEXT.hero.trustRow.map((item, idx) => (
                  <span key={idx} className="inline-flex items-center gap-3">
                    {idx > 0 && <span aria-hidden="true" className="text-[#A995CE]">·</span>}
                    <span>{t(item, lang)}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full overflow-hidden rounded-3xl border border-[#A995CE]/25 bg-[#E9E1F4]/40 shadow-sm">
                <SafeImage
                  src="/src/assets/images/hero_listening_illustration_1796431757431.jpg"
                  alt={
                    lang === 'kk'
                      ? 'Психолог келушіні мұқият тыңдап отырған бейне'
                      : 'Иллюстрация: психолог внимательно слушает клиента'
                  }
                  fallbackTitle={t(UI_TEXT.brand, lang)}
                  className="h-full min-h-[280px] w-full object-cover sm:min-h-[360px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Section: "Сізге қандай көмек қажет?" */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6" aria-labelledby="needs-heading">
        <div className="mb-8 max-w-2xl">
          <h2
            id="needs-heading"
            className="font-display text-2xl font-semibold tracking-tight text-[#302B39] sm:text-3xl"
            style={{ textWrap: 'balance' }}
          >
            {t(UI_TEXT.needs.heading, lang)}
          </h2>
          <p className="mt-2.5 text-base text-[#5F586C]">
            {t(UI_TEXT.needs.subheading, lang)}
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {UI_TEXT.needs.cards.map((card, index) => (
            <button
              key={card.id}
              type="button"
              onClick={() => handleNeedCardClick(card)}
              className="group flex h-full flex-col justify-between rounded-3xl border border-[#A995CE]/25 bg-white p-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A995CE] hover:bg-[#F4EFFB]/50"
            >
              <div>
                <div
                  className={`mb-5 inline-flex h-11 w-11 items-center justify-center rounded-2xl ${
                    index % 2 === 0 ? 'bg-[#E9E1F4]' : 'bg-[#E7F3ED]'
                  }`}
                >
                  {cardIcons[index]}
                </div>
                <h3 className="font-display text-lg font-semibold leading-snug text-[#302B39]">
                  {t(card.title, lang)}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5F586C]">
                  {t(card.description, lang)}
                </p>
              </div>

              <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#584182] transition-transform duration-150 group-hover:translate-x-0.5">
                <span>{t(card.actionLabel, lang)}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 3. Confidentiality & Emotional Support Section */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6" aria-labelledby="privacy-heading">
        <div className="grid items-stretch gap-8 rounded-3xl border border-[#A995CE]/20 bg-[#F4EFFB]/55 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="h-full overflow-hidden rounded-2xl border border-[#A995CE]/20 bg-white">
              <SafeImage
                src="/src/assets/images/privacy_sanctuary_illustration_1796431756908.jpg"
                alt={
                  lang === 'kk'
                    ? 'Тыныш әрі қауіпсіз кеңістік бейнесі'
                    : 'Иллюстрация спокойного и безопасного пространства'
                }
                fallbackTitle={t(UI_TEXT.privacySection.kicker, lang)}
                className="h-full min-h-[240px] w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#2E6B56]">
              <Lock className="h-4 w-4" aria-hidden="true" />
              <span>{t(UI_TEXT.privacySection.kicker, lang)}</span>
            </div>

            <h2
              id="privacy-heading"
              className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#302B39] sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              {t(UI_TEXT.privacySection.title, lang)}
            </h2>

            <p className="mt-3.5 text-base leading-relaxed text-[#5F586C]">
              {t(UI_TEXT.privacySection.body, lang)}
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {UI_TEXT.privacySection.pillars.map((pillar, i) => (
                <div key={i} className="rounded-2xl bg-[#FCFAFF] p-4 border border-[#A995CE]/15">
                  <p className="text-sm font-semibold text-[#302B39]">{t(pillar.title, lang)}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#5F586C]">{t(pillar.text, lang)}</p>
                </div>
              ))}
            </div>

            {/* Transparent Prototype Honesty Note */}
            <div className="mt-6 rounded-2xl border border-[#C5E0D3] bg-[#E7F3ED] p-4">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#2E6B56]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#2E6B56]">
                    {t(UI_TEXT.privacySection.honestyTitle, lang)}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#302B39]/85 sm:text-sm">
                    {t(UI_TEXT.privacySection.honestyBody, lang)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Educational Article Previews */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6" aria-labelledby="blog-preview-heading">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2
              id="blog-preview-heading"
              className="font-display text-2xl font-semibold tracking-tight text-[#302B39] sm:text-3xl"
            >
              {t(UI_TEXT.blogPreview.title, lang)}
            </h2>
            <p className="mt-2 text-base text-[#5F586C]">
              {t(UI_TEXT.blogPreview.subtitle, lang)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('blog')}
            className="inline-flex min-h-[42px] items-center gap-2 self-start rounded-xl border border-[#A995CE]/35 bg-[#FCFAFF] px-4 py-2 text-sm font-semibold text-[#584182] whitespace-nowrap shrink-0 transition-colors hover:bg-[#E9E1F4]/60"
          >
            <span>{t(UI_TEXT.blogPreview.viewAll, lang)}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {featuredArticles.map((article) => (
            <article
              key={article.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#A995CE]/20 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A995CE]"
            >
              <ArticleVisual article={article} lang={lang} className="h-48 w-full" />
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="mb-2.5 flex items-center gap-2 text-xs font-medium text-[#5F586C]">
                    <span className="text-[#584182]">{t(article.categoryLabel, lang)}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{t(article.readTime, lang)}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold leading-snug text-[#302B39]">
                    {t(article.title, lang)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5F586C]">
                    {t(article.excerpt, lang)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenBlogArticle(article.id, article.category)}
                  className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-[#584182] transition-colors hover:text-[#302B39]"
                >
                  <span>{t(UI_TEXT.blogPage.readMore, lang)}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Emergency Assistance Section */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6" aria-labelledby="emergency-banner-heading">
        <div className="rounded-3xl border border-[#C5E0D3] bg-gradient-to-br from-[#E7F3ED] via-[#FCFAFF] to-[#F4EFFB] p-6 sm:p-10">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wide text-[#2E6B56]">
                {t(UI_TEXT.emergencyBanner.kicker, lang)}
              </p>
              <h2
                id="emergency-banner-heading"
                className="mt-2 font-display text-2xl font-semibold text-[#302B39] sm:text-3xl"
                style={{ textWrap: 'balance' }}
              >
                {t(UI_TEXT.emergencyBanner.title, lang)}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5F586C] sm:text-base">
                {t(UI_TEXT.emergencyBanner.description, lang)}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
              <a
                href="tel:112"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-[#2E6B56] px-6 py-3 text-base font-semibold text-[#FCFAFF] whitespace-nowrap shrink-0 transition-colors hover:bg-[#245645]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{t(UI_TEXT.emergencyBanner.callButton, lang)}</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('emergency')}
                className="inline-flex min-h-[48px] items-center justify-center rounded-2xl border border-[#A995CE]/40 bg-white px-5 py-3 text-sm font-semibold text-[#302B39] whitespace-nowrap shrink-0 transition-colors hover:bg-[#E9E1F4]/60"
              >
                {t(UI_TEXT.emergencyBanner.moreButton, lang)}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
