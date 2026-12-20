import React, { useState } from 'react';
import { ArrowLeft, BookOpen, Church, Star, Users } from 'lucide-react';
import churchHeroImg from '../assets/church-hero.webp';
import felegeSealImg from '../assets/felege-seal.webp';
import { churchHistoryData } from '../data/pagesData';
import styles from './PagesShared.module.css';

const iconByCard = {
  administrators: Users,
  formation: Church,
  'flock-archive': BookOpen,
  clergy: Star,
};

export const ChurchHistoryPage = () => {
  const [selectedCard, setSelectedCard] = useState(null);

  if (selectedCard) {
    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => setSelectedCard(null)}
          className="btn btn-link p-0 text-decoration-none inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A6248]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to St. Michael Church History
        </button>

        <h1 className="font-serif text-2xl xl:text-3xl font-bold text-[#580917] mb-0">
          {selectedCard.title}
        </h1>

        {selectedCard.id === 'administrators' ? (
          <div className="space-y-4">
            <div className={`p-5 ${styles.maroonBanner}`}>
              <span className="badge rounded-pill bg-[#E5B53B] text-[#3D050F] text-xs mb-2">
                Current Administrator
              </span>
              <h2 className="font-serif text-2xl font-bold text-white mb-1">
                {selectedCard.currentAdmin.name}
              </h2>
              <p className="text-xs text-[#F6D57A] mb-2">
                In Office Since: {selectedCard.currentAdmin.since} • Education:{' '}
                {selectedCard.currentAdmin.education}
              </p>
              <p className="text-sm text-white/90 mb-0 leading-relaxed max-w-2xl">
                {selectedCard.currentAdmin.bio}
              </p>
            </div>

            <div className={`p-4 ${styles.surfaceCard}`}>
              <h3 className="text-sm font-bold text-[#580917] mb-3">
                Former Administrators
              </h3>
              <div className="space-y-2">
                {selectedCard.formerAdmins.map((admin) => (
                  <div
                    key={admin.name}
                    className="rounded-xl bg-[#FDF8EE] border border-[#EAE0CE] px-3.5 py-2.5 flex items-center justify-between gap-2"
                  >
                    <span className="text-sm font-semibold text-[#4B0D18]">
                      {admin.name}
                    </span>
                    <span className="text-xs font-semibold text-[#8C6108]">
                      {admin.years}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className={`p-5 space-y-3 ${styles.surfaceCard}`}>
            <span className="badge rounded-pill bg-[#FBF2DA] text-[#8C6108] text-xs">
              {selectedCard.badge}
            </span>
            <p className="text-sm text-[#5E5248] leading-relaxed mb-2">
              {selectedCard.summary}
            </p>
            <div className="space-y-2">
              {selectedCard.milestones?.map((m) => (
                <div
                  key={m.year}
                  className="rounded-xl bg-[#FDF8EE] border border-[#EAE0CE] p-3"
                >
                  <p className="text-xs font-bold text-[#580917] mb-0.5">
                    {m.year}
                  </p>
                  <p className="text-xs text-[#5E5248] mb-0">{m.detail}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <p className="text-[11px] font-medium text-[#7B6B5C] mb-0">
          Church History / Main Categories
        </p>
        <h1 className="font-serif text-2xl xl:text-3xl font-bold text-[#580917] mb-0">
          St. Michael Church History
        </h1>
        <p className="text-xs text-[#6E6259] mb-0">
          Our Church • Our History • Our Faith — Exploring the foundational heritage of St. Michael Church, Woldiya.
        </p>
      </div>

      {/* Maroon & Seal Hero Banner */}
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
            Felege Mihret • St. Michael Church History
          </h2>
          <p className="text-xs font-semibold text-[#E5B53B] mb-0">
            ✦ Our Church • Our History • Our Faith ✦
          </p>
        </div>
      </div>

      {/* 4 Iconic Nav Cards */}
      <div>
        <h3 className="text-sm font-bold text-[#580917] mb-2.5">
          Iconic Main Nav Cards
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {churchHistoryData.cards.map((card, idx) => {
            const Icon = iconByCard[card.id] || Church;
            return (
              <div
                key={card.id}
                onClick={() => setSelectedCard(card)}
                className={`p-4 flex flex-col justify-between gap-3 cursor-pointer ${styles.interactiveCard}`}
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#FBF2DA] text-[#C8941F] flex items-center justify-center mb-3">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="font-serif text-base font-bold text-[#580917] mb-1">
                    {card.title}
                  </h4>
                  <span className="inline-block rounded-full bg-[#F5EBDA] px-2.5 py-0.5 text-[11px] font-semibold text-[#7A560B] mb-2">
                    {card.badge}
                  </span>
                  <p className="text-xs text-[#6E6259] mb-0 leading-relaxed">
                    {card.summary}
                  </p>
                </div>
                <span
                  className={`btn btn-sm rounded-xl py-1.5 text-xs ${
                    idx === 1 ? styles.goldBtn : styles.maroonOutlineBtn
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
