import React, { useState } from 'react';
import { Award, CheckCircle2, Globe, LogOut, Mail, MapPin, ShieldCheck } from 'lucide-react';
import felegeSealImg from '../assets/felege-seal.webp';
import { LanguageToggle } from '../components/LanguageToggle';
import styles from './PagesShared.module.css';

export const ProfilePage = ({
  language,
  onLanguageChange,
  session,
  onSignOut,
}) => {
  const isGuest = session?.mode === 'guest';
  const [savedNotice, setSavedNotice] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [choirAlerts, setChoirAlerts] = useState(true);

  return (
    <div className="space-y-4">
      <div>
        <p className="text-[11px] font-medium text-[#7B6B5C] mb-0">
          Profile / Account & Preferences
        </p>
        <h1 className="font-serif text-2xl xl:text-3xl font-bold text-[#580917] mb-0">
          Student Profile
        </h1>
      </div>

      {/* Maroon Student Identity Card */}
      <div className={`p-5 flex flex-wrap items-center justify-between gap-4 ${styles.maroonBanner}`}>
        <div className="flex items-center gap-4">
          <img
            src={felegeSealImg}
            alt="Student profile avatar"
            className="w-16 h-16 rounded-full ring-2 ring-[#E5B53B] object-cover"
          />
          <div>
            <span className="badge rounded-pill bg-[#E5B53B] text-[#3D050F] text-[11px] mb-1">
              {isGuest ? 'Free Visitor Mode' : 'Active Student • Grade 2'}
            </span>
            <h2 className="font-serif text-2xl font-bold text-white mb-0">
              {isGuest ? 'Guest Visitor' : session?.name || 'Selam'}
            </h2>
            <p className="text-xs text-white/80 mb-0">
              {isGuest
                ? 'Public Sunday School Preview'
                : `Student ID: ${session?.userId || 'FM-0248'} • St. Michael Church, Woldiya`}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onSignOut}
          className="btn btn-sm rounded-xl border border-[#E5B53B] text-[#F6D57A] hover:bg-[#E5B53B]/15 px-3.5 py-2 text-xs inline-flex items-center gap-1.5"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Parish & Academic Details */}
        <div className={`p-4 space-y-3 ${styles.surfaceCard}`}>
          <h3 className="text-sm font-bold text-[#580917] mb-1">
            Parish & Academic Info
          </h3>
          <div className="flex items-center gap-2.5 text-xs text-[#4B0D18]">
            <Award className="w-4 h-4 text-[#C8941F]" />
            <span>Current Level: Grade 2 (88% Average)</span>
          </div>
          <div className="flex items-center gap-2.5 text-xs text-[#4B0D18]">
            <MapPin className="w-4 h-4 text-[#C8941F]" />
            <span>Parish: St. Michael Church, Woldiya</span>
          </div>
          <div className="flex items-center gap-2.5 text-xs text-[#4B0D18]">
            <Mail className="w-4 h-4 text-[#C8941F]" />
            <span>Spiritual Father: Abba Melaku</span>
          </div>
          <div className="flex items-center gap-2.5 text-xs text-[#4B0D18]">
            <ShieldCheck className="w-4 h-4 text-[#C8941F]" />
            <span>Attendance Standing: 90% (Eligible for Promotion)</span>
          </div>
        </div>

        {/* Language & Notification Preferences */}
        <div className={`p-4 space-y-3 ${styles.surfaceCard}`}>
          <h3 className="text-sm font-bold text-[#580917] mb-1">
            App Preferences
          </h3>

          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#4B0D18] inline-flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-[#580917]" />
              Language (EN / አማ)
            </span>
            <LanguageToggle
              language={language}
              onChange={onLanguageChange}
              variant="light"
            />
          </div>

          <div className="form-check form-switch">
            <input
              id="pref-lessons"
              type="checkbox"
              checked={emailNotifications}
              onChange={(e) => setEmailNotifications(e.target.checked)}
              className="form-check-input cursor-pointer"
            />
            <label htmlFor="pref-lessons" className="form-check-label text-xs text-[#4B0D18]">
              Lesson & Exam reminders
            </label>
          </div>

          <div className="form-check form-switch">
            <input
              id="pref-choir"
              type="checkbox"
              checked={choirAlerts}
              onChange={(e) => setChoirAlerts(e.target.checked)}
              className="form-check-input cursor-pointer"
            />
            <label htmlFor="pref-choir" className="form-check-label text-xs text-[#4B0D18]">
              Mezmur rehearsal & feast updates
            </label>
          </div>

          <button
            type="button"
            onClick={() => {
              setSavedNotice(true);
              window.setTimeout(() => setSavedNotice(false), 2000);
            }}
            className={`btn btn-sm rounded-xl px-4 py-2 text-xs inline-flex items-center gap-1.5 ${styles.goldBtn}`}
          >
            {savedNotice && <CheckCircle2 className="w-3.5 h-3.5" />}
            {savedNotice ? 'Preferences Saved' : 'Save Preferences'}
          </button>
        </div>
      </div>
    </div>
  );
};
