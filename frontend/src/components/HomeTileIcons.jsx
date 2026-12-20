import React from 'react';

export const MobileTileIllustration = ({ id, className = 'w-11 h-11' }) => {
  switch (id) {
    case 'courses':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M32 10V24M27 15H37" stroke="#580917" strokeWidth="2.8" strokeLinecap="round" />
          <path
            d="M10 26C18 22 26 24 32 29C38 24 46 22 54 26V48C46 44 38 46 32 51C26 46 18 44 10 48V26Z"
            fill="#FFF9EB"
            stroke="#580917"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path d="M32 29V51" stroke="#C8941F" strokeWidth="2.2" />
          <path d="M16 33H26M16 39H25M38 33H48M39 39H48" stroke="#C8941F" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'mezmur':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M10 24H54M10 32H54M10 40H54" stroke="#D5BC8B" strokeWidth="1.4" />
          <path
            d="M22 44C25.5 44 27 40.5 27 36V19C27 15 24 13 21 15C18 17 19 22 23 24C27 26 29 31 27 35"
            stroke="#580917"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <circle cx="38" cy="39" r="4" fill="#580917" />
          <path d="M42 39V20L52 17V34" stroke="#580917" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="48" cy="35" r="4" fill="#C8941F" />
        </svg>
      );
    case 'gallery':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="10" y="14" width="44" height="36" rx="4" fill="#FFF9EB" stroke="#580917" strokeWidth="2.5" />
          <rect x="15" y="19" width="34" height="26" rx="2" fill="#F6E5C0" stroke="#C8941F" strokeWidth="1.5" />
          <path d="M22 44V34L32 25L42 34V44H22Z" fill="#580917" />
          <path d="M32 21V25M30 23H34" stroke="#580917" strokeWidth="2" strokeLinecap="round" />
          <circle cx="23" cy="25" r="3" fill="#E5B53B" />
        </svg>
      );
    case 'volunteer':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="20" r="6" fill="#580917" />
          <path d="M21 44C21 35 26 30 32 30C38 30 43 35 43 44" fill="#580917" />
          <circle cx="17" cy="25" r="4.5" fill="#83182B" />
          <path d="M9 44C9 37 13 33 18 33C20 33 21.5 33.8 22.5 35" fill="#83182B" />
          <circle cx="47" cy="25" r="4.5" fill="#83182B" />
          <path d="M55 44C55 37 51 33 46 33C44 33 42.5 33.8 41.5 35" fill="#83182B" />
        </svg>
      );
    case 'audit':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="16" y="14" width="32" height="40" rx="4" fill="#FFF9EB" stroke="#580917" strokeWidth="2.5" />
          <rect x="25" y="10" width="14" height="7" rx="2" fill="#E5B53B" stroke="#580917" strokeWidth="2" />
          <path d="M22 27L25 30L30 24" stroke="#580917" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M33 27H42" stroke="#580917" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M22 36L25 39L30 33" stroke="#580917" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M33 36H42" stroke="#580917" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M22 45L25 48L30 42" stroke="#C8941F" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M33 45H40" stroke="#580917" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'flock':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M32 9V25M25 15H39" stroke="#580917" strokeWidth="3" strokeLinecap="round" />
          <circle cx="32" cy="31" r="4.5" fill="#580917" />
          <path d="M24 49C24 42 27.5 38 32 38C36.5 38 40 42 40 49" fill="#580917" />
          <circle cx="20" cy="34" r="3.8" fill="#781325" />
          <path d="M13 49C13 43 16 40 20 40" stroke="#781325" strokeWidth="5" strokeLinecap="round" />
          <circle cx="44" cy="34" r="3.8" fill="#781325" />
          <path d="M51 49C51 43 48 40 44 40" stroke="#781325" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 'church-history':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M32 10V17M29 13H35" stroke="#580917" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M24 27C24 21 27.5 17 32 17C36.5 17 40 21 40 27H24Z" fill="#E5B53B" stroke="#580917" strokeWidth="2" />
          <rect x="13" y="33" width="38" height="19" rx="2" fill="#F2D7A0" stroke="#580917" strokeWidth="2.2" />
          <rect x="22" y="27" width="20" height="25" fill="#F6E5C0" stroke="#580917" strokeWidth="2.2" />
          <path d="M29 52V42C29 40.3 30.3 39 32 39C33.7 39 35 40.3 35 42V52" fill="#580917" />
        </svg>
      );
    case 'school-history':
    default:
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M19 14H46C49 14 51 16 51 19C51 22 49 24 46 24H44V46C44 49 42 51 39 51H16C13 51 11 49 11 46C11 43 13 41 16 41H19V14Z"
            fill="#F3D9A4"
            stroke="#580917"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path d="M31 24V38M26 29H36" stroke="#580917" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
  }
};
