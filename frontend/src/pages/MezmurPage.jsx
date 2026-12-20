import React, { useMemo, useState } from 'react';
import {
  Download,
  Heart,
  Music,
  Pause,
  Play,
  Search,
  Shuffle,
  SkipBack,
  SkipForward,
  Volume2,
} from 'lucide-react';
import { mezmurData } from '../data/pagesData';
import styles from './PagesShared.module.css';

export const MezmurPage = () => {
  const [activeCategory, setActiveCategory] = useState('st-michael');
  const [trackSearch, setTrackSearch] = useState('');
  const [currentTrackId, setCurrentTrackId] = useState('m1');
  const [isPlaying, setIsPlaying] = useState(true);
  const [favorites, setFavorites] = useState(['m1']);
  const [progress, setProgress] = useState(32);
  const [notice, setNotice] = useState('');

  const filteredTracks = useMemo(() => {
    const q = trackSearch.trim().toLowerCase();
    return mezmurData.tracks.filter((track) => {
      const catMatch = q ? true : track.category === activeCategory;
      const queryMatch =
        !q ||
        track.title.toLowerCase().includes(q) ||
        track.romanized.toLowerCase().includes(q);
      return catMatch && queryMatch;
    });
  }, [activeCategory, trackSearch]);

  const currentTrack =
    mezmurData.tracks.find((t) => t.id === currentTrackId) || mezmurData.tracks[0];

  const isFav = favorites.includes(currentTrack.id);

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const stepTrack = (dir) => {
    const idx = mezmurData.tracks.findIndex((t) => t.id === currentTrack.id);
    const nextIdx =
      (idx + dir + mezmurData.tracks.length) % mezmurData.tracks.length;
    setCurrentTrackId(mezmurData.tracks[nextIdx].id);
    setIsPlaying(true);
    setProgress(15);
  };

  const triggerDownload = (title) => {
    setNotice(`Prepared PDF lyrics handout for "${title}"`);
    window.setTimeout(() => setNotice(''), 2500);
  };

  return (
    <div className="space-y-4">
      <div>
        <p className="text-[11px] font-medium text-[#7B6B5C] mb-0">
          መዝሙር · Spiritual songs
        </p>
        <h1 className="font-serif text-2xl xl:text-3xl font-bold text-[#580917] mb-0">
          Mezmur
        </h1>
      </div>

      {notice && (
        <div className="alert alert-warning py-2 px-3 rounded-xl text-xs font-semibold mb-0">
          {notice}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Main Playlist & Categories */}
        <div className="lg:col-span-8 space-y-4">
          {/* Featured Playlist Banner */}
          <div className={`p-5 ${styles.maroonBanner}`}>
            <span className="text-[10px] font-bold tracking-widest text-[#E5B53B] uppercase">
              FEATURED PLAYLIST
            </span>
            <h2 className="font-serif text-2xl font-bold text-white mt-1 mb-0.5">
              St. Michael Mezmur
            </h2>
            <p className="text-base font-semibold text-[#E5B53B] mb-1">
              ሚካኤል መዝሙር
            </p>
            <p className="text-xs text-white/80 mb-3">
              12 Mezmurs Available • St. Michael Sunday School Choir
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setCurrentTrackId('m1');
                  setIsPlaying(true);
                }}
                className={`btn btn-sm rounded-xl px-3.5 py-1.5 text-xs inline-flex items-center gap-1.5 ${styles.goldBtn}`}
              >
                <Play className="w-3.5 h-3.5" />
                Play All
              </button>
              <button
                type="button"
                onClick={() => triggerDownload('St. Michael Mezmur Collection')}
                className="btn btn-sm rounded-xl px-3.5 py-1.5 text-xs border border-white/30 text-white hover:bg-white/10"
              >
                Download Handout
              </button>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-bold text-[#580917] mb-2">
              Mezmur Categories
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {mezmurData.categories.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setActiveCategory(cat.id);
                      setTrackSearch('');
                    }}
                    className={`rounded-2xl p-3 text-left border cursor-pointer transition-all ${
                      active
                        ? 'bg-[#580917] border-[#E5B53B] text-white shadow-md'
                        : 'bg-white border-[#E6DAC7] text-[#4B0D18] hover:border-[#CBB692]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <Music
                        className={`w-4 h-4 ${
                          active ? 'text-[#E5B53B]' : 'text-[#580917]'
                        }`}
                      />
                      <span className="text-[10px] opacity-75">{cat.count}</span>
                    </div>
                    <p className="text-xs font-bold mb-0 truncate">{cat.title}</p>
                    <p
                      className={`text-[11px] mb-0 truncate ${
                        active ? 'text-[#F6D57A]' : 'text-[#7A6C5E]'
                      }`}
                    >
                      {cat.am}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tracklist */}
          <div className={`p-4 ${styles.surfaceCard}`}>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-sm font-bold text-[#580917] mb-0">
                {mezmurData.categories.find((c) => c.id === activeCategory)?.title}{' '}
                • {filteredTracks.length} Tracks
              </h3>
              <div className="relative w-full sm:w-56">
                <Search className="w-3.5 h-3.5 text-[#8E8278] position-absolute top-50 start-0 translate-middle-y ms-3 pointer-events-none" />
                <input
                  type="search"
                  value={trackSearch}
                  onChange={(e) => setTrackSearch(e.target.value)}
                  placeholder="Search tracks..."
                  className="form-control form-control-sm rounded-pill ps-5 text-xs border-[#E4DAC9]"
                />
              </div>
            </div>

            <div className="space-y-2">
              {filteredTracks.map((track) => {
                const selected = track.id === currentTrack.id;
                return (
                  <div
                    key={track.id}
                    onClick={() => {
                      setCurrentTrackId(track.id);
                      setIsPlaying(true);
                    }}
                    className={`rounded-xl p-2.5 border flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                      selected
                        ? 'bg-[#FDF6E5] border-[#E5B53B]'
                        : 'bg-white border-[#EFE7D8] hover:bg-[#FDFBF6]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-[#580917] text-[#E5B53B] flex items-center justify-center shrink-0">
                        <Music className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#4B0D18] mb-0 truncate">
                          {track.title}
                        </p>
                        <p className="text-[11px] text-[#7A6C5E] mb-0 truncate">
                          {selected && isPlaying ? 'Now Playing • ' : ''}
                          {track.romanized}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <span className="text-xs text-[#6E6259]">
                        {track.duration}
                      </span>
                      <span className="w-7 h-7 rounded-full bg-[#580917] text-white flex items-center justify-center">
                        {selected && isPlaying ? (
                          <Pause className="w-3.5 h-3.5" />
                        ) : (
                          <Play className="w-3.5 h-3.5" />
                        )}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Now Playing Card */}
        <div className="lg:col-span-4">
          <div className={`p-4 flex flex-col justify-between gap-3 ${styles.maroonSidePanel}`}>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold tracking-widest text-[#E5B53B] uppercase">
                NOW PLAYING
              </span>
              <button
                type="button"
                onClick={() => toggleFavorite(currentTrack.id)}
                aria-label="Toggle favorite"
                className="bg-transparent border-0 p-1 cursor-pointer"
              >
                <Heart
                  className={`w-4.5 h-4.5 ${
                    isFav ? 'text-[#E5B53B] fill-[#E5B53B]' : 'text-white/70'
                  }`}
                />
              </button>
            </div>

            <div className="rounded-2xl bg-[#2E040C]/80 border border-[#E5B53B]/35 p-4 text-center">
              <div className="w-16 h-16 rounded-full bg-[#E5B53B]/20 border border-[#E5B53B] mx-auto mb-2.5 flex items-center justify-center">
                <Music className="w-7 h-7 text-[#E5B53B]" />
              </div>
              <h3 className="text-lg font-bold text-white mb-0.5">
                {currentTrack.title}
              </h3>
              <p className="text-[11px] text-white/75 mb-0">
                {currentTrack.choir}
              </p>
            </div>

            {/* Scrubber */}
            <div>
              <input
                type="range"
                min="0"
                max="100"
                value={progress}
                onChange={(e) => setProgress(Number(e.target.value))}
                className="w-full accent-[#E5B53B] cursor-pointer"
                aria-label="Playback progress"
              />
              <div className="flex justify-between text-[11px] text-white/75">
                <span>1:24</span>
                <span>{currentTrack.duration}</span>
              </div>
            </div>

            {/* Player Controls */}
            <div className="flex items-center justify-between px-2">
              <button
                type="button"
                onClick={() => stepTrack(2)}
                aria-label="Shuffle"
                className="bg-transparent border-0 text-white/75 hover:text-white cursor-pointer"
              >
                <Shuffle className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => stepTrack(-1)}
                aria-label="Previous"
                className="bg-transparent border-0 text-white hover:text-[#E5B53B] cursor-pointer"
              >
                <SkipBack className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? 'Pause' : 'Play'}
                className="w-11 h-11 rounded-full bg-[#E5B53B] text-[#3D050F] border-0 flex items-center justify-center shadow-lg cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5" />
                ) : (
                  <Play className="w-5 h-5" />
                )}
              </button>
              <button
                type="button"
                onClick={() => stepTrack(1)}
                aria-label="Next"
                className="bg-transparent border-0 text-white hover:text-[#E5B53B] cursor-pointer"
              >
                <SkipForward className="w-5 h-5" />
              </button>
              <Volume2 className="w-4 h-4 text-white/75" />
            </div>

            {/* Lyrics Card */}
            <div className="rounded-2xl bg-[#FFF8EB] text-[#4B0D18] p-3.5 text-center">
              <p className="text-xs font-bold text-[#580917] mb-2">
                Mezmur Handout (Lyrics)
              </p>
              <div className="space-y-1 text-sm font-medium">
                {currentTrack.lyrics.map((line, i) => (
                  <p key={i} className="mb-0">
                    {line}
                  </p>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => triggerDownload(currentTrack.romanized)}
              className={`btn w-100 rounded-xl py-2 text-xs inline-flex items-center justify-center gap-1.5 ${styles.goldBtn}`}
            >
              <Download className="w-4 h-4" />
              Download PDF Handout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
