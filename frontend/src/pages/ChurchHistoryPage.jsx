import React, { useState } from 'react';
import { ArrowLeft, BookOpen, Church, ImagePlus, Star, Users } from 'lucide-react';
import churchHeroImg from '../assets/church-hero.webp';
import churchArchiveImg from '../assets/albumpic/photo_2025-06-10_22-10-10.jpg';
import currentAdministratorImg from '../assets/albumpic/b7561169-4ab3-42bb-a705-5b7bb42ee7fa.webp';
import { churchHistoryData } from '../data/pagesData';
import styles from './PagesShared.module.css';

const iconByCard = {
  administrators: Users,
  formation: Church,
  'flock-archive': BookOpen,
  clergy: Star,
};

export const ChurchHistoryPage = ({ theme = 'light' }) => {
  const isDark = theme === 'dark';
  const [selectedCard, setSelectedCard] = useState(null);
  const [selectedFormerAdmin, setSelectedFormerAdmin] = useState(null);

  if (selectedCard) {
    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => setSelectedCard(null)}
          className={`btn btn-link p-0 text-decoration-none inline-flex items-center gap-1.5 text-xs font-semibold ${isDark ? 'text-[#F6D57A]' : 'text-[#7A6248]'}`}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to St. Michael Church History
        </button>

        <h1 className={`font-serif text-2xl xl:text-3xl font-bold mb-0 ${isDark ? 'text-[#F6D57A]' : 'text-[#580917]'}`}>
          {selectedCard.title}
        </h1>

        {selectedCard.id === 'administrators' ? (
          <div className="space-y-4">
            {selectedFormerAdmin ? (
              <div className={`p-5 ${styles.surfaceCard}`}>
                <button
                  type="button"
                  onClick={() => setSelectedFormerAdmin(null)}
                  className={`btn btn-link p-0 text-decoration-none inline-flex items-center gap-1.5 text-xs font-semibold mb-3 ${isDark ? 'text-[#F6D57A]' : 'text-[#7A6248]'}`}
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Back to Former Administrators
                </button>
                <div className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-5 items-start">
                  <div className="overflow-hidden rounded-2xl border border-[#EAE0CE] bg-[#FDF8EE]">
                    <img
                      src={churchHeroImg}
                      alt={`St. Michael Church archive image for ${selectedFormerAdmin.name}`}
                      className="h-48 w-full object-cover"
                    />
                    <p className="px-3 py-2 text-[10px] text-center text-[#7A6C5E] mb-0">Parish archive image</p>
                  </div>
                  <div>
                    <span className="badge rounded-pill bg-[#FBF2DA] text-[#8C6108] text-xs mb-2">Former Church Administrator</span>
                    <h2 className={`font-serif text-2xl font-bold mb-1 ${isDark ? 'text-[#F6D57A]' : 'text-[#580917]'}`}>{selectedFormerAdmin.name}</h2>
                    <p className={`text-sm font-semibold mb-3 ${isDark ? 'text-[#F6D57A]' : 'text-[#8C6108]'}`}>Served {selectedFormerAdmin.years}</p>
                    <p className={`text-sm leading-relaxed mb-0 ${isDark ? 'text-[#E5DACA]' : 'text-[#5E5248]'}`}>
                      {selectedFormerAdmin.bio || `${selectedFormerAdmin.name} served as an administrator of St. Michael Church during ${selectedFormerAdmin.years}. This profile is part of the parish leadership history.`}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <>
            <div className={`relative isolate min-h-56 sm:min-h-64 overflow-hidden ${styles.maroonBanner}`}>
              <div className="absolute inset-y-2 right-2 w-[38%] overflow-hidden rounded-2xl border border-white/50 bg-[#3D0710] shadow-lg sm:inset-y-3 sm:right-3 sm:w-[34%]">
                <img
                  src={currentAdministratorImg}
                  alt={selectedCard.currentAdmin.name}
                  className="h-full w-full object-cover object-[center_18%]"
                />
              </div>
              <div className="relative z-10 flex min-h-56 sm:min-h-64 items-end p-5 sm:p-8">
                <div className="max-w-[58%] sm:max-w-[56%]">
                  <span className="inline-flex rounded-full border border-[#F6D57A]/50 bg-[#E5B53B] px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-[#3D050F] shadow-sm">
                    Current Administrator
                  </span>
                  <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-bold text-white mb-1 drop-shadow-md">
                    {selectedCard.currentAdmin.name}
                  </h2>
                  <p className="text-sm font-medium text-[#F6D57A] mb-0">
                    In Office Since {selectedCard.currentAdmin.since}
                  </p>
                </div>
              </div>
            </div>

            <div className={`p-4 ${styles.surfaceCard}`}>
              <h3 className={`text-sm font-bold mb-3 ${isDark ? 'text-[#F6D57A]' : 'text-[#580917]'}`}>
                Former Administrators
              </h3>
              <div className="space-y-2">
                {selectedCard.formerAdmins.map((admin) => (
                  <button
                    key={admin.name}
                    type="button"
                    onClick={() => setSelectedFormerAdmin(admin)}
                    className={`w-full text-left rounded-xl border px-3.5 py-2.5 flex items-center justify-between gap-2 hover:border-[#D6BA86] transition-colors ${isDark ? 'bg-[#2A1018] border-[#5B2733]' : 'bg-[#FDF8EE] border-[#EAE0CE]'}`}
                  >
                    <span className={`text-sm font-semibold ${isDark ? 'text-[#F3E8D9]' : 'text-[#4B0D18]'}`}>
                      {admin.name}
                    </span>
                    <span className={`text-xs font-semibold ${isDark ? 'text-[#F6D57A]' : 'text-[#8C6108]'}`}>
                      {admin.years}
                    </span>
                  </button>
                ))}
              </div>
            </div>
              </>
            )}
          </div>
        ) : (
          <div className={`p-5 space-y-3 ${styles.surfaceCard}`}>
            <span className="badge rounded-pill bg-[#FBF2DA] text-[#8C6108] text-xs">
              {selectedCard.badge}
            </span>
            <p className="text-sm text-[#5E5248] leading-relaxed mb-2">
              {selectedCard.summary}
            </p>
            <div className="space-y-4">
              {selectedCard.milestones?.map((m) => (
                <div key={m.year} className={`grid min-h-28 grid-cols-1 sm:grid-cols-[1fr_140px] items-stretch gap-3 rounded-xl border px-2.5 py-0 ${isDark ? 'bg-[#2A1018] border-[#5B2733]' : 'bg-[#FDF8EE] border-[#EAE0CE]'}`}>
                  <div className="flex flex-col justify-center py-2.5">
                    <p className={`text-base font-bold mb-1 ${isDark ? 'text-[#F6D57A]' : 'text-[#580917]'}`}>{m.year}</p>
                    <p className={`text-sm mb-0 ${isDark ? 'text-[#E5DACA]' : 'text-[#5E5248]'}`}>{m.detail}</p>
                  </div>
                  <div className="relative h-32 overflow-hidden rounded-2xl border border-[#EAE0CE] bg-[#F4EBDD]">
                    <img src={currentAdministratorImg} alt={`Sample clergy portrait for ${m.year}; not confirmed as this person`} className="h-full w-full rounded-2xl object-cover object-[center_18%]" />
                    <span className="absolute bottom-2 right-2 rounded-full bg-[#3D050F]/75 px-2.5 py-1 text-[10px] font-semibold text-white">Sample portrait</span>
                  </div>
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
        <p className={`text-[11px] font-medium mb-0 ${isDark ? 'text-[#D8C7B5]' : 'text-[#7B6B5C]'}`}>
          Church History / Main Categories
        </p>
        <h1 className={`font-serif text-2xl xl:text-3xl font-bold mb-0 ${isDark ? 'text-[#F6D57A]' : 'text-[#580917]'}`}>
          St. Michael Church History
        </h1>
      </div>

      {/* Church image hero banner */}
      <div className="relative isolate overflow-hidden min-h-40 sm:min-h-52 p-5 sm:p-7 flex items-center gap-3 rounded-2xl border border-[#E5B53B]/50 bg-white shadow-lg">
        <img
          src={churchHeroImg}
          alt=""
          aria-hidden="true"
          className="absolute inset-y-0 left-0 h-full w-[51%] object-cover"
          style={{ maskImage: 'linear-gradient(to right, black 0%, black 88%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to right, black 0%, black 88%, transparent 100%)' }}
        />
        <img
          src={churchArchiveImg}
          alt=""
          aria-hidden="true"
          className="absolute inset-y-0 right-0 h-full w-[51%] object-cover"
          style={{ maskImage: 'linear-gradient(to right, transparent 0%, black 12%, black 100%)', WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 12%, black 100%)' }}
        />
      </div>

      {/* 4 Iconic Nav Cards */}
      <div>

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
                  <h4 className={`font-serif text-base font-bold mb-1 ${isDark ? 'text-[#F6D57A]' : 'text-[#580917]'}`}>
                    {card.title}
                  </h4>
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
