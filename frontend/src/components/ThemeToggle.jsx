import React from 'react';
import { Moon, Sun } from 'lucide-react';

export const ThemeToggle = ({ theme, onToggle }) => {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light Mode' : 'Dark Mode'}
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-semibold border transition-all cursor-pointer shrink-0 ${
        isDark
          ? 'bg-[#2A0D16] border-[#E5B53B]/45 text-[#F6D57A] hover:bg-[#3A1320]'
          : 'bg-[#F5EBD6]/90 border-[#DFC9A4] text-[#580917] hover:bg-[#EDE0C6]'
      }`}
    >
      {isDark ? (
        <>
          <Sun className="w-3.5 h-3.5 text-[#F6D57A]" />
          <span className="hidden sm:inline">Light</span>
        </>
      ) : (
        <>
          <Moon className="w-3.5 h-3.5 text-[#580917]" />
          <span className="hidden sm:inline">Dark</span>
        </>
      )}
    </button>
  );
};
