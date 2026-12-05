import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Info, RotateCcw, Send, UserCheck } from 'lucide-react';
import { ChatMessage, Lang, PageId } from '../types';
import { UI_TEXT, t } from '../data/translations';

interface SupportChatPageProps {
  lang: Lang;
  initialPrompt?: string;
  onConsumeInitialPrompt: () => void;
  onNavigate: (page: PageId) => void;
}

function getTimeString(): string {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function buildDemoReply(input: string, lang: Lang): Omit<ChatMessage, 'id' | 'sender' | 'timestamp'> {
  const lower = input.toLowerCase();

  const crisisKeywords = ['өзіме қол', 'өлгім', 'өмір сүргім', 'суицид', 'покончить', 'умереть', 'не хочу жить', 'өлім'];
  if (crisisKeywords.some((kw) => lower.includes(kw))) {
    return {
      text:
        lang === 'kk'
          ? 'Сізге қазір өте ауыр тиіп тұрғанын түсінемін. Бұл демонстрациялық чат шұғыл көмек бере алмайды — өтінемін, дәл қазір Қазақстандағы 112 нөміріне қоңырау шалыңыз немесе жаныңыздағы сенетін адаммен хабарласыңыз.'
          : 'Я слышу, как вам сейчас тяжело. Этот демонстрационный чат не может оказать экстренную помощь — пожалуйста, позвоните прямо сейчас по номеру 112 в Казахстане или обратитесь к близкому человеку рядом.',
      suggestedPage: {
        page: 'emergency',
        label: { kk: '112 шұғыл көмек бетін ашу', ru: 'Открыть страницу экстренной помощи 112' },
      },
    };
  }

  const anxietyKeywords = ['мазасыз', 'үрей', 'қорқыныш', 'қобалжу', 'алаңда', 'тревог', 'паник', 'страх', 'волнуюсь', 'переживаю'];
  if (anxietyKeywords.some((kw) => lower.includes(kw))) {
    return {
      text:
        lang === 'kk'
          ? 'Мазасыздық күшейгенде денеміз де, ойымыз да ширыға түседі. Бұл сезімді бөліскеніңіз өте дұрыс. Дәл қазір иығыңызды босатып, баяу тыныс алып көріңізші. Қаласаңыз, мазасыздық деңгейін байқайтын қысқаша өзін-өзі бағалау тестінен өтіңіз.'
          : 'Когда накрывает тревога, тело и мысли находятся в сильном напряжении. Хорошо, что вы решили об этом написать. Попробуйте сейчас опустить плечи и сделать плавный выдох. При желании вы можете пройти короткий тест на уровень тревожности.',
      suggestedPage: {
        page: 'tests',
        label: { kk: 'Тестті бастау', ru: 'Начать тест' },
      },
    };
  }

  const lonelyKeywords = ['жалғыз', 'ешкім', 'оқшау', 'одинок', 'никому', 'один', 'одна'];
  if (lonelyKeywords.some((kw) => lower.includes(kw))) {
    return {
      text:
        lang === 'kk'
          ? 'Жалғыздық сезімі жаныңызда ешкім жоқтай ауыр әсер қалдырады, алайда бұл күймен жалғыз қалу міндетті емес. Ойыңызды осында жаза беріңіз немесе жалғыздықты еңсеруге арналған мақаланы оқып көріңіз.'
          : 'Чувство одиночества может быть очень тяжёлым, даже когда вокруг есть люди. Вы можете продолжать делиться мыслями здесь или почитать материал о том, как бережно проживать это состояние.',
      suggestedPage: {
        page: 'blog',
        label: { kk: 'Мақаланы оқу', ru: 'Читать статью' },
      },
    };
  }

  const tiredKeywords = ['шаршад', 'күшім', 'күйзел', 'ұйқы', 'устал', 'выгор', 'сил нет', 'истощ'];
  if (tiredKeywords.some((kw) => lower.includes(kw))) {
    return {
      text:
        lang === 'kk'
          ? 'Ұзақ уақыт жиналған шаршау кезінде өзіңізге тым қатал талап қоймау маңызды. Бүгін ішкі күйіңізді сәл де болса жеңілдететін бір шағын қадам қандай болар еді? Көңіл күйді бақылау бөліміне жазба қалдыру да пайдалы.'
          : 'При накопленной усталости особенно важно не требовать от себя невозможного. Какой один совсем небольшой шаг сегодня поможет вам немного выдохнуть? Вы также можете отметить своё состояние в трекере настроения.',
      suggestedPage: {
        page: 'mood',
        label: { kk: 'Көңіл күйді бақылау', ru: 'Открыть трекер настроения' },
      },
    };
  }

  return {
    text:
      lang === 'kk'
        ? 'Ойыңызбен бөліскеніңізге рақмет. Дәл осы сәтте сіз үшін ең маңызды немесе ең ауыр тиіп тұрған жайт қандай? Ойыңызды еркін жаза беріңіз — кейде іштегіні сөзбен жеткізудің өзі біраз жеңілдік береді.'
        : 'Спасибо, что поделились этим. Что прямо сейчас кажется вам самым важным или самым непростым в этой ситуации? Вы можете писать в своём темпе — иногда даже спокойное формулирование мыслей приносит облегчение.',
  };
}

export function SupportChatPage({
  lang,
  initialPrompt,
  onConsumeInitialPrompt,
  onNavigate,
}: SupportChatPageProps) {
  const [nickname, setNickname] = useState<string>('');
  const [isAnonymous, setIsAnonymous] = useState<boolean>(true);
  const [inputValue, setInputValue] = useState<string>('');
  const [isResponding, setIsResponding] = useState<boolean>(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      sender: 'guide',
      text: t(UI_TEXT.supportPage.welcomeMessage, lang),
      timestamp: getTimeString(),
    },
  ]);

  const scrollAnchorRef = useRef<HTMLDivElement>(null);

  // Sync welcome message language if only welcome exists
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'welcome') {
        return [{ ...prev[0], text: t(UI_TEXT.supportPage.welcomeMessage, lang) }];
      }
      return prev;
    });
  }, [lang]);

  useEffect(() => {
    if (initialPrompt) {
      setInputValue(initialPrompt);
      onConsumeInitialPrompt();
    }
  }, [initialPrompt, onConsumeInitialPrompt]);

  useEffect(() => {
    scrollAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages, isResponding]);

  const displayName =
    isAnonymous || !nickname.trim() ? t(UI_TEXT.supportPage.anonymousName, lang) : nickname.trim();

  const handleSend = (textOverride?: string) => {
    const content = (textOverride ?? inputValue).trim();
    if (!content || isResponding) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: content,
      timestamp: getTimeString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textOverride) {
      setInputValue('');
    }
    setIsResponding(true);

    setTimeout(() => {
      const reply = buildDemoReply(content, lang);
      const guideMsg: ChatMessage = {
        id: `g-${Date.now()}`,
        sender: 'guide',
        text: reply.text,
        timestamp: getTimeString(),
        suggestedPage: reply.suggestedPage,
      };
      setMessages((prev) => [...prev, guideMsg]);
      setIsResponding(false);
    }, 650);
  };

  const handleReset = () => {
    setIsResponding(false);
    setMessages([
      {
        id: 'welcome',
        sender: 'guide',
        text: t(UI_TEXT.supportPage.welcomeMessage, lang),
        timestamp: getTimeString(),
      },
    ]);
  };

  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-semibold text-[#302B39] sm:text-3xl">
          {t(UI_TEXT.supportPage.title, lang)}
        </h1>
      </div>

      {/* Explicit Demo Disclaimer Banner */}
      <div className="mb-6 rounded-2xl border border-[#C5E0D3] bg-[#E7F3ED] p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#2E6B56]" aria-hidden="true" />
          <div>
            <p className="text-sm font-semibold text-[#2E6B56]">
              {t(UI_TEXT.supportPage.demoNoticeTitle, lang)}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#302B39]/90 sm:text-sm">
              {t(UI_TEXT.supportPage.demoNoticeBody, lang)}
            </p>
          </div>
        </div>
      </div>

      {/* Identity / Anonymity Bar */}
      <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-[#A995CE]/25 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center">
          <label htmlFor="chat-nickname" className="text-xs font-semibold text-[#5F586C] whitespace-nowrap">
            {t(UI_TEXT.supportPage.nicknameLabel, lang)}
          </label>
          <input
            id="chat-nickname"
            type="text"
            value={isAnonymous ? '' : nickname}
            disabled={isAnonymous}
            onChange={(e) => setNickname(e.target.value)}
            placeholder={t(UI_TEXT.supportPage.nicknamePlaceholder, lang)}
            className="min-h-[40px] flex-1 rounded-xl border border-[#A995CE]/30 bg-[#FCFAFF] px-3 py-1.5 text-sm text-[#302B39] placeholder:text-[#5F586C]/60 disabled:opacity-60"
          />
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsAnonymous((prev) => !prev)}
            aria-pressed={isAnonymous}
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
              isAnonymous
                ? 'border-[#6D5499] bg-[#E9E1F4] text-[#302B39]'
                : 'border-[#A995CE]/30 bg-[#FCFAFF] text-[#5F586C] hover:text-[#302B39]'
            }`}
          >
            <UserCheck className="h-4 w-4" aria-hidden="true" />
            <span>{t(UI_TEXT.supportPage.stayAnonymous, lang)}</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#A995CE]/30 bg-[#FCFAFF] px-3 py-2 text-xs font-semibold text-[#5F586C] whitespace-nowrap transition-colors hover:bg-[#F4EFFB] hover:text-[#302B39]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t(UI_TEXT.supportPage.clearChat, lang)}</span>
          </button>
        </div>
      </div>

      {/* Chat Surface */}
      <div className="overflow-hidden rounded-3xl border border-[#A995CE]/25 bg-white shadow-xs">
        <div className="flex items-center justify-between border-b border-[#A995CE]/15 bg-[#F4EFFB]/60 px-5 py-3">
          <div className="text-xs font-medium text-[#5F586C]">
            <span>{t(UI_TEXT.supportPage.activeNamePrefix, lang)} </span>
            <span className="font-semibold text-[#302B39]">{displayName}</span>
          </div>
          <span className="text-xs font-medium text-[#584182]">
            {lang === 'kk' ? 'Демонстрациялық режим' : 'Демонстрационный режим'}
          </span>
        </div>

        {/* Message List */}
        <div className="h-[360px] space-y-4 overflow-y-auto p-5 sm:h-[400px]">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed sm:max-w-[75%] ${
                    isUser
                      ? 'bg-[#6D5499] text-[#FCFAFF]'
                      : 'border border-[#A995CE]/20 bg-[#F4EFFB] text-[#302B39]'
                  }`}
                >
                  <p>{msg.text}</p>
                  {msg.suggestedPage && (
                    <button
                      type="button"
                      onClick={() => onNavigate(msg.suggestedPage!.page)}
                      className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-[#FCFAFF] px-3 py-1.5 text-xs font-semibold text-[#584182] transition-colors hover:bg-[#E9E1F4]"
                    >
                      <span>{t(msg.suggestedPage.label, lang)}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
                <span className="mt-1 px-1 text-[11px] text-[#5F586C] tabular-nums">
                  {isUser ? displayName : t(UI_TEXT.brand, lang)} · {msg.timestamp}
                </span>
              </div>
            );
          })}

          {isResponding && (
            <div className="flex items-start">
              <div className="rounded-2xl border border-[#A995CE]/20 bg-[#F4EFFB] px-4 py-3 text-xs font-medium text-[#5F586C]">
                {t(UI_TEXT.supportPage.typing, lang)}
              </div>
            </div>
          )}
          <div ref={scrollAnchorRef} />
        </div>

        {/* Quick Prompt Starters */}
        <div className="border-t border-[#A995CE]/15 bg-[#FCFAFF] px-5 py-3">
          <p className="mb-2 text-xs text-[#5F586C]">
            {t(UI_TEXT.supportPage.quickPromptsTitle, lang)}
          </p>
          <div className="flex flex-wrap gap-2">
            {UI_TEXT.supportPage.quickPrompts.map((prompt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSend(t(prompt, lang))}
                className="min-h-[34px] rounded-xl border border-[#A995CE]/30 bg-white px-3 py-1.5 text-xs font-medium text-[#302B39] transition-colors hover:bg-[#E9E1F4]/60"
              >
                {t(prompt, lang)}
              </button>
            ))}
          </div>
        </div>

        {/* Composer */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2.5 border-t border-[#A995CE]/20 bg-white p-4"
        >
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={t(UI_TEXT.supportPage.inputPlaceholder, lang)}
            className="min-h-[44px] flex-1 rounded-2xl border border-[#A995CE]/30 bg-[#FCFAFF] px-4 py-2.5 text-sm text-[#302B39] placeholder:text-[#5F586C]/70"
            aria-label={t(UI_TEXT.supportPage.inputPlaceholder, lang)}
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isResponding}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-2xl bg-[#6D5499] px-5 py-2.5 text-sm font-semibold text-[#FCFAFF] whitespace-nowrap shrink-0 transition-colors hover:bg-[#584182] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">{t(UI_TEXT.supportPage.send, lang)}</span>
          </button>
        </form>
      </div>
    </section>
  );
}
