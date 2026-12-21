import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowLeft, Church, Play, Search } from 'lucide-react';
import { mezmurData } from '../data/pagesData';
import styles from './PagesShared.module.css';

const mezmurHeroImages = Object.entries(
  import.meta.glob('../assets/mezmurphoto/*.{png,jpg,jpeg,webp}', {
    eager: true,
    query: '?url',
    import: 'default',
  })
)
  .sort(([firstPath], [secondPath]) => firstPath.localeCompare(secondPath))
  .map(([, imageUrl]) => imageUrl);

export const MezmurPage = ({ theme = 'light' }) => {
  const isDark = theme === 'dark';
  const [activeCategory, setActiveCategory] = useState(null);
  const [selectedTrackId, setSelectedTrackId] = useState(null);
  const [trackSearch, setTrackSearch] = useState('');
  const [heroImageIndex, setHeroImageIndex] = useState(0);

  useEffect(() => {
    if (mezmurHeroImages.length < 2) return undefined;
    const timer = window.setInterval(() => {
      setHeroImageIndex((index) => (index + 1) % mezmurHeroImages.length);
    }, 15000);
    return () => window.clearInterval(timer);
  }, []);

  const activeCategoryInfo = mezmurData.categories.find((category) => category.id === activeCategory);
  const visibleTracks = mezmurData.tracks.filter((track) => track.category === activeCategory);
  const categoryTracks = activeCategory === 'st-michael'
    ? [
        {
          id: 'mikael-yileyibignal',
          title: 'ሚካኤል ይለይብኛል',
          romanized: 'Mikael Yileyibignal',
          singer: 'ዘማሪ ዲያቆን አቤል መክብብ',
          audioSrc: null,
          audioPageUrl: 'https://mezmurlibrary.com/mezmur/5103',
          lyrics: [
            'ጠብቆ አሳድጎ ከልጅነቴ',
            'አባት እየሆነኝ ሚካኤል አባቴ',
            'ይለይብኛል ሚካኤል ይለይብኛል (፪x)',
            'በክንፉ ሸፍኖ በቤቱ አሳድጎኛል (፪x)',
            '',
            'አዝ፦',
            'አያምርብኝ ብዘነጋው ታሪኬን',
            'ሚካኤል ነው ያስጌጠልኝ ሕይወቴን',
            'አልረሳብኝ እርሱ አትርሳብኝ ያልኩትን',
            'ለካስ ሰምቶኝ ኖሯል የልጅነት ጸሎቴን',
          ],
        },
        { id: 'mar-mikael', title: 'ማር ሚካኤል', romanized: 'Mar Mikael' },
        ...visibleTracks,
      ]
    : visibleTracks;
  const filteredTracks = categoryTracks.filter((track) =>
    `${track.title} ${track.romanized} ${track.singer || ''}`
      .toLocaleLowerCase()
      .includes(trackSearch.trim().toLocaleLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Main Playlist & Categories */}
        <div className="lg:col-span-12 space-y-4">
          {!activeCategory && <>
          {/* Featured Playlist Banner */}
          <div className={`relative min-h-[176px] sm:min-h-[192px] overflow-hidden rounded-2xl p-4 sm:p-5 text-white ${styles.maroonBanner}`}>
            {mezmurHeroImages.length > 0 && (
              <img
                key={mezmurHeroImages[heroImageIndex]}
                src={mezmurHeroImages[heroImageIndex]}
                alt=""
                aria-hidden="true"
                className="position-absolute top-0 start-0 w-100 h-100 object-cover object-[center_45%]"
              />
            )}
            <div
              aria-hidden="true"
              className="position-absolute top-0 start-0 w-100 h-100 bg-gradient-to-r from-[#30050E]/60 via-[#450815]/30 to-[#30050E]/15"
            />
            <div className="relative z-10">
              <h2 className="font-serif text-2xl font-bold text-white mt-1 mb-0.5">
                St. Michael Mezmur
              </h2>
              <p className="text-base font-semibold text-[#E5B53B] mb-1">
                ሚካኤል መዝሙር
              </p>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className={`mb-2 text-sm font-bold ${isDark ? 'text-[#F6D57A]' : 'text-[#580917]'}`}>
              Mezmur Categories
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {mezmurData.categories.map((cat) => {
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => { setActiveCategory(cat.id); setSelectedTrackId(null); }}
                    aria-label={`Open ${cat.title} mezmur collection`}
                    className={`group min-h-[104px] rounded-2xl border p-3 text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D6A52D] hover:bg-[#580917] hover:text-white hover:shadow-[0_10px_24px_rgba(88,9,23,0.24)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A52D] focus-visible:ring-offset-2 ${isDark ? 'border-[#5B2733] bg-[#250B13] text-[#F6ECE0]' : 'border-[#E6DAC7] bg-white text-[#4B0D18]'}`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFF3D2] transition-colors duration-200 group-hover:bg-[#6D1023]">
                        <Church className="h-4 w-4 text-[#580917] transition-colors duration-200 group-hover:text-[#F6D57A]" />
                      </span>
                    </div>
                    <p className="text-xs font-bold mb-0 truncate transition-colors group-hover:text-white">{cat.title}</p>
                    <p
                      className={`mb-0 truncate text-[11px] transition-colors group-hover:text-[#F6D57A] ${isDark ? 'text-[#D9C3B4]' : 'text-[#7A6C5E]'}`}
                    >
                      {cat.am}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
          </>}
          {activeCategory && (
            <div>
              <button type="button" onClick={() => { setActiveCategory(null); setSelectedTrackId(null); }} className={`mb-4 inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold hover:bg-[#580917] hover:text-white ${isDark ? 'border-[#5B2733] bg-[#250B13] text-[#F6D57A]' : 'border-[#E6DAC7] bg-white text-[#580917]'}`}>
                <ArrowLeft className="h-4 w-4" /> All categories
              </button>
              <h2 className={`mb-3 text-xl font-bold ${isDark ? 'text-[#F6D57A]' : 'text-[#580917]'}`}>{activeCategoryInfo?.title} Mezmur</h2>
              <div className="grid grid-cols-1 gap-4">
                <section aria-labelledby="mezmur-list-title" className={`rounded-2xl border p-4 sm:p-5 ${isDark ? 'border-[#5B2733] bg-[#250B13]' : 'border-[#E6DAC7] bg-white'}`}>
                  <h3 id="mezmur-list-title" className={`mb-3 text-sm font-bold ${isDark ? 'text-[#F6D57A]' : 'text-[#580917]'}`}>Mezmur list</h3>
                  <label className={`mb-3 flex items-center gap-2 rounded-xl border px-3 py-2 ${isDark ? 'border-[#5B2733] bg-[#1D0A10] text-[#D9C3B4]' : 'border-[#E6DAC7] bg-[#FFFCF6] text-[#7A6C5E]'}`}>
                    <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <input
                      type="search"
                      value={trackSearch}
                      onChange={(event) => setTrackSearch(event.target.value)}
                      placeholder="Search mezmur..."
                      aria-label="Search mezmur list"
                      className={`w-full bg-transparent text-sm outline-none placeholder:text-[#9B8F82] ${isDark ? 'text-[#F6ECE0]' : 'text-[#4B0D18]'}`}
                    />
                  </label>
                  {categoryTracks.length ? (
                    <div className="space-y-2">
                      {filteredTracks.map((track, index) => (
                        <article key={track.id} className={`overflow-hidden rounded-xl border transition-colors ${isDark ? selectedTrackId === track.id ? 'border-[#E5B53B] bg-[#3D1420]' : 'border-[#5B2733] bg-[#1D0A10]' : selectedTrackId === track.id ? 'border-[#580917] bg-[#FFF8E8]' : 'border-[#F0E8DA] bg-white'}`}>
                          <button type="button" onClick={() => setSelectedTrackId((currentId) => currentId === track.id ? null : track.id)} aria-expanded={selectedTrackId === track.id} className={`flex w-full items-center gap-3 p-3 text-left ${isDark ? 'hover:bg-[#3D1420]' : 'hover:bg-[#FFFCF6]'}`}>
                            <span className="min-w-0 flex-1">
                              <span className="mb-1 block text-[11px] font-bold text-[#9A7B37]">MEZMUR {index + 1}</span>
                              <span className={`block text-sm font-bold ${isDark ? 'text-[#F6ECE0]' : 'text-[#4B0D18]'}`}>{track.title}</span>
                              <span className={`block text-xs ${isDark ? 'text-[#D9C3B4]' : 'text-[#7A6C5E]'}`}>{track.romanized}</span>
                            </span>
                            <span aria-hidden="true" className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-transform ${isDark ? 'border-[#8A6470] text-[#F6D57A]' : 'border-[#E6DAC7] text-[#580917]'} ${selectedTrackId === track.id ? 'rotate-180' : ''}`}>
                              <ArrowDown className="h-4 w-4" />
                            </span>
                          </button>
                          {selectedTrackId === track.id && (
                            <div className={`border-t p-4 sm:p-5 ${isDark ? 'border-[#5B2733] bg-[#250B13]' : 'border-[#E6DAC7] bg-white'}`}>
                              <h4 className={`mb-1 text-xl font-bold ${isDark ? 'text-[#F6D57A]' : 'text-[#580917]'}`}>{track.title}</h4>
                              <p className={`mb-1 text-sm font-semibold ${isDark ? 'text-[#D9C3B4]' : 'text-[#7A6C5E]'}`}>({track.romanized})</p>
                              {track.singer && <p className={`mb-3 text-sm ${isDark ? 'text-[#D9C3B4]' : 'text-[#7A6C5E]'}`}>{track.singer}</p>}
                              {track.audioSrc ? <audio controls className="mb-4 w-full" src={track.audioSrc}>Your browser does not support audio playback.</audio> : track.audioPageUrl ? (
                                <a href={track.audioPageUrl} target="_blank" rel="noreferrer" className="mb-4 inline-flex items-center gap-2 rounded-xl bg-[#580917] px-3 py-2 text-xs font-semibold text-white hover:bg-[#721326]">
                                  <Play className="h-4 w-4" /> Listen to mezmur audio
                                </a>
                              ) : <span className={`mb-4 inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold ${isDark ? 'bg-[#3D2630] text-[#D9C3B4]' : 'bg-[#EEE9E0] text-[#756C60]'}`}>Audio unavailable</span>}
                              <h5 className={`mb-3 text-sm font-bold ${isDark ? 'text-[#F6D57A]' : 'text-[#580917]'}`}>Full lyrics</h5>
                              {track.lyrics?.length ? <div className={`space-y-2 text-base leading-8 ${isDark ? 'text-[#F6ECE0]' : 'text-[#3F302B]'}`}>
                                {track.lyrics.map((line, lyricIndex) => line ? <p key={`${track.id}-lyric-${lyricIndex}`} className="mb-0">{line}</p> : <div key={`${track.id}-space-${lyricIndex}`} className="h-2" />)}
                              </div> : <p className={`mb-0 text-sm ${isDark ? 'text-[#D9C3B4]' : 'text-[#7A6C5E]'}`}>Lyrics for this mezmur have not been added yet.</p>}
                            </div>
                          )}
                        </article>
                      ))}
                      {!filteredTracks.length && <p className={`mb-0 rounded-xl p-3 text-sm ${isDark ? 'bg-[#1D0A10] text-[#D9C3B4]' : 'bg-[#FFFCF6] text-[#7A6C5E]'}`}>No mezmurs match “{trackSearch}”.</p>}
                    </div>
                  ) : <p className={`text-sm ${isDark ? 'text-[#D9C3B4]' : 'text-[#7A6C5E]'}`}>Mezmurs for this category will be added soon.</p>}
                </section>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
