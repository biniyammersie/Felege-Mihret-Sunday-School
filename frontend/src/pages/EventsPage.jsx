import React, { useMemo, useState } from 'react';
import { CalendarDays, CheckCircle2, MapPin, Users } from 'lucide-react';
import { eventsData } from '../data/pagesData';
import styles from './PagesShared.module.css';

export const EventsPage = () => {
  const [filter, setFilter] = useState('All');
  const [joinedIds, setJoinedIds] = useState(['ev-1']);

  const categories = ['All', 'Feasts', 'Weekly Classes', 'Choir & Mezmur', 'Academic'];

  const filteredEvents = useMemo(() => {
    if (filter === 'All') return eventsData;
    return eventsData.filter((ev) => ev.category === filter);
  }, [filter]);

  const toggleJoin = (id) => {
    setJoinedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-4">
      <div>
        <p className="text-[11px] font-medium text-[#7B6B5C] mb-0">
          መርሐ ግብር · Parish & Sunday School Events
        </p>
        <h1 className="font-serif text-2xl xl:text-3xl font-bold text-[#580917] mb-0">
          Events & Schedule
        </h1>
      </div>

      {/* Featured Feast Banner */}
      <div className={`p-5 ${styles.maroonBanner}`}>
        <span className="text-[10px] font-bold tracking-widest text-[#E5B53B] uppercase">
          UPCOMING HIGHLIGHT
        </span>
        <h2 className="font-serif text-2xl font-bold text-white mt-1 mb-1">
          Annual Feast of St. Michael & Special Youth Seminar
        </h2>
        <p className="text-xs text-white/85 mb-0">
          This Sunday at 9:00 AM • Main Church Hall • Guest Speaker: Abba Melaku
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`btn btn-sm rounded-pill px-3 py-1.5 text-xs ${
              filter === cat ? styles.pillTabActive : styles.pillTab
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {filteredEvents.map((ev) => {
          const isJoined = joinedIds.includes(ev.id);
          return (
            <div key={ev.id} className={`p-4 flex flex-col justify-between gap-3 ${styles.surfaceCard}`}>
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="badge rounded-pill bg-[#FBF2DA] text-[#8C6108] text-[11px] px-2.5 py-1">
                    {ev.category}
                  </span>
                  <span className="text-[11px] font-semibold text-[#7A6C5E]">
                    {ev.ethiopianDate}
                  </span>
                </div>

                <h3 className="font-serif text-lg font-bold text-[#580917] mb-1">
                  {ev.title}
                </h3>
                <p className="text-xs text-[#5E5248] mb-2.5 leading-relaxed">
                  {ev.description}
                </p>

                <div className="space-y-1 text-xs text-[#6E6259]">
                  <p className="mb-0 flex items-center gap-1.5">
                    <CalendarDays className="w-3.5 h-3.5 text-[#580917]" />
                    <span>{ev.date}</span>
                  </p>
                  <p className="mb-0 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#580917]" />
                    <span>{ev.location}</span>
                  </p>
                  <p className="mb-0 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#580917]" />
                    <span>
                      {ev.speaker} • {ev.attendees + (isJoined ? 1 : 0)} attending
                    </span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => toggleJoin(ev.id)}
                className={`btn btn-sm rounded-xl py-2 text-xs inline-flex items-center justify-center gap-1.5 ${
                  isJoined ? styles.goldBtn : styles.maroonOutlineBtn
                }`}
              >
                {isJoined && <CheckCircle2 className="w-3.5 h-3.5" />}
                {isJoined ? 'Attending (Saved)' : 'Mark Attending'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
