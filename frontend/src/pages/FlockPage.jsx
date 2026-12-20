import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Download,
  FileText,
  Headphones,
  Search,
  TrendingUp,
  User,
  Users,
} from 'lucide-react';
import churchHeroImg from '../assets/church-hero.webp';
import { flockData } from '../data/pagesData';
import styles from './PagesShared.module.css';

export const FlockPage = () => {
  const [subView, setSubView] = useState('overview'); // 'overview' | 'handouts'
  const [handoutType, setHandoutType] = useState('All');
  const [handoutQuery, setHandoutQuery] = useState('');
  const [toast, setToast] = useState('');

  const filteredHandouts = useMemo(() => {
    const q = handoutQuery.trim().toLowerCase();
    return flockData.handouts.filter((h) => {
      const typeMatch = handoutType === 'All' || h.type === handoutType;
      const queryMatch = !q || h.title.toLowerCase().includes(q);
      return typeMatch && queryMatch;
    });
  }, [handoutType, handoutQuery]);

  const showToast = (msg) => {
    setToast(msg);
    window.setTimeout(() => setToast(''), 2300);
  };

  if (subView === 'handouts') {
    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => setSubView('overview')}
          className="btn btn-link p-0 text-decoration-none inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A6248]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Flock of the Church
        </button>

        <div>
          <h1 className="font-serif text-2xl font-bold text-[#580917] mb-0">
            Teaching Handouts
          </h1>
          <p className="text-xs text-[#6E6259] mb-0">
            Notes and recordings from the spiritual father&apos;s teaching ({flockData.spiritualFather}).
          </p>
        </div>

        {toast && (
          <div className="alert alert-warning py-2 px-3 rounded-xl text-xs font-semibold mb-0">
            {toast}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            {['All', 'PDF', 'Slides', 'Audio'].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setHandoutType(type)}
                className={`btn btn-sm rounded-pill px-3 py-1.5 text-xs ${
                  handoutType === type ? styles.pillTabActive : styles.pillTab
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-[#8E8278] position-absolute top-50 start-0 translate-middle-y ms-3 pointer-events-none" />
            <input
              type="search"
              value={handoutQuery}
              onChange={(e) => setHandoutQuery(e.target.value)}
              placeholder="Search handouts..."
              className="form-control form-control-sm rounded-pill ps-5 text-xs border-[#E4DAC9]"
            />
          </div>
        </div>

        <div className="space-y-2.5">
          {filteredHandouts.map((h) => (
            <div
              key={h.id}
              className={`p-3.5 flex items-center justify-between gap-3 ${styles.surfaceCard}`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#580917]/10 text-[#580917] flex items-center justify-center shrink-0">
                  {h.type === 'Audio' ? (
                    <Headphones className="w-5 h-5" />
                  ) : (
                    <FileText className="w-5 h-5" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#4B0D18] mb-0 truncate">
                    {h.title}
                  </p>
                  <p className="text-xs text-[#7A6C5E] mb-0">{h.meta}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => showToast(`Downloading "${h.title}"...`)}
                className={`btn btn-sm rounded-xl px-3 py-1.5 text-xs inline-flex items-center gap-1.5 shrink-0 ${styles.goldBtn}`}
              >
                <Download className="w-3.5 h-3.5" />
                Download
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <p className="text-[11px] font-medium text-[#7B6B5C] mb-0">
          Flock of the Church / Overview
        </p>
        <h1 className="font-serif text-2xl xl:text-3xl font-bold text-[#580917] mb-0">
          Flock of the Church
        </h1>
        <p className="text-xs text-[#6E6259] mb-0">
          የምእመናን አገልግሎት - Parishioners, Leaders &amp; Teachings
        </p>
      </div>

      {toast && (
        <div className="alert alert-warning py-2 px-3 rounded-xl text-xs font-semibold mb-0">
          {toast}
        </div>
      )}

      {/* Banner */}
      <div className={`relative overflow-hidden p-5 flex flex-wrap items-center justify-between gap-4 ${styles.maroonBanner}`}>
        <img
          src={churchHeroImg}
          alt="St. Michael Church"
          className="position-absolute top-0 end-0 h-100 w-50 object-cover opacity-35 d-none d-md-block"
        />
        <div className="relative z-10">
          <h2 className="font-serif text-2xl font-bold text-white mb-0.5">
            Our Congregation
          </h2>
          <p className="text-sm font-semibold text-[#E5B53B] mb-1">
            የቤተ ክርስቲያን ምእመናን
          </p>
          <p className="text-xs text-white/85 mb-0">
            Serving and Nurturing the Sunday School Community
          </p>
        </div>

        <div className="relative z-10 text-right">
          <p className="text-2xl xl:text-3xl font-bold text-white mb-0">
            {flockData.totalMembers}
          </p>
          <p className="text-xs font-semibold text-[#E5B53B] mb-0">
            Registered Members
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-9 space-y-4">
          {/* 3 Summary Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className={`p-3.5 ${styles.surfaceCard}`}>
              <p className="text-xs text-[#7A6C5E] mb-1 inline-flex items-center gap-1.5">
                <Users className="w-4 h-4 text-[#580917]" />
                Total Congregants
              </p>
              <p className="text-xl font-bold text-[#580917] mb-0">
                {flockData.totalMembers}
              </p>
            </div>
            <div className={`p-3.5 ${styles.surfaceCard}`}>
              <p className="text-xs text-[#7A6C5E] mb-1 inline-flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-[#580917]" />
                Spiritual Teachings
              </p>
              <p className="text-xl font-bold text-[#580917] mb-0">
                {flockData.handoutsCount} Handouts
              </p>
            </div>
            <div className={`p-3.5 ${styles.surfaceCard}`}>
              <p className="text-xs text-[#7A6C5E] mb-1 inline-flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-[#580917]" />
                Church Progress
              </p>
              <p className="text-xl font-bold text-[#580917] mb-0">
                {flockData.progressPercent}%
              </p>
            </div>
          </div>

          {/* 4 Main Categories */}
          <div>
            <h3 className="text-sm font-bold text-[#580917] mb-2">
              Main Categories
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {flockData.categories.map((cat) => (
                <div
                  key={cat.id}
                  onClick={() =>
                    cat.id === 'handouts'
                      ? setSubView('handouts')
                      : showToast(`Opened ${cat.title}`)
                  }
                  className={`p-4 flex flex-col justify-between gap-3 cursor-pointer ${
                    cat.featured ? styles.highlightedCard : styles.interactiveCard
                  }`}
                >
                  <div>
                    <h4 className="font-serif text-base font-bold text-[#580917] mb-0.5">
                      {cat.title}
                    </h4>
                    <p className="text-[11px] font-semibold text-[#8C6108] mb-2">
                      {cat.am}
                    </p>
                    <p className="text-xs text-[#6E6259] mb-0">
                      {cat.description}
                    </p>
                  </div>
                  <span
                    className={`btn btn-sm rounded-xl py-1.5 text-[11px] ${
                      cat.featured ? styles.goldBtn : styles.maroonOutlineBtn
                    }`}
                  >
                    {cat.cta}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Congregation Overview */}
        <div className="lg:col-span-3">
          <div className={`p-4 space-y-3 ${styles.surfaceCard}`}>
            <h3 className="text-sm font-bold text-[#580917] mb-0">
              Congregation Overview
            </h3>
            <img
              src={churchHeroImg}
              alt="St. Michael Church Congregation"
              className="w-full h-28 rounded-xl object-cover"
            />
            <div>
              <p className="text-[11px] text-[#7A6C5E] mb-0 inline-flex items-center gap-1">
                <User className="w-3.5 h-3.5" />
                Spiritual Father
              </p>
              <p className="text-sm font-bold text-[#4B0D18] mb-0">
                {flockData.spiritualFather}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-[#7A6C5E] mb-0">Active Students</p>
              <p className="text-sm font-bold text-[#4B0D18] mb-0">
                {flockData.totalMembers}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSubView('handouts')}
              className={`btn btn-sm w-100 rounded-xl py-2 text-xs ${styles.maroonBtn}`}
            >
              Browse Approved Handouts
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
