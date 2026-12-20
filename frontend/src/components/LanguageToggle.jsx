import React from 'react';
import { Globe } from 'lucide-react';
import styles from './LanguageToggle.module.css';

export const LanguageToggle = ({
  language,
  onChange,
  variant = 'light',
}) => {
  const isDark = variant === 'dark';

  if (!isDark) {
    // Matches the uploaded desktop parchment pill: [🌐 EN / አማ]
    return (
      <div
        role="group"
        aria-label="Language selector"
        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 ${styles.toggleGroup} ${styles.lightGroup}`}
      >
        <Globe className="w-3.5 h-3.5 text-[#580917] shrink-0" />
        <button
          type="button"
          onClick={() => onChange('en')}
          aria-pressed={language === 'en'}
          className={`${styles.optionBtn} px-1.5 py-0.5 rounded-full text-xs transition-colors ${
            language === 'en'
              ? 'font-bold text-[#580917]'
              : 'font-medium text-[#580917]/55 hover:text-[#580917]'
          }`}
        >
          EN
        </button>
        <span className="text-xs text-[#C4A876] select-none">/</span>
        <button
          type="button"
          onClick={() => onChange('am')}
          aria-pressed={language === 'am'}
          className={`${styles.optionBtn} px-1.5 py-0.5 rounded-full text-xs transition-colors ${
            language === 'am'
              ? 'font-bold text-[#580917]'
              : 'font-medium text-[#580917]/55 hover:text-[#580917]'
          }`}
        >
          አማ
        </button>
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label="Language selector"
      className={`inline-flex items-center rounded-full p-1 ${styles.toggleGroup} ${styles.darkGroup}`}
    >
      <button
        type="button"
        onClick={() => onChange('en')}
        aria-pressed={language === 'en'}
        className={`${styles.optionBtn} px-3 py-1 rounded-full text-xs font-semibold tracking-wide ${
          language === 'en' ? styles.activeDark : 'text-white/80 hover:text-white'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => onChange('am')}
        aria-pressed={language === 'am'}
        className={`${styles.optionBtn} px-3 py-1 rounded-full text-xs font-semibold ${
          language === 'am' ? styles.activeDark : 'text-white/80 hover:text-white'
        }`}
      >
        አማ
      </button>
    </div>
  );
};
