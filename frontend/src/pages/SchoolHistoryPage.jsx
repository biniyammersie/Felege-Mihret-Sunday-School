import React, { useState } from 'react';
import { ArrowLeft, Eye, HandHeart, Network, Sprout, Users } from 'lucide-react';
import churchHeroImg from '../assets/church-hero.webp';
import felegeSealImg from '../assets/felege-seal.webp';
import { schoolHistoryData } from '../data/pagesData';
import styles from './PagesShared.module.css';

const iconMap = {
  vision: Eye,
  executives: Users,
  formation: Sprout,
  structure: Network,
  outreach: HandHeart,
};

export const SchoolHistoryPage = () => {
  const [selected, setSelected] = useState(null);

  if (selected) {
    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => setSelected(null)}
          className="btn btn-link p-0 text-decoration-none inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A6248]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Sunday School History
        </button>

        <div className={`p-5 ${styles.surfaceCard}`}>
          <p className="text-xs font-bold text-[#8C6108] mb-1">{selected.am}</p>
          <h1 className="font-serif text-2xl font-bold text-[#580917] mb-2">
            {selected.title}
          </h1>
          <p className="text-sm text-[#5E5248] leading-relaxed mb-3">
            {selected.details}
          </p>
          <p className="text-xs text-[#7A6C5E] mb-0">{selected.summary}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <p className="text-[11px] font-medium text-[#7B6B5C] mb-0">
          Sunday School History / Main Categories
        </p>
        <h1 className="font-serif text-2xl xl:text-3xl font-bold text-[#580917] mb-0">
          Sunday School History
        </h1>
        <p className="text-xs text-[#6E6259] mb-0">
          Serving since 1979 E.C. — Vision, Mission, Leadership, and Sunday School Legacy in Woldiya.
        </p>
      </div>

      {/* Hero Banner */}
      <div className={`relative overflow-hidden p-5 flex items-center gap-4 ${styles.maroonBanner}`}>
        <img
          src={churchHeroImg}
          alt="St. Michael Church"
          className="position-absolute top-0 end-0 h-100 w-50 object-cover opacity-35 d-none d-md-block"
        />
        <img
          src={felegeSealImg}
          alt="Felege Mihret Seal"
          className="relative z-10 w-16 h-16 rounded-full ring-2 ring-[#E5B53B] object-cover shrink-0"
        />
        <div className="relative z-10">
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-white mb-1">
            Felege Mihret Sunday School History
          </h2>
          <p className="text-xs font-semibold text-[#E5B53B] mb-0">
            ✦ Serving since 1979 E.C. • Faith • Tradition • Service ✦
          </p>
        </div>
      </div>

      {/* 5 Category Cards */}
      <div>
        <h3 className="text-sm font-bold text-[#580917] mb-2.5">
          Sunday School History Categories
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {schoolHistoryData.cards.map((card, idx) => {
            const Icon = iconMap[card.id] || Eye;
            return (
              <div
                key={card.id}
                onClick={() => setSelected(card)}
                className={`p-4 flex flex-col justify-between gap-3 cursor-pointer ${
                  idx === 1 ? styles.highlightedCard : styles.interactiveCard
                }`}
              >
                <div>
                  <div className="w-11 h-11 rounded-2xl bg-[#FBF2DA] text-[#C8941F] flex items-center justify-center mb-2.5">
                    <Icon className="w-5.5 h-5.5" />
                  </div>
                  <h4 className="font-serif text-sm font-bold text-[#580917] mb-0.5">
                    {card.title}
                  </h4>
                  <p className="text-[11px] font-semibold text-[#8C6108] mb-2">
                    {card.am}
                  </p>
                  <p className="text-xs text-[#6E6259] mb-0 leading-relaxed">
                    {card.summary}
                  </p>
                </div>

                <span
                  className={`btn btn-sm rounded-xl py-1.5 text-[11px] ${
                    idx === 2 ? styles.goldBtn : styles.maroonOutlineBtn
                  }`}
                >
                  {card.cta}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
