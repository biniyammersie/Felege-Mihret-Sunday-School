import React from 'react';
import styles from './ParchmentFrame.module.css';

const LalibelaWatermark = ({ className }) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <g stroke="currentColor" strokeWidth="1.2">
      <rect x="46" y="10" width="28" height="100" rx="3" />
      <rect x="10" y="46" width="100" height="28" rx="3" />
      <path d="M60 4L66 10L60 16L54 10Z" />
      <path d="M60 104L66 110L60 116L54 110Z" />
      <path d="M4 60L10 54L16 60L10 66Z" />
      <path d="M104 60L110 54L116 60L110 66Z" />
      <circle cx="60" cy="60" r="16" />
      <path d="M60 36L84 60L60 84L36 60Z" />
      <path d="M60 20V100M20 60H100" strokeDasharray="3 3" />
      <path d="M32 32L46 46M88 32L74 46M32 88L46 74M88 88L74 74" />
    </g>
  </svg>
);

const CornerFlourish = ({ className }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path
      d="M2 22V6C2 3.8 3.8 2 6 2H22"
      stroke="currentColor"
      strokeWidth="1.3"
    />
    <path
      d="M6 16C6 10.5 10.5 6 16 6"
      stroke="currentColor"
      strokeWidth="1.1"
    />
    <circle cx="6.5" cy="6.5" r="1.6" fill="currentColor" />
  </svg>
);

export const ParchmentFrame = ({ children }) => {
  return (
    <div className={`h-full w-full p-4 xl:p-5 ${styles.parchmentCanvas}`}>
      <div className={styles.outerFrame}>
        {/* Faint Ethiopian Cross Watermarks */}
        <LalibelaWatermark className={styles.watermarkTopRight} />
        <LalibelaWatermark className={styles.watermarkBottomLeft} />

        {/* Corner Flourishes */}
        <CornerFlourish className={styles.cornerTL} />
        <CornerFlourish className={styles.cornerTR} />
        <CornerFlourish className={styles.cornerBL} />
        <CornerFlourish className={styles.cornerBR} />

        {/* Top Center Ornate Cross Crest */}
        <div className={styles.topCrest}>
          <svg width="76" height="24" viewBox="0 0 76 24" fill="none" aria-hidden="true">
            <path d="M2 12H24M52 12H74" stroke="#C4984A" strokeWidth="1.2" />
            <path d="M24 12L29 8L34 12L29 16Z" stroke="#C4984A" strokeWidth="1.1" fill="#FDF6E3" />
            <path d="M42 12L47 8L52 12L47 16Z" stroke="#C4984A" strokeWidth="1.1" fill="#FDF6E3" />
            <path d="M38 2V22M32 9H44" stroke="#C4984A" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="38" cy="12" r="2.2" fill="#C4984A" />
          </svg>
        </div>

        {/* Bottom Center Small Cross Ornament */}
        <div className={styles.bottomCrest}>
          <svg width="56" height="18" viewBox="0 0 56 18" fill="none" aria-hidden="true">
            <path d="M2 9H19M37 9H54" stroke="#C4984A" strokeWidth="1.1" />
            <path d="M28 2V16M23 7H33" stroke="#C4984A" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="20" cy="9" r="1.4" fill="#C4984A" />
            <circle cx="36" cy="9" r="1.4" fill="#C4984A" />
          </svg>
        </div>

        {/* Inner Content Slot */}
        <div className="relative z-10 h-full w-full flex flex-col justify-between px-6 sm:px-9 xl:px-12 py-5 xl:py-6 overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
};
