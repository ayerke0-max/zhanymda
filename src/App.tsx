import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { BlogCategory, Lang, PageId, PsychTest } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { SupportChatPage } from './components/SupportChatPage';
import { MoodTrackerPage } from './components/MoodTrackerPage';
import { TestsPage } from './components/TestsPage';
import { BlogPage } from './components/BlogPage';
import { EmergencyPage } from './components/EmergencyPage';

const VALID_PAGES: PageId[] = ['home', 'support', 'mood', 'tests', 'blog', 'emergency'];

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [lang, setLang] = useState<Lang>('kk');
  const [currentPage, setCurrentPage] = useState<PageId>(() => getPageFromHash());

  // Cross-page deep-link state for seamless action cards
  const [pendingSupportPrompt, setPendingSupportPrompt] = useState<string>('');
  const [pendingTestId, setPendingTestId] = useState<PsychTest['id'] | null>(null);
  const [pendingBlogTarget, setPendingBlogTarget] = useState<{
    articleId?: string | null;
    category?: BlogCategory | null;
  }>({});

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = useCallback((page: PageId) => {
    setCurrentPage(page);
    const nextHash = page === 'home' ? '' : `#${page}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash || window.location.pathname);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenSupportWithPrompt = useCallback(
    (prompt: string) => {
      setPendingSupportPrompt(prompt);
      navigateTo('support');
    },
    [navigateTo]
  );

  const handleOpenTest = useCallback(
    (testId: PsychTest['id']) => {
      setPendingTestId(testId);
      navigateTo('tests');
    },
    [navigateTo]
  );

  const handleOpenBlogArticle = useCallback(
    (articleId: string, category?: BlogCategory) => {
      setPendingBlogTarget({ articleId, category: category ?? null });
      navigateTo('blog');
    },
    [navigateTo]
  );

  const consumeInitialPrompt = useCallback(() => setPendingSupportPrompt(''), []);
  const consumeInitialTestId = useCallback(() => setPendingTestId(null), []);
  const consumeInitialBlogTarget = useCallback(() => setPendingBlogTarget({}), []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#FCFAFF] text-[#302B39]">
        <Navbar
          currentPage={currentPage}
          lang={lang}
          onNavigate={navigateTo}
          onLangChange={setLang}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              {currentPage === 'home' && (
                <HomePage
                  lang={lang}
                  onNavigate={navigateTo}
                  onOpenSupportWithPrompt={handleOpenSupportWithPrompt}
                  onOpenTest={handleOpenTest}
                  onOpenBlogArticle={handleOpenBlogArticle}
                />
              )}
              {currentPage === 'support' && (
                <SupportChatPage
                  lang={lang}
                  initialPrompt={pendingSupportPrompt}
                  onConsumeInitialPrompt={consumeInitialPrompt}
                  onNavigate={navigateTo}
                />
              )}
              {currentPage === 'mood' && <MoodTrackerPage lang={lang} />}
              {currentPage === 'tests' && (
                <TestsPage
                  lang={lang}
                  initialTestId={pendingTestId}
                  onConsumeInitialTestId={consumeInitialTestId}
                  onNavigate={navigateTo}
                />
              )}
              {currentPage === 'blog' && (
                <BlogPage
                  lang={lang}
                  initialArticleId={pendingBlogTarget.articleId}
                  initialCategory={pendingBlogTarget.category}
                  onConsumeInitialBlogTarget={consumeInitialBlogTarget}
                  onNavigate={navigateTo}
                />
              )}
              {currentPage === 'emergency' && <EmergencyPage lang={lang} />}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer lang={lang} onNavigate={navigateTo} onLangChange={setLang} />
      </div>
    </MotionConfig>
  );
}
