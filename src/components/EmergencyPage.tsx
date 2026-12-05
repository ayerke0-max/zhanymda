import { useEffect, useState } from 'react';
import { AlertCircle, Phone, Wind } from 'lucide-react';
import { Lang } from '../types';
import { UI_TEXT, t } from '../data/translations';

interface EmergencyPageProps {
  lang: Lang;
}

type BreathPhase = 'inhale' | 'hold' | 'exhale';

export function EmergencyPage({ lang }: EmergencyPageProps) {
  const [breathingActive, setBreathingActive] = useState(false);
  const [phase, setPhase] = useState<BreathPhase>('inhale');
  const [secondsLeft, setSecondsLeft] = useState(4);

  useEffect(() => {
    if (!breathingActive) return;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;
        setPhase((current) => {
          if (current === 'inhale') return 'hold';
          if (current === 'hold') return 'exhale';
          return 'inhale';
        });
        return 4;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [breathingActive]);

  const phaseLabel = {
    inhale: lang === 'kk' ? 'Баяу ішке дем тартыңыз' : 'Медленный спокойный вдох',
    hold: lang === 'kk' ? 'Демді кідіртіңіз' : 'Мягкая задержка дыхания',
    exhale: lang === 'kk' ? 'Баяу дем шығарыңыз' : 'Плавный глубокий выдох',
  }[phase];

  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-semibold text-[#302B39] sm:text-3xl">
          {t(UI_TEXT.emergencyPage.title, lang)}
        </h1>
        <p className="mt-2.5 text-base leading-relaxed text-[#5F586C]">
          {t(UI_TEXT.emergencyPage.subtitle, lang)}
        </p>
      </div>

      {/* Explicit Not an Emergency Service Notice */}
      <div className="mb-8 rounded-2xl border border-[#A995CE]/35 bg-[#F4EFFB] p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#584182]" aria-hidden="true" />
          <div>
            <p className="text-sm font-semibold text-[#302B39]">
              {t(UI_TEXT.emergencyPage.notEmergencyTitle, lang)}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#5F586C] sm:text-sm">
              {t(UI_TEXT.emergencyPage.notEmergencyBody, lang)}
            </p>
          </div>
        </div>
      </div>

      {/* Primary 112 Kazakhstan Card */}
      <div className="mb-8 rounded-3xl border border-[#C5E0D3] bg-gradient-to-br from-[#E7F3ED] via-[#FCFAFF] to-[#E9E1F4]/60 p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#2E6B56]">
              {t(UI_TEXT.emergencyPage.primaryEmergencyLabel, lang)}
            </p>
            <p className="mt-2 font-display text-5xl font-semibold text-[#302B39] tabular-nums">
              112
            </p>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#5F586C]">
              {t(UI_TEXT.emergencyPage.primaryEmergencyDesc, lang)}
            </p>
          </div>

          <a
            href="tel:112"
            className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl bg-[#2E6B56] px-7 py-3.5 text-base font-semibold text-[#FCFAFF] whitespace-nowrap shrink-0 shadow-xs transition-colors hover:bg-[#245645]"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            <span>{t(UI_TEXT.emergencyPage.call112, lang)}</span>
          </a>
        </div>
      </div>

      {/* Other Verified Kazakhstan Services */}
      <div className="mb-8">
        <h2 className="mb-4 font-display text-xl font-semibold text-[#302B39]">
          {t(UI_TEXT.emergencyPage.otherServicesTitle, lang)}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {UI_TEXT.emergencyPage.otherServices.map((srv) => (
            <div
              key={srv.number}
              className="flex flex-col justify-between rounded-3xl border border-[#A995CE]/25 bg-white p-6"
            >
              <div>
                <p className="font-display text-3xl font-semibold text-[#584182] tabular-nums">
                  {srv.number}
                </p>
                <h3 className="mt-2 text-sm font-semibold leading-snug text-[#302B39]">
                  {t(srv.title, lang)}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5F586C] sm:text-sm">
                  {t(srv.desc, lang)}
                </p>
              </div>
              <a
                href={`tel:${srv.number}`}
                className="mt-5 inline-flex min-h-[42px] items-center justify-center gap-2 self-start rounded-xl border border-[#A995CE]/40 bg-[#FCFAFF] px-4 py-2 text-sm font-semibold text-[#302B39] transition-colors hover:bg-[#E9E1F4]"
              >
                <Phone className="h-4 w-4 text-[#6D5499]" aria-hidden="true" />
                <span className="tabular-nums">{srv.number}</span>
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Immediate Calming 4-4-4 Breathing Tool */}
      <div className="rounded-3xl border border-[#A995CE]/25 bg-white p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="max-w-lg">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#584182]">
              <Wind className="h-4 w-4" aria-hidden="true" />
              <span>4 · 4 · 4</span>
            </div>
            <h2 className="mt-2 font-display text-lg font-semibold text-[#302B39]">
              {t(UI_TEXT.emergencyPage.breathingTitle, lang)}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#5F586C]">
              {t(UI_TEXT.emergencyPage.breathingDesc, lang)}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setBreathingActive((prev) => !prev);
              setPhase('inhale');
              setSecondsLeft(4);
            }}
            className="inline-flex min-h-[44px] items-center justify-center rounded-2xl bg-[#6D5499] px-5 py-2.5 text-sm font-semibold text-[#FCFAFF] whitespace-nowrap shrink-0 transition-colors hover:bg-[#584182]"
          >
            {breathingActive
              ? t(UI_TEXT.emergencyPage.breathingStop, lang)
              : t(UI_TEXT.emergencyPage.breathingStart, lang)}
          </button>
        </div>

        {breathingActive && (
          <div className="mt-6 flex flex-col items-center justify-center rounded-2xl bg-[#F4EFFB]/70 py-8 text-center">
            <div
              className={`flex h-28 w-28 items-center justify-center rounded-full border-4 border-[#A995CE] bg-white transition-transform duration-700 ${
                phase === 'inhale'
                  ? 'scale-110'
                  : phase === 'hold'
                  ? 'scale-110 border-[#2E6B56]'
                  : 'scale-95'
              }`}
            >
              <span className="font-display text-3xl font-semibold text-[#302B39] tabular-nums">
                {secondsLeft}
              </span>
            </div>
            <p className="mt-4 text-sm font-semibold text-[#302B39]">{phaseLabel}</p>
          </div>
        )}
      </div>
    </section>
  );
}
