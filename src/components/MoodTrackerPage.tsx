import { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Sparkles, Trash2 } from 'lucide-react';
import { Lang, MoodEntry, MoodValue } from '../types';
import { UI_TEXT, t } from '../data/translations';

interface MoodTrackerPageProps {
  lang: Lang;
}

const STORAGE_KEY = 'janymda_mood_tracker_v1';

function buildSampleWeek(lang: Lang): MoodEntry[] {
  const dayNames =
    lang === 'kk'
      ? ['Дс', 'Сс', 'Ср', 'Бс', 'Жм', 'Сб', 'Жс']
      : ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

  const sampleMoods: MoodValue[] = [3, 2, 3, 4, 3, 4, 5];
  const sampleNotes =
    lang === 'kk'
      ? [
          'Апта сәл қарбалас басталды.',
          'Кешке қарай мазасыздық байқалды, бірақ таза ауада серуендеу көмектесті.',
          'Бүгін сабырлы әрі тыныш күн болды.',
          'Досыммен сөйлескеннен кейін көңілім сергіп қалды.',
          'Апта соңына қарай аздап шаршау сезілді.',
          'Ұйқым жақсы қанды, сүйікті кітабымды оқыдым.',
          'Жақындарыммен уақыт өткізіп, іштей тыныштық сезіндім.',
        ]
      : [
          'Неделя началась немного суетливо.',
          'Вечером ощущалась тревога, помогла прогулка.',
          'Спокойный ровный день.',
          'После разговора с другом стало теплее на душе.',
          'К концу недели накопилась усталость.',
          'Выспался(ась) и почитал(а) книгу.',
          'Провели время с близкими, чувствую внутренний покой.',
        ];

  const today = new Date();
  return sampleMoods.map((mood, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - (6 - i));
    const iso = d.toISOString().slice(0, 10);
    const dayIdx = (d.getDay() + 6) % 7;
    return {
      id: `demo-${iso}-${i}`,
      dateISO: iso,
      dayLabel: dayNames[dayIdx],
      mood,
      note: sampleNotes[i],
      createdAt: d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  });
}

export function MoodTrackerPage({ lang }: MoodTrackerPageProps) {
  const [selectedMood, setSelectedMood] = useState<MoodValue>(4);
  const [note, setNote] = useState('');
  const [justSaved, setJustSaved] = useState(false);
  const [entries, setEntries] = useState<MoodEntry[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read issues
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage quota issues
    }
  }, [entries]);

  useEffect(() => {
    const kkDays = ['Дс', 'Сс', 'Ср', 'Бс', 'Жм', 'Сб', 'Жс'];
    const ruDays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
    const demoWeek = buildSampleWeek(lang);

    setEntries((prev) => {
      if (prev.length === 0) return prev;
      return prev.map((entry) => {
        if (entry.id.startsWith('demo-')) {
          const idx = Number(entry.id.split('-').pop());
          if (!Number.isNaN(idx) && demoWeek[idx]) {
            return {
              ...entry,
              dayLabel: demoWeek[idx].dayLabel,
              note: demoWeek[idx].note,
            };
          }
        }
        const fromIdx = (lang === 'kk' ? ruDays : kkDays).indexOf(entry.dayLabel);
        if (fromIdx !== -1) {
          return { ...entry, dayLabel: (lang === 'kk' ? kkDays : ruDays)[fromIdx] };
        }
        return entry;
      });
    });
  }, [lang]);

  const handleSave = () => {
    const now = new Date();
    const dayNames =
      lang === 'kk'
        ? ['Дс', 'Сс', 'Ср', 'Бс', 'Жм', 'Сб', 'Жс']
        : ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
    const dayIdx = (now.getDay() + 6) % 7;

    const newEntry: MoodEntry = {
      id: `mood-${Date.now()}`,
      dateISO: now.toISOString().slice(0, 10),
      dayLabel: dayNames[dayIdx],
      mood: selectedMood,
      note: note.trim(),
      createdAt: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setEntries((prev) => [...prev, newEntry]);
    setNote('');
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 2500);
  };

  const handleLoadDemo = () => {
    setEntries(buildSampleWeek(lang));
  };

  const handleClearAll = () => {
    setEntries([]);
  };

  const recentSeven = entries.slice(-7);
  const moodOptionMap = new Map(UI_TEXT.moodPage.moods.map((m) => [m.value, m]));

  // Build SVG polyline points for weekly visualization
  const chartWidth = 560;
  const chartHeight = 160;
  const paddingX = 36;
  const paddingY = 24;

  const points = recentSeven.map((entry, idx) => {
    const x =
      recentSeven.length === 1
        ? chartWidth / 2
        : paddingX + (idx * (chartWidth - paddingX * 2)) / (recentSeven.length - 1);
    const y =
      chartHeight - paddingY - ((entry.mood - 1) / 4) * (chartHeight - paddingY * 2);
    return { x, y, entry };
  });

  const polylineStr = points.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:py-14">
      <div className="mb-8 max-w-2xl">
        <h1 className="font-display text-2xl font-semibold text-[#302B39] sm:text-3xl">
          {t(UI_TEXT.moodPage.title, lang)}
        </h1>
        <p className="mt-2 text-base text-[#5F586C]">{t(UI_TEXT.moodPage.subtitle, lang)}</p>
        <p className="mt-2 text-xs font-medium text-[#2E6B56]">
          {t(UI_TEXT.moodPage.localNote, lang)}
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Log Today's Mood */}
        <div className="rounded-3xl border border-[#A995CE]/25 bg-white p-6 lg:col-span-5">
          <h2 className="font-display text-lg font-semibold text-[#302B39]">
            {t(UI_TEXT.moodPage.selectMood, lang)}
          </h2>

          <div className="mt-4 grid grid-cols-5 gap-2">
            {UI_TEXT.moodPage.moods.map((m) => {
              const active = selectedMood === m.value;
              return (
                <button
                  key={m.value}
                  type="button"
                  onClick={() => setSelectedMood(m.value)}
                  aria-pressed={active}
                  className={`flex min-h-[76px] flex-col items-center justify-center gap-1.5 rounded-2xl border p-2 text-center transition-all duration-150 ${
                    active
                      ? 'border-[#6D5499] bg-[#E9E1F4] shadow-xs'
                      : 'border-[#A995CE]/20 bg-[#FCFAFF] hover:bg-[#F4EFFB]'
                  }`}
                >
                  <span className="text-2xl leading-none" role="img" aria-hidden="true">
                    {m.emoji}
                  </span>
                  <span className="text-[11px] font-semibold leading-tight text-[#302B39]">
                    {m[lang]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-5">
            <label
              htmlFor="mood-reflection"
              className="mb-2 block text-xs font-semibold text-[#5F586C]"
            >
              {t(UI_TEXT.moodPage.reflectionLabel, lang)}
            </label>
            <textarea
              id="mood-reflection"
              rows={4}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={t(UI_TEXT.moodPage.reflectionPlaceholder, lang)}
              className="w-full rounded-2xl border border-[#A995CE]/30 bg-[#FCFAFF] p-3.5 text-sm text-[#302B39] placeholder:text-[#5F586C]/60"
            />
          </div>

          <button
            type="button"
            onClick={handleSave}
            className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl bg-[#6D5499] px-5 py-3 text-sm font-semibold text-[#FCFAFF] transition-colors hover:bg-[#584182]"
          >
            <span>{t(UI_TEXT.moodPage.saveEntry, lang)}</span>
          </button>

          {justSaved && (
            <div
              role="status"
              className="mt-3 flex items-center gap-2 rounded-xl bg-[#E7F3ED] px-3.5 py-2.5 text-xs font-semibold text-[#2E6B56]"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t(UI_TEXT.moodPage.savedFeedback, lang)}</span>
            </div>
          )}
        </div>

        {/* Right: Weekly Mood Visualization + History */}
        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-3xl border border-[#A995CE]/25 bg-white p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-[#6D5499]" aria-hidden="true" />
                <h2 className="font-display text-lg font-semibold text-[#302B39]">
                  {t(UI_TEXT.moodPage.weeklyTitle, lang)}
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleLoadDemo}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[#A995CE]/35 bg-[#F4EFFB] px-3 py-1.5 text-xs font-semibold text-[#584182] transition-colors hover:bg-[#E9E1F4]"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t(UI_TEXT.moodPage.loadDemo, lang)}</span>
                </button>
                {entries.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClearAll}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[#A995CE]/25 bg-[#FCFAFF] px-3 py-1.5 text-xs font-semibold text-[#5F586C] transition-colors hover:text-[#302B39]"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t(UI_TEXT.moodPage.clearAll, lang)}</span>
                  </button>
                )}
              </div>
            </div>

            {recentSeven.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#A995CE]/40 bg-[#FCFAFF] p-8 text-center">
                <p className="font-display text-base font-semibold text-[#302B39]">
                  {t(UI_TEXT.moodPage.emptyTitle, lang)}
                </p>
                <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#5F586C] sm:text-sm">
                  {t(UI_TEXT.moodPage.emptyText, lang)}
                </p>
              </div>
            ) : (
              <div>
                <div className="w-full overflow-x-auto">
                  <svg
                    viewBox={`0 0 ${chartWidth} ${chartHeight + 28}`}
                    className="h-48 w-full min-w-[360px]"
                    role="img"
                    aria-label={t(UI_TEXT.moodPage.weeklyTitle, lang)}
                  >
                    {/* Horizontal guide lines for 1..5 */}
                    {[1, 2, 3, 4, 5].map((level) => {
                      const y =
                        chartHeight - paddingY - ((level - 1) / 4) * (chartHeight - paddingY * 2);
                      return (
                        <line
                          key={level}
                          x1={paddingX}
                          x2={chartWidth - paddingX}
                          y1={y}
                          y2={y}
                          stroke="#E9E1F4"
                          strokeWidth="1"
                        />
                      );
                    })}

                    {points.length > 1 && (
                      <polyline
                        fill="none"
                        stroke="#A995CE"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        points={polylineStr}
                      />
                    )}

                    {points.map(({ x, y, entry }) => {
                      const moodMeta = moodOptionMap.get(entry.mood);
                      return (
                        <g key={entry.id}>
                          <circle
                            cx={x}
                            cy={y}
                            r="14"
                            fill="#F4EFFB"
                            stroke="#6D5499"
                            strokeWidth="2"
                          />
                          <text
                            x={x}
                            y={y + 5}
                            textAnchor="middle"
                            fontSize="14"
                          >
                            {moodMeta?.emoji ?? '🙂'}
                          </text>
                          <text
                            x={x}
                            y={chartHeight + 14}
                            textAnchor="middle"
                            fontSize="11"
                            fill="#5F586C"
                            fontWeight="600"
                          >
                            {entry.dayLabel}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* Recent Reflections List */}
                <div className="mt-6 border-t border-[#A995CE]/20 pt-5">
                  <h3 className="mb-3 text-xs font-semibold tracking-wide text-[#5F586C]">
                    {t(UI_TEXT.moodPage.historyTitle, lang)}
                  </h3>
                  <div className="space-y-3">
                    {[...entries]
                      .reverse()
                      .slice(0, 5)
                      .map((entry) => {
                        const meta = moodOptionMap.get(entry.mood);
                        return (
                          <div
                            key={entry.id}
                            className="flex items-start gap-3 rounded-2xl border border-[#A995CE]/15 bg-[#FCFAFF] p-3.5"
                          >
                            <span className="text-xl leading-none" aria-hidden="true">
                              {meta?.emoji}
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5F586C]">
                                <span className="font-semibold text-[#302B39]">
                                  {meta ? meta[lang] : ''}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span className="tabular-nums">{entry.dateISO}</span>
                                <span aria-hidden="true">·</span>
                                <span className="tabular-nums">{entry.createdAt}</span>
                              </div>
                              {entry.note && (
                                <p className="mt-1 text-sm leading-relaxed text-[#302B39]">
                                  {entry.note}
                                </p>
                              )}
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
