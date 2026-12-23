import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  HandHeart,
  MapPin,
  Share2,
  Users,
} from 'lucide-react';
import churchHeroImg from '../assets/church-hero.webp';
import { volunteerData } from '../data/pagesData';
import styles from './PagesShared.module.css';

export const VolunteerPage = ({ theme = 'light' }) => {
  const isDark = theme === 'dark';
  const [statusFilter, setStatusFilter] = useState('All Activities');
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [joinedIds, setJoinedIds] = useState(['church-cleaning']);
  const [toast, setToast] = useState('');

  const filteredActivities = useMemo(() => {
    if (statusFilter === 'All Activities') return volunteerData.activities;
    return volunteerData.activities.filter((a) => a.status === statusFilter);
  }, [statusFilter]);

  const toggleJoin = (id, title) => {
    const already = joinedIds.includes(id);
    setJoinedIds((prev) =>
      already ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setToast(
      already
        ? `Removed registration for ${title}`
        : `Registered as volunteer for ${title}!`
    );
    window.setTimeout(() => setToast(''), 2500);
  };

  if (selectedActivity) {
    const isJoined = joinedIds.includes(selectedActivity.id);
    return (
      <div className="space-y-4">
        <div className={styles.pageHeader}>
          <div>
            <button
              type="button"
              onClick={() => setSelectedActivity(null)}
              className="btn btn-link p-0 text-decoration-none inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A6248] mb-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Volunteer Activities / {selectedActivity.title}
            </button>
            <h1 className="font-serif text-2xl xl:text-3xl font-bold text-[#580917] mb-0">
              {selectedActivity.title}
            </h1>
            <p className="text-xs text-[#6E6259] mb-0">
              {selectedActivity.subtitle} • Organized by{' '}
              {selectedActivity.organizer}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                toggleJoin(selectedActivity.id, selectedActivity.title)
              }
              className={`btn btn-sm rounded-xl px-4 py-2 text-xs inline-flex items-center gap-1.5 ${
                isJoined ? styles.maroonBtn : styles.goldBtn
              }`}
            >
              <HandHeart className="w-3.5 h-3.5" />
              {isJoined ? 'Joined as Volunteer ✓' : 'Join as Volunteer'}
            </button>
            <button
              type="button"
              onClick={() => setToast('Activity link copied!')}
              className={`btn btn-sm rounded-xl px-3 py-2 text-xs inline-flex items-center gap-1.5 ${styles.maroonOutlineBtn}`}
            >
              <Share2 className="w-3.5 h-3.5" />
              Share Activity
            </button>
          </div>
        </div>

        {toast && (
          <div className="alert alert-warning py-2 px-3 rounded-xl text-xs font-semibold mb-0">
            {toast}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-8 space-y-3">
            <div className="rounded-2xl overflow-hidden h-52 border border-[#E6DAC7]">
              <img
                src={churchHeroImg}
                alt={selectedActivity.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className={`p-4 ${styles.surfaceCard}`}>
              <h3 className="text-sm font-bold text-[#580917] mb-2">
                About This Work
              </h3>
              <p className="text-sm text-[#5E5248] leading-relaxed mb-3">
                {selectedActivity.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {selectedActivity.highlights.map((item) => (
                  <span
                    key={item}
                    className="badge rounded-pill bg-[#FDF6E5] border border-[#E5D2AA] text-[#580917] px-3 py-1.5 text-xs"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <div className={`p-4 space-y-2.5 ${styles.surfaceCard}`}>
              <h3 className="text-sm font-bold text-[#580917] mb-1">
                Time & Place
              </h3>
              <p className="text-xs text-[#4B0D18] mb-0 flex items-center gap-2">
                <CalendarDays className="w-4 h-4 text-[#580917]" />
                <span>
                  {selectedActivity.date} • {selectedActivity.ethDate}
                </span>
              </p>
              <p className="text-xs text-[#4B0D18] mb-0 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#580917]" />
                <span>{selectedActivity.location}</span>
              </p>
              <p className="text-xs text-[#4B0D18] mb-0 flex items-center gap-2">
                <Users className="w-4 h-4 text-[#580917]" />
                <span>{selectedActivity.capacity}</span>
              </p>
              <hr className="my-2 border-[#EFE6D5]" />
              <p className="text-xs font-bold text-[#580917] mb-0">
                Active Volunteers ({selectedActivity.volunteersCount + (isJoined ? 1 : 0)}{' '}
                Registered)
              </p>
              <p className="text-[11px] text-[#7A6C5E] mb-0">
                Join Selam and fellow Sunday School volunteers.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <p className={`text-[11px] font-medium mb-0 ${isDark ? 'text-[#D8C7B5]' : 'text-[#7B6B5C]'}`}>
          Volunteer Work / Overview
        </p>
        <h1 className={`font-serif text-2xl xl:text-3xl font-bold mb-0 ${isDark ? 'text-[#F6D57A]' : 'text-[#580917]'}`}>
          Volunteer Work
        </h1>
        <p className={`text-xs mb-0 ${isDark ? 'text-[#D8C7B5]' : 'text-[#6E6259]'}`}>
          Serve, Share, and Build Together — Support community programs and Sunday School activities.
        </p>
      </div>

      {toast && (
        <div className="alert alert-warning py-2 px-3 rounded-xl text-xs font-semibold mb-0">
          {toast}
        </div>
      )}

      {/* Hero Banner */}
      <div className={`p-5 ${styles.maroonBanner}`}>
        <h2 className="font-serif text-2xl font-bold text-white mb-1">
          Volunteer Work
        </h2>
        <p className="text-xs text-white/85 mb-3 max-w-md">
          Serve, Share, and Build Together — Together for a better community.
        </p>
        <button
          type="button"
          onClick={() =>
            toggleJoin(
              volunteerData.activities[0].id,
              volunteerData.activities[0].title
            )
          }
          className={`btn btn-sm rounded-xl px-4 py-1.5 text-xs ${styles.goldBtn}`}
        >
          Register as Volunteer
        </button>
      </div>

      {/* Status Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {['All Activities', 'Ongoing', 'Upcoming', 'Completed'].map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setStatusFilter(tab)}
            className={`btn btn-sm rounded-pill px-3 py-1.5 text-xs ${
              statusFilter === tab ? styles.pillTabActive : styles.pillTab
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Activities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {filteredActivities.map((act) => {
          const isJoined = joinedIds.includes(act.id);
          return (
            <div
              key={act.id}
              onClick={() => setSelectedActivity(act)}
              className={`p-4 flex flex-col justify-between gap-3 cursor-pointer ${styles.interactiveCard}`}
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <h3 className={`font-serif text-base font-bold mb-0 ${isDark ? 'text-[#F6D57A]' : 'text-[#4B0D18]'}`}>
                    {act.title}
                  </h3>
                  <span
                    className={`badge rounded-pill text-[10px] px-2 py-1 shrink-0 ${
                      act.status === 'Ongoing'
                        ? 'bg-emerald-100 text-emerald-800'
                        : act.status === 'Upcoming'
                          ? 'bg-sky-100 text-sky-800'
                          : 'bg-stone-100 text-stone-700'
                    }`}
                  >
                    {act.status}
                  </span>
                </div>
                <p className="text-[11px] font-medium text-[#8C6108] mb-1.5">
                  {act.date} • {act.location}
                </p>
                <p className={`text-xs mb-0 line-clamp-2 ${isDark ? 'text-[#D8C7B5]' : 'text-[#6E6259]'}`}>
                  {act.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#F2E9D8]">
                <span className={`text-xs font-semibold ${isDark ? 'text-[#F6D57A]' : 'text-[#580917]'}`}>
                  View Details →
                </span>
                {isJoined && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Joined
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
