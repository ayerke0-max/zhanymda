import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ClipboardCheck, Info, RotateCcw } from 'lucide-react';
import { Lang, PageId, PsychTest } from '../types';
import { UI_TEXT, t } from '../data/translations';
import { PSYCH_TESTS } from '../data/testsData';

interface TestsPageProps {
  lang: Lang;
  initialTestId?: PsychTest['id'] | null;
  onConsumeInitialTestId: () => void;
  onNavigate: (page: PageId) => void;
}

export function TestsPage({
  lang,
  initialTestId,
  onConsumeInitialTestId,
  onNavigate,
}: TestsPageProps) {
  const [activeTest, setActiveTest] = useState<PsychTest | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    if (initialTestId) {
      const found = PSYCH_TESTS.find((item) => item.id === initialTestId);
      if (found) {
        setActiveTest(found);
        setStepIndex(0);
        setAnswers({});
        setShowResult(false);
      }
      onConsumeInitialTestId();
    }
  }, [initialTestId, onConsumeInitialTestId]);

  const startTest = (test: PsychTest) => {
    setActiveTest(test);
    setStepIndex(0);
    setAnswers({});
    setShowResult(false);
  };

  const handleSelectOption = (questionId: string, score: number) => {
    if (!activeTest) return;
    const updated = { ...answers, [questionId]: score };
    setAnswers(updated);

    if (stepIndex < activeTest.questions.length - 1) {
      setStepIndex((prev) => prev + 1);
    } else {
      setShowResult(true);
    }
  };

  const totalScore = activeTest
    ? activeTest.questions.reduce((sum, q) => sum + (answers[q.id] ?? 0), 0)
    : 0;
  const maxScore = activeTest ? activeTest.questions.length * 3 : 18;
  const matchedBand = activeTest
    ? activeTest.bands.find((b) => totalScore >= b.min && totalScore <= b.max) ?? activeTest.bands[0]
    : null;

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:py-14">
      <div className="mb-6 max-w-2xl">
        <h1 className="font-display text-2xl font-semibold text-[#302B39] sm:text-3xl">
          {t(UI_TEXT.testsPage.title, lang)}
        </h1>
        <p className="mt-2 text-base text-[#5F586C]">{t(UI_TEXT.testsPage.subtitle, lang)}</p>
      </div>

      {/* Non-Diagnostic Disclaimer */}
      <div className="mb-8 rounded-2xl border border-[#C5E0D3] bg-[#E7F3ED] p-4">
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#2E6B56]" aria-hidden="true" />
          <p className="text-xs leading-relaxed text-[#302B39] sm:text-sm">
            {t(UI_TEXT.testsPage.disclaimer, lang)}
          </p>
        </div>
      </div>

      {!activeTest ? (
        <div className="grid gap-6 md:grid-cols-3">
          {PSYCH_TESTS.map((test) => (
            <div
              key={test.id}
              className="flex flex-col justify-between rounded-3xl border border-[#A995CE]/25 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A995CE]"
            >
              <div>
                <div className="mb-4 flex items-center gap-2 text-xs font-medium text-[#5F586C]">
                  <ClipboardCheck className="h-4 w-4 text-[#6D5499]" aria-hidden="true" />
                  <span className="tabular-nums">{t(test.duration, lang)}</span>
                </div>
                <h2 className="font-display text-xl font-semibold text-[#302B39]">
                  {t(test.title, lang)}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5F586C]">
                  {t(test.subtitle, lang)}
                </p>
              </div>

              <button
                type="button"
                onClick={() => startTest(test)}
                className="mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-2xl bg-[#6D5499] px-5 py-2.5 text-sm font-semibold text-[#FCFAFF] transition-colors hover:bg-[#584182]"
              >
                <span>{t(UI_TEXT.testsPage.startTest, lang)}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      ) : !showResult ? (
        <div className="mx-auto max-w-2xl rounded-3xl border border-[#A995CE]/25 bg-white p-6 sm:p-8">
          <div className="mb-6 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setActiveTest(null)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5F586C] hover:text-[#302B39]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{t(UI_TEXT.testsPage.otherTests, lang)}</span>
            </button>
            <span className="text-xs font-semibold text-[#584182] tabular-nums">
              {t(UI_TEXT.testsPage.questionProgress, lang)} {stepIndex + 1} {t(UI_TEXT.testsPage.of, lang)}{' '}
              {activeTest.questions.length}
            </span>
          </div>

          {/* Progress Bar */}
          <div className="mb-6 h-2 w-full overflow-hidden rounded-full bg-[#E9E1F4]">
            <div
              className="h-full rounded-full bg-[#6D5499] transition-all duration-200"
              style={{ width: `${((stepIndex + 1) / activeTest.questions.length) * 100}%` }}
            />
          </div>

          <h2 className="font-display text-xl font-semibold leading-snug text-[#302B39] sm:text-2xl">
            {t(activeTest.questions[stepIndex].text, lang)}
          </h2>

          <div className="mt-6 space-y-3">
            {activeTest.questions[stepIndex].options.map((opt, idx) => {
              const qId = activeTest.questions[stepIndex].id;
              const selected = answers[qId] === opt.score;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectOption(qId, opt.score)}
                  className={`flex min-h-[50px] w-full items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm font-medium transition-all duration-150 ${
                    selected
                      ? 'border-[#6D5499] bg-[#E9E1F4] text-[#302B39]'
                      : 'border-[#A995CE]/25 bg-[#FCFAFF] text-[#302B39] hover:bg-[#F4EFFB]'
                  }`}
                >
                  <span>{t(opt.label, lang)}</span>
                  <ArrowRight className="h-4 w-4 text-[#A995CE]" aria-hidden="true" />
                </button>
              );
            })}
          </div>

          {stepIndex > 0 && (
            <button
              type="button"
              onClick={() => setStepIndex((prev) => prev - 1)}
              className="mt-6 inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#A995CE]/30 px-4 py-2 text-xs font-semibold text-[#5F586C] hover:text-[#302B39]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t(UI_TEXT.testsPage.previous, lang)}</span>
            </button>
          )}
        </div>
      ) : (
        matchedBand && (
          <div className="mx-auto max-w-2xl rounded-3xl border border-[#A995CE]/25 bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#584182]">
              <span>{t(UI_TEXT.testsPage.resultLabel, lang)}</span>
              <span className="tabular-nums">
                {t(UI_TEXT.testsPage.scoreLabel, lang)} {totalScore} / {maxScore}
              </span>
            </div>

            <h2 className="mt-3 font-display text-2xl font-semibold text-[#302B39]">
              {t(matchedBand.title, lang)}
            </h2>

            <p className="mt-3 text-base leading-relaxed text-[#5F586C]">
              {t(matchedBand.summary, lang)}
            </p>

            <div className="mt-6 rounded-2xl bg-[#F4EFFB]/70 p-5">
              <h3 className="text-sm font-semibold text-[#302B39]">
                {t(UI_TEXT.testsPage.recommendationsTitle, lang)}
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#302B39]/90">
                {matchedBand.recommendations[lang].map((rec, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2E6B56]" aria-hidden="true" />
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => startTest(activeTest)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl border border-[#A995CE]/35 bg-[#FCFAFF] px-4 py-2.5 text-sm font-semibold text-[#302B39] hover:bg-[#E9E1F4]/60"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>{t(UI_TEXT.testsPage.restart, lang)}</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTest(null)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl border border-[#A995CE]/35 bg-[#FCFAFF] px-4 py-2.5 text-sm font-semibold text-[#302B39] hover:bg-[#E9E1F4]/60"
              >
                <span>{t(UI_TEXT.testsPage.otherTests, lang)}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('support')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-[#6D5499] px-5 py-2.5 text-sm font-semibold text-[#FCFAFF] hover:bg-[#584182]"
              >
                <span>{t(UI_TEXT.nav.getOnlineSupport, lang)}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl border border-[#A995CE]/35 bg-[#FCFAFF] px-4 py-2.5 text-sm font-semibold text-[#5F586C] hover:bg-[#E9E1F4]/60 hover:text-[#302B39]"
              >
                <span>{t(UI_TEXT.nav.backHome, lang)}</span>
              </button>
            </div>
          </div>
        )
      )}
    </section>
  );
}
