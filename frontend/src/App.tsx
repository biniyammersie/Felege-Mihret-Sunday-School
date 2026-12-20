import React, { useState } from 'react';
import churchHeroImg from './assets/church-hero.webp';
import felegeSealImg from './assets/felege-seal.webp';
import { EthiopianCrossIcon } from './components/EthiopianCrossIcon';
import { HeroPanel } from './components/HeroPanel';
import { LanguageToggle } from './components/LanguageToggle';
import { SignInForm } from './components/SignInForm';
import { Language, translations } from './data/translations';
import styles from './App.module.css';

export const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('en');
  const [mobileSealInfoOpen, setMobileSealInfoOpen] = useState(false);

  const t = translations[language];

  return (
    <main className="min-h-dvh w-full">
      {/* =========================================================
          1. MOBILE LAYOUT (< 768px)
         ========================================================= */}
      <section
        className={`md:hidden relative min-h-dvh flex flex-col justify-between text-white overflow-x-hidden ${styles.mobileShell}`}
      >
        <div className="relative h-[310px] w-full shrink-0 overflow-hidden">
          <img
            src={churchHeroImg}
            alt="St. Michael Church, Woldiya"
            className="h-full w-full object-cover object-top"
          />
          <div className={`absolute inset-0 ${styles.mobileHeroFade}`} />

          <div className="absolute top-4 right-4 z-20">
            <LanguageToggle
              language={language}
              onChange={setLanguage}
              variant="dark"
            />
          </div>

          <div className="absolute inset-x-0 top-10 z-10 flex flex-col items-center">
            <button
              type="button"
              onClick={() => setMobileSealInfoOpen((v) => !v)}
              aria-label="Toggle parish heritage info"
              className={`rounded-full p-0.5 border-0 transition-transform active:scale-95 cursor-pointer ${styles.mobileSealRing}`}
            >
              <img
                src={felegeSealImg}
                alt="Felege Mihret Sunday School Seal"
                className="h-28 w-28 rounded-full object-cover bg-[#180409]"
              />
            </button>

            {mobileSealInfoOpen && (
              <div
                className={`mt-2 mx-5 rounded-xl px-3.5 py-2 text-center text-[11px] shadow-xl ${styles.mobileSealPopover}`}
              >
                <p className="font-semibold text-[#F6D57A] mb-0">
                  {t.parishBadgeTitle}
                </p>
                <p className="text-white/80 mb-0">{t.parishBadgeSubtitle}</p>
              </div>
            )}
          </div>

          <div className="absolute inset-x-0 bottom-3 z-10 px-6 text-center">
            <h1
              className={`font-serif text-[2.15rem] font-bold tracking-tight text-white leading-tight mb-0 ${styles.heroTextShadow}`}
            >
              {t.brandName}
            </h1>
            <p
              className={`mt-1 mb-0 text-[17px] font-semibold text-[#E5B53B] ${styles.heroTextShadow}`}
            >
              {t.brandAmharic}
            </p>
          </div>
        </div>

        <div className="relative z-10 px-8 my-1 flex items-center justify-center gap-3">
          <div className={`flex-1 ${styles.goldRuleLeft}`} />
          <EthiopianCrossIcon className="w-6 h-6 shrink-0" />
          <div className={`flex-1 ${styles.goldRuleRight}`} />
        </div>

        <div className="relative z-10 px-6 pt-3 pb-4 flex-1 flex flex-col justify-center max-w-md w-full mx-auto">
          <SignInForm t={t} variant="mobile" />
        </div>

        <footer
          className={`relative z-10 pt-3 pb-6 px-8 text-center ${styles.ethiopianLattice}`}
        >
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className={`flex-1 ${styles.goldRuleLeft}`} />
            <EthiopianCrossIcon className="w-5 h-5 shrink-0" />
            <div className={`flex-1 ${styles.goldRuleRight}`} />
          </div>
          <p className="font-serif text-sm tracking-wide text-white/95 mb-0">
            {t.mottoJoined}
          </p>
        </footer>
      </section>

      {/* =========================================================
          2. TABLET LAYOUT (768px – 1023px)
         ========================================================= */}
      <section className="hidden md:flex lg:hidden min-h-dvh w-full bg-[#FDF8EE] items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-2xl">
          <HeroPanel
            t={t}
            language={language}
            onLanguageChange={setLanguage}
            layout="tablet"
          />

          <div
            className={`card relative z-20 -mt-5 mx-5 rounded-3xl p-8 ${styles.tabletCard}`}
          >
            <SignInForm t={t} variant="light" />
          </div>

          <p className="mt-6 mb-0 text-center text-xs font-semibold tracking-[0.22em] text-[#580917]/65 uppercase">
            {t.mottoItems.map((m) => m.label).join(' · ')}
          </p>
        </div>
      </section>

      {/* =========================================================
          3. DESKTOP LAYOUT (>= 1024px)
         ========================================================= */}
      <section className="hidden lg:grid lg:grid-cols-[56%_44%] xl:grid-cols-[58%_42%] min-h-dvh w-full bg-[#FDF8EE]">
        <HeroPanel
          t={t}
          language={language}
          onLanguageChange={setLanguage}
          layout="desktop"
        />

        <div className="relative flex flex-col justify-between bg-[#FDF8EE] px-10 xl:px-16 py-8">
          <div className="flex justify-end">
            <LanguageToggle
              language={language}
              onChange={setLanguage}
              variant="light"
            />
          </div>

          <div className="my-auto mx-auto w-full max-w-[400px] py-8">
            <SignInForm t={t} variant="light" />
          </div>

          <div className="text-center text-xs text-[#8A7B6D]">
            <span>{t.parishBadgeTitle}</span>
            <span className="mx-2 text-[#E5B53B]">•</span>
            <span>{t.parishBadgeSubtitle}</span>
          </div>
        </div>
      </section>
    </main>
  );
};

export default App;
