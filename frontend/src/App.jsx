import React, { useEffect, useState } from 'react';
import churchHeroImg from './assets/church-hero.webp';
import felegeSealImg from './assets/felege-seal.webp';
import { EthiopianCrossIcon } from './components/EthiopianCrossIcon';
import { HeroPanel } from './components/HeroPanel';
import { HomeDashboard } from './components/HomeDashboard';
import { LanguageToggle } from './components/LanguageToggle';
import { ParchmentFrame } from './components/ParchmentFrame';
import { SignInForm } from './components/SignInForm';
import { translations } from './data/translations';
import styles from './App.module.css';

const getInitialPage = () => {
  if (typeof window !== 'undefined' && window.location.hash === '#home') {
    return 'home';
  }
  return 'signin';
};

const getInitialTheme = () => {
  if (typeof window !== 'undefined') {
    const stored = window.localStorage.getItem('felege-theme');
    if (stored === 'dark' || stored === 'light') return stored;
  }
  return 'light';
};

export const App = () => {
  const [language, setLanguage] = useState('en');
  const [theme, setTheme] = useState(getInitialTheme);
  const [mobileSealInfoOpen, setMobileSealInfoOpen] = useState(false);
  const [page, setPage] = useState(getInitialPage);
  const [session, setSession] = useState({
    mode: 'student',
    userId: 'FM-0248',
    name: 'Selam',
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('felege-theme', theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  useEffect(() => {
    const onHashChange = () => {
      setPage(window.location.hash === '#home' ? 'home' : 'signin');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleAuthSuccess = (nextSession) => {
    setSession(nextSession);
    setPage('home');
    if (typeof window !== 'undefined') {
      window.location.hash = '#home';
    }
  };

  const handleSignOut = () => {
    setPage('signin');
    if (typeof window !== 'undefined') {
      window.location.hash = '#signin';
    }
  };

  if (page === 'home') {
    return (
      <HomeDashboard
        language={language}
        onLanguageChange={setLanguage}
        session={session}
        onSignOut={handleSignOut}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />
    );
  }

  const t = translations[language];

  return (
    <main className="h-dvh w-full overflow-hidden">
      {/* =========================================================
          1. MOBILE / APP LAYOUT (< 768px) — 100% Viewport Fit
         ========================================================= */}
      <section
        className={`md:hidden relative flex flex-col justify-between text-white ${styles.mobileShell}`}
      >
        <div className={`relative w-full overflow-hidden ${styles.mobileHeroBox}`}>
          <img
            src={churchHeroImg}
            alt="St. Michael Church, Woldiya"
            className="h-full w-full object-cover object-top"
          />
          <div className={`absolute inset-0 ${styles.mobileHeroFade}`} />

          <div className="absolute top-3 right-3.5 z-20">
            <LanguageToggle
              language={language}
              onChange={setLanguage}
              variant="dark"
            />
          </div>

          <div className="absolute inset-x-0 top-5 sm:top-7 z-10 flex flex-col items-center">
            <button
              type="button"
              onClick={() => setMobileSealInfoOpen((v) => !v)}
              aria-label="Toggle parish heritage info"
              className={`rounded-full p-0.5 border-0 transition-transform active:scale-95 cursor-pointer ${styles.mobileSealRing}`}
            >
              <img
                src={felegeSealImg}
                alt="Felege Mihret Sunday School Seal"
                className={`rounded-full object-cover bg-[#180409] ${styles.mobileSealImg}`}
              />
            </button>

            {mobileSealInfoOpen && (
              <div
                className={`mt-1.5 mx-5 rounded-xl px-3.5 py-1.5 text-center text-[11px] shadow-xl ${styles.mobileSealPopover}`}
              >
                <p className="font-semibold text-[#F6D57A] mb-0">
                  {t.parishBadgeTitle}
                </p>
                <p className="text-white/80 mb-0">{t.parishBadgeSubtitle}</p>
              </div>
            )}
          </div>

          <div className="absolute inset-x-0 bottom-2 z-10 px-5 text-center">
            <h1
              className={`font-serif font-bold tracking-tight text-white leading-tight mb-0 ${styles.mobileTitle} ${styles.heroTextShadow}`}
            >
              {t.brandName}
            </h1>
            <p
              className={`mt-0.5 mb-0 font-semibold text-[#E5B53B] ${styles.mobileSubtitle} ${styles.heroTextShadow}`}
            >
              {t.brandAmharic}
            </p>
          </div>
        </div>

        <div className="relative z-10 px-8 my-0.5 shrink-0 flex items-center justify-center gap-3">
          <div className={`flex-1 ${styles.goldRuleLeft}`} />
          <EthiopianCrossIcon className="w-5 h-5 shrink-0" />
          <div className={`flex-1 ${styles.goldRuleRight}`} />
        </div>

        <div className="relative z-10 px-5 py-1.5 flex-1 min-h-0 overflow-y-auto flex flex-col justify-center max-w-md w-full mx-auto">
          <SignInForm
            t={t}
            variant="mobile"
            onAuthSuccess={handleAuthSuccess}
          />
        </div>

        <footer
          className={`relative z-10 shrink-0 pt-1.5 pb-3.5 px-8 text-center ${styles.ethiopianLattice}`}
        >
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className={`flex-1 ${styles.goldRuleLeft}`} />
            <EthiopianCrossIcon className="w-4 h-4 shrink-0" />
            <div className={`flex-1 ${styles.goldRuleRight}`} />
          </div>
          <p className="font-serif text-xs sm:text-sm tracking-wide text-white/95 mb-0">
            {t.mottoJoined}
          </p>
        </footer>
      </section>

      {/* =========================================================
          2. TABLET LAYOUT (768px – 1023px) — 100% Viewport Fit
         ========================================================= */}
      <section className="hidden md:flex lg:hidden h-dvh w-full overflow-hidden bg-[#FDF8EE] items-center justify-center p-5">
        <div className="w-full max-w-2xl max-h-full flex flex-col justify-center">
          <HeroPanel
            t={t}
            language={language}
            onLanguageChange={setLanguage}
            layout="tablet"
          />

          <div
            className={`card relative z-20 -mt-4 mx-5 rounded-3xl p-6 sm:p-7 ${styles.tabletCard}`}
          >
            <SignInForm
              t={t}
              variant="light"
              onAuthSuccess={handleAuthSuccess}
            />
          </div>

          <p className="mt-3.5 mb-0 text-center text-xs font-semibold tracking-[0.22em] text-[#580917]/65 uppercase">
            {t.mottoItems.map((m) => m.label).join(' · ')}
          </p>
        </div>
      </section>

      {/* =========================================================
          3. DESKTOP LAYOUT (>= 1024px) — Manuscript Parchment Split
         ========================================================= */}
      <section className="hidden lg:grid lg:grid-cols-[57%_43%] h-dvh w-full overflow-hidden bg-[#FDF8EE]">
        <HeroPanel
          t={t}
          language={language}
          onLanguageChange={setLanguage}
          layout="desktop"
        />

        <ParchmentFrame>
          <div className="flex justify-end shrink-0 pt-1">
            <LanguageToggle
              language={language}
              onChange={setLanguage}
              variant="light"
            />
          </div>

          <div className="my-auto mx-auto w-full max-w-[395px] py-2">
            <SignInForm
              t={t}
              variant="light"
              onAuthSuccess={handleAuthSuccess}
            />
          </div>

          <div className="text-center text-xs text-[#8A7B6D] shrink-0 pb-1">
            {t.footerParishLine}
          </div>
        </ParchmentFrame>
      </section>
    </main>
  );
};

export default App;
