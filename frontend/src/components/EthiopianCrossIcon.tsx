import React from 'react';

interface EthiopianCrossIconProps {
  className?: string;
}

/**
 * Ornate Ethiopian processional cross emblem matching the gold crest
 * on both the Felege Mihret desktop and mobile sign-in designs.
 */
export const EthiopianCrossIcon: React.FC<EthiopianCrossIconProps> = ({
  className = 'w-7 h-7',
}) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="goldCrossGrad" x1="12" y1="6" x2="52" y2="58" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F8DC81" />
        <stop offset="50%" stopColor="#E5B53B" />
        <stop offset="100%" stopColor="#B88218" />
      </linearGradient>
    </defs>
    <circle cx="32" cy="6.5" r="2.6" fill="url(#goldCrossGrad)" />
    <circle cx="26.5" cy="11" r="1.8" fill="url(#goldCrossGrad)" />
    <circle cx="37.5" cy="11" r="1.8" fill="url(#goldCrossGrad)" />
    <circle cx="32" cy="57.5" r="2.6" fill="url(#goldCrossGrad)" />
    <circle cx="26.5" cy="53" r="1.8" fill="url(#goldCrossGrad)" />
    <circle cx="37.5" cy="53" r="1.8" fill="url(#goldCrossGrad)" />
    <circle cx="6.5" cy="32" r="2.6" fill="url(#goldCrossGrad)" />
    <circle cx="11" cy="26.5" r="1.8" fill="url(#goldCrossGrad)" />
    <circle cx="11" cy="37.5" r="1.8" fill="url(#goldCrossGrad)" />
    <circle cx="57.5" cy="32" r="2.6" fill="url(#goldCrossGrad)" />
    <circle cx="53" cy="26.5" r="1.8" fill="url(#goldCrossGrad)" />
    <circle cx="53" cy="37.5" r="1.8" fill="url(#goldCrossGrad)" />

    <path
      d="M28 11H36V25H53V39H36V53H28V39H11V25H28V11Z"
      fill="url(#goldCrossGrad)"
      fillOpacity="0.22"
      stroke="url(#goldCrossGrad)"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    <path
      d="M32 14V50M14 32H50"
      stroke="url(#goldCrossGrad)"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
    <path
      d="M32 23L41 32L32 41L23 32L32 23Z"
      fill="#4B0D18"
      stroke="url(#goldCrossGrad)"
      strokeWidth="2.2"
    />
    <circle cx="32" cy="32" r="2.6" fill="url(#goldCrossGrad)" />
  </svg>
);
