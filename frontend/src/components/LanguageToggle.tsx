import React from 'react';
import { Language } from '../data/translations';
import styles from './LanguageToggle.module.css';

interface LanguageToggleProps {
  language: Language;
  onChange: (lang: Language) => void;
  variant?: 'light' | 'dark';
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({
  language,
  onChange,
  variant = 'light',
}) => {
  const isDark = variant === 'dark';

  return (
    <div
      role="group"
      aria-label="Language selector"
      className={`inline-flex items-center rounded-full p-1 ${styles.toggleGroup} ${
        isDark ? styles.darkGroup : styles.lightGroup
      }`}
    >
      <button
        type="button"
        onClick={() => onChange('en')}
        aria-pressed={language === 'en'}
        className={`${styles.optionBtn} px-3 py-1 rounded-full text-xs font-semibold tracking-wide ${
          language === 'en'
            ? isDark
              ? styles.activeDark
              : styles.activeLight
            : isDark
              ? 'text-white/80 hover:text-white'
              : 'text-[#580917]/75 hover:text-[#580917]'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => onChange('am')}
        aria-pressed={language === 'am'}
        className={`${styles.optionBtn} px-3 py-1 rounded-full text-xs font-semibold ${
          language === 'am'
            ? isDark
              ? styles.activeDark
              : styles.activeLight
            : isDark
              ? 'text-white/80 hover:text-white'
              : 'text-[#580917]/75 hover:text-[#580917]'
        }`}
      >
        አማ
      </button>
    </div>
  );
};
