import React from 'react';
import coursesImg from '../assets/tiles/courses.jpg';
import mezmurImg from '../assets/tiles/mezmur.jpg';
import galleryImg from '../assets/tiles/gallery.jpg';
import volunteerImg from '../assets/tiles/volunteer.jpg';
import auditImg from '../assets/tiles/audit.jpg';
import flockImg from '../assets/tiles/flock.jpg';
import churchHistoryImg from '../assets/tiles/church-history.jpg';
import schoolHistoryImg from '../assets/tiles/school-history.jpg';

const tileImageMap = {
  courses: {
    src: coursesImg,
    alt: 'Illuminated Ethiopian Gospel manuscript',
  },
  mezmur: {
    src: mezmurImg,
    alt: 'Ethiopian liturgical Kebero drums',
  },
  gallery: {
    src: galleryImg,
    alt: 'Timkat church celebration and umbrellas',
  },
  volunteer: {
    src: volunteerImg,
    alt: 'Ethiopian Orthodox church scholars serving together',
  },
  audit: {
    src: auditImg,
    alt: 'Ancient Ge’ez parish manuscript ledger',
  },
  flock: {
    src: flockImg,
    alt: 'Ethiopian Orthodox priest carrying the Tabot',
  },
  'church-history': {
    src: churchHistoryImg,
    alt: 'Historic Ethiopian Orthodox rock-hewn church',
  },
  'school-history': {
    src: schoolHistoryImg,
    alt: 'Ethiopian Orthodox processional cross',
  },
};

export const ChurchTileImage = ({
  id,
  className = 'w-11 h-11',
}) => {
  const media = tileImageMap[id] || tileImageMap.courses;
  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-[#E5B53B]/55 shadow-xs shrink-0 bg-[#2C040B] ${className}`}
    >
      <img
        src={media.src}
        alt={media.alt}
        loading="lazy"
        className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-110"
      />
      <div
        className="position-absolute inset-0 pointer-events-none"
        style={{
          boxShadow: 'inset 0 0 0 1px rgba(255, 248, 232, 0.18)',
        }}
      />
    </div>
  );
};

// Keep backward-compatible alias if imported elsewhere
export const MobileTileIllustration = ChurchTileImage;
