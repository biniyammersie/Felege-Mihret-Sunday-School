import React, { useState } from 'react';
import churchHeroImg from '../assets/church-hero.webp';
import felegeSealImg from '../assets/felege-seal.webp';
import { EthiopianCrossIcon } from './EthiopianCrossIcon';
import { Language, MottoItem, TranslationContent } from '../data/translations';
import { LanguageToggle } from './LanguageToggle';
import { MapPin, Sparkles, X } from 'lucide-react';
import styles from './HeroPanel.module.css';

interface HeroPanelProps {
  t: TranslationContent;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  layout: 'desktop' | 'tablet';
}

export const HeroPanel: React.FC<HeroPanelProps> = ({
  t,
  language,
  onLanguageChange,
  layout,
}) => {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [sealOpen, setSealOpen] = useState(false);
  const [activeMotto, setActiveMotto] = useState<MottoItem | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * -14, y: ny * -10 });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  if (layout === 'tablet') {
    return (
      <header
        className={`relative overflow-hidden rounded-3xl flex flex-col justify-between p-6 sm:p-8 text-white ${styles.tabletHeader}`}
      >
        <img
          src={churchHeroImg}
          alt="St. Michael Church, Woldiya"
          className={`absolute inset-0 h-full w-full object-cover object-center ${styles.slowZoom}`}
        />
        <div className={`absolute inset-0 ${styles.tabletScrim}`} />

        <div className="relative z-10 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={() => setSealOpen((v) => !v)}
              title={t.parishBadgeTitle}
              className="shrink-0 rounded-full p-0.5 ring-2 ring-[#E5B53B]/75 bg-[#2A040B]/70 shadow-lg transition-transform hover:scale-105 cursor-pointer border-0"
            >
              <img
                src={felegeSealImg}
                alt="Felege Mihret Seal"
                className="h-14 w-14 rounded-full object-cover"
              />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <EthiopianCrossIcon className="w-5 h-5" />
                <span className="badge rounded-pill text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F4D06F] bg-black/25 border border-[#E5B53B]/40">
                  1979 E.C. · Woldiya
                </span>
              </div>
              <h1 className={`font-serif text-3xl font-bold tracking-tight text-white mt-1 mb-0 ${styles.titleShadow}`}>
                {t.brandName}
              </h1>
              <p className="text-sm font-semibold text-[#E5B53B] mb-0">
                {t.brandAmharic}
              </p>
            </div>
          </div>

          <LanguageToggle
            language={language}
            onChange={onLanguageChange}
            variant="dark"
          />
        </div>

        {sealOpen && (
          <div
            className={`relative z-20 mt-3 rounded-2xl px-4 py-3 text-xs text-white/90 flex items-center justify-between gap-3 ${styles.parishPopover}`}
          >
            <div className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-[#E5B53B] shrink-0" />
              <div>
                <p className="font-semibold text-[#F6D57A] mb-0">{t.parishBadgeTitle}</p>
                <p className="text-white/80 mb-0">{t.parishBadgeSubtitle}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSealOpen(false)}
              className="btn btn-sm text-white/60 hover:text-white p-1 border-0"
              aria-label="Close parish badge"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <div className="relative z-10 mt-6 flex flex-wrap items-end justify-between gap-3">
          <p className="max-w-md text-sm text-white/90 leading-relaxed mb-0">
            {t.heroSubtitle}
          </p>
          <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#F6D57A]">
            {t.mottoItems.map((item, idx) => (
              <React.Fragment key={item.id}>
                <button
                  type="button"
                  onClick={() =>
                    setActiveMotto((prev) => (prev?.id === item.id ? null : item))
                  }
                  className={`px-2 py-0.5 rounded-full transition-colors cursor-pointer border-0 ${
                    activeMotto?.id === item.id
                      ? 'bg-[#E5B53B] text-[#3D050F]'
                      : 'bg-transparent text-[#F6D57A] hover:bg-white/15'
                  }`}
                >
                  {item.label}
                </button>
                {idx < t.mottoItems.length - 1 && (
                  <span className="text-[#E5B53B]/70">·</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {activeMotto && (
          <div
            className={`relative z-10 mt-2 rounded-xl px-3.5 py-2 text-xs text-white/95 ${styles.parishPopover}`}
          >
            <span className="font-semibold text-[#F6D57A]">{activeMotto.label}: </span>
            {activeMotto.description}
          </div>
        )}
      </header>
    );
  }

  return (
    <aside
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative h-full w-full overflow-hidden flex flex-col justify-between p-10 xl:p-14 text-white select-none"
    >
      <div
        className="absolute -inset-4 transition-transform duration-300 ease-out"
        style={{
          transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0) scale(1.04)`,
        }}
      >
        <img
          src={churchHeroImg}
          alt="St. Michael Church, Woldiya"
          className="h-full w-full object-cover object-center"
        />
      </div>

      <div className={`absolute inset-0 pointer-events-none ${styles.desktopVerticalScrim}`} />
      <div className={`absolute inset-0 pointer-events-none ${styles.desktopHorizontalScrim}`} />

      <div className="relative z-10 max-w-lg">
        <div className="flex items-center gap-3 mb-4">
          <EthiopianCrossIcon className="w-8 h-8 drop-shadow-md" />
          <button
            type="button"
            onClick={() => setSealOpen((prev) => !prev)}
            className={`inline-flex items-center gap-2 rounded-full pl-1 pr-3 py-1 cursor-pointer ${styles.sealButton}`}
          >
            <img
              src={felegeSealImg}
              alt="Felege Mihret Seal"
              className="w-7 h-7 rounded-full object-cover ring-1 ring-[#E5B53B]"
            />
            <span className="text-[11px] font-medium tracking-wide text-[#F7DC88]">
              1979 ዓ.ም · St. Michael
            </span>
          </button>
        </div>

        {sealOpen && (
          <div
            className={`mb-5 rounded-2xl p-4 shadow-2xl flex items-start gap-3.5 max-w-sm ${styles.parishPopover}`}
          >
            <img
              src={felegeSealImg}
              alt="Felege Mihret Sunday School Crest"
              className="w-14 h-14 rounded-full object-cover ring-2 ring-[#E5B53B] shrink-0"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold text-[#F6D57A] uppercase tracking-wider mb-0">
                  {t.parishBadgeTitle}
                </p>
                <button
                  type="button"
                  onClick={() => setSealOpen(false)}
                  className="btn btn-sm p-0 text-white/60 hover:text-white border-0"
                  aria-label="Close heritage card"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-xs text-white/90 mt-1 mb-0 leading-relaxed">
                {t.parishBadgeSubtitle}
              </p>
            </div>
          </div>
        )}

        <h1 className={`font-serif text-5xl xl:text-[3.5rem] font-bold tracking-tight text-white leading-[1.08] mb-0 ${styles.titleShadow}`}>
          {t.brandName}
        </h1>

        <p className={`mt-2.5 mb-0 text-xl xl:text-2xl font-semibold text-[#E5B53B] ${styles.titleShadow}`}>
          {t.brandAmharic}
        </p>

        <div className={`my-5 ${styles.goldDividerBar}`} />

        <p className="text-base xl:text-[17px] text-white/92 leading-relaxed max-w-md mb-0 drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)]">
          {t.heroSubtitle}
        </p>
      </div>

      <div className="relative z-10 flex flex-col gap-3">
        {activeMotto && (
          <div
            className={`max-w-md rounded-xl px-4 py-2.5 text-xs text-white/95 shadow-lg flex items-center gap-2 ${styles.parishPopover}`}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#E5B53B] shrink-0" />
            <span>
              <strong className="text-[#F6D57A]">{activeMotto.label}:</strong>{' '}
              {activeMotto.description}
            </span>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-[0.24em] text-white/90">
          {t.mottoItems.map((item, idx) => {
            const isSelected = activeMotto?.id === item.id;
            return (
              <React.Fragment key={item.id}>
                <button
                  type="button"
                  onClick={() =>
                    setActiveMotto((prev) => (prev?.id === item.id ? null : item))
                  }
                  className={`px-2.5 py-1 rounded-full transition-all duration-200 cursor-pointer border-0 ${
                    isSelected
                      ? 'bg-[#E5B53B] text-[#3D050F] shadow-md'
                      : 'bg-transparent text-white/90 hover:bg-white/15 hover:text-[#F8DC81]'
                  }`}
                >
                  {item.label}
                </button>
                {idx < t.mottoItems.length - 1 && (
                  <span className="text-[#E5B53B]">·</span>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </aside>
  );
};
