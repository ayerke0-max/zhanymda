import { Article, Lang } from '../types';
import { SafeImage } from './SafeImage';
import { t } from '../data/translations';

interface ArticleVisualProps {
  article: Article;
  lang: Lang;
  className?: string;
}

export function ArticleVisual({ article, lang, className = 'h-48 w-full' }: ArticleVisualProps) {
  if (article.imageUrl) {
    return (
      <SafeImage
        src={article.imageUrl}
        alt={t(article.title, lang)}
        fallbackTitle={t(article.categoryLabel, lang)}
        className={`${className} object-cover`}
      />
    );
  }

  // Bespoke minimalist editorial SVG compositions in lavender, lilac & soft sage
  if (article.svgVariant === 'stress') {
    return (
      <div className={`${className} flex items-center justify-center bg-gradient-to-br from-[#F4EFFB] to-[#E7F3ED] p-6`}>
        <svg viewBox="0 0 280 160" className="h-full w-full max-w-[240px]" aria-hidden="true">
          <circle cx="140" cy="80" r="56" fill="#E9E1F4" />
          <path
            d="M40 108 C80 72, 120 120, 160 80 C195 45, 225 90, 250 62"
            fill="none"
            stroke="#A995CE"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M52 122 C96 96, 134 128, 178 96 C204 78, 224 100, 245 84"
            fill="none"
            stroke="#5F9E84"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="160" cy="80" r="7" fill="#6D5499" />
          <path d="M140 28 Q154 44 140 58 Q126 44 140 28 Z" fill="#C5E0D3" />
        </svg>
      </div>
    );
  }

  if (article.svgVariant === 'loneliness') {
    return (
      <div className={`${className} flex items-center justify-center bg-gradient-to-br from-[#E9E1F4] via-[#FCFAFF] to-[#F4EFFB] p-6`}>
        <svg viewBox="0 0 280 160" className="h-full w-full max-w-[240px]" aria-hidden="true">
          <circle cx="140" cy="82" r="58" fill="#FCFAFF" stroke="#A995CE" strokeOpacity="0.35" strokeWidth="1.5" />
          <circle cx="140" cy="82" r="38" fill="#E9E1F4" />
          <circle cx="118" cy="78" r="14" fill="#A995CE" fillOpacity="0.7" />
          <circle cx="158" cy="86" r="18" fill="#5F9E84" fillOpacity="0.55" />
          <path d="M126 78 Q140 66 154 84" fill="none" stroke="#302B39" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (article.svgVariant === 'self_esteem') {
    return (
      <div className={`${className} flex items-center justify-center bg-gradient-to-br from-[#E7F3ED] via-[#FCFAFF] to-[#E9E1F4] p-6`}>
        <svg viewBox="0 0 280 160" className="h-full w-full max-w-[240px]" aria-hidden="true">
          <rect x="65" y="26" width="150" height="108" rx="54" fill="#F4EFFB" />
          <path d="M140 42 C156 64 158 92 140 118 C122 92 124 64 140 42 Z" fill="#A995CE" fillOpacity="0.75" />
          <path d="M112 72 C128 76 138 92 140 116 C120 106 110 90 112 72 Z" fill="#C5E0D3" />
          <path d="M168 72 C152 76 142 92 140 116 C160 106 170 90 168 72 Z" fill="#C5E0D3" />
          <circle cx="140" cy="36" r="5" fill="#6D5499" />
        </svg>
      </div>
    );
  }

  return (
    <div className={`${className} flex items-center justify-center bg-gradient-to-br from-[#F4EFFB] via-[#FCFAFF] to-[#E7F3ED] p-6`}>
      <svg viewBox="0 0 280 160" className="h-full w-full max-w-[240px]" aria-hidden="true">
        <path d="M50 114 Q95 54 140 84 T230 64" fill="none" stroke="#A995CE" strokeWidth="3" strokeLinecap="round" />
        <path d="M50 96 Q95 126 140 84 T230 98" fill="none" stroke="#5F9E84" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="95" cy="84" r="10" fill="#E9E1F4" stroke="#6D5499" strokeWidth="2" />
        <circle cx="185" cy="81" r="12" fill="#E7F3ED" stroke="#2E6B56" strokeWidth="2" />
      </svg>
    </div>
  );
}
