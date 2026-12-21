import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Download,
  Heart,
  Image as ImageIcon,
  LayoutGrid,
  List,
  Play,
  Share2,
  X,
} from 'lucide-react';
import churchHeroImg from '../assets/church-hero.webp';
import { galleryData } from '../data/pagesData';
import { getFeaturedAlbumId, setFeaturedAlbumId } from '../services/featuredAlbumService';
import styles from './PagesShared.module.css';

export const GalleryPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('All Albums');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedAlbum, setSelectedAlbum] = useState(null);
  const [mediaFilter, setMediaFilter] = useState('All Media');
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [favorites, setFavorites] = useState(['p1']);
  const [toast, setToast] = useState('');
  const [featuredAlbumId, setFeaturedAlbumIdState] = useState(getFeaturedAlbumId);

  const filteredAlbums = useMemo(() => {
    if (selectedCategory === 'All Albums') return galleryData.albums;
    return galleryData.albums.filter((a) => a.category === selectedCategory);
  }, [selectedCategory]);

  const activeMedia = useMemo(() => {
    if (!selectedAlbum) return [];
    const base =
      selectedAlbum.media.length > 0
        ? selectedAlbum.media
        : galleryData.albums[0].media;
    if (mediaFilter === 'Photos') return base.filter((m) => m.type === 'Photo');
    if (mediaFilter === 'Videos') return base.filter((m) => m.type === 'Video');
    return base;
  }, [selectedAlbum, mediaFilter]);

  const showToast = (msg) => {
    setToast(msg);
    window.setTimeout(() => setToast(''), 2200);
  };

  if (selectedAlbum) {
    const lightboxItem =
      lightboxIdx !== null ? activeMedia[lightboxIdx] : null;

    return (
      <div className="space-y-4">
        <div className={styles.pageHeader}>
          <div>
            <button
              type="button"
              onClick={() => {
                setSelectedAlbum(null);
                setLightboxIdx(null);
              }}
              className="btn btn-link p-0 text-decoration-none inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A6248] mb-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Gallery / Albums / {selectedAlbum.title}
            </button>
            <h1 className="font-serif text-2xl xl:text-3xl font-bold text-[#580917] mb-0">
              {selectedAlbum.title}
            </h1>
            <p className="text-xs text-[#6E6259] mb-0">
              {selectedAlbum.date} • {selectedAlbum.location} •{' '}
              {selectedAlbum.photosCount} Photos • {selectedAlbum.videosCount}{' '}
              Videos
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                showToast(`Preparing ZIP archive for ${selectedAlbum.title}`)
              }
              className={`btn btn-sm rounded-xl px-3 py-1.5 text-xs inline-flex items-center gap-1.5 ${styles.maroonOutlineBtn}`}
            >
              <Download className="w-3.5 h-3.5" />
              Download Album (ZIP)
            </button>
            <button
              type="button"
              onClick={() => showToast('Album link copied to clipboard')}
              className={`btn btn-sm rounded-xl px-3 py-1.5 text-xs inline-flex items-center gap-1.5 ${styles.maroonOutlineBtn}`}
            >
              <Share2 className="w-3.5 h-3.5" />
              Share
            </button>
          </div>
        </div>

        {toast && (
          <div className="alert alert-warning py-2 px-3 rounded-xl text-xs font-semibold mb-0">
            {toast}
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          {['All Media', 'Photos', 'Videos'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setMediaFilter(tab)}
              className={`btn btn-sm rounded-pill px-3 py-1.5 text-xs ${
                mediaFilter === tab ? styles.pillTabActive : styles.pillTab
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {activeMedia.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className={`text-left overflow-hidden p-0 cursor-pointer ${styles.interactiveCard}`}
            >
              <div className="relative h-44 w-full overflow-hidden">
                <img
                  src={churchHeroImg}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                <div className="position-absolute bottom-0 start-0 end-0 p-2.5 bg-gradient-to-t from-black/80 to-transparent text-white flex items-center justify-between">
                  <span className="text-xs font-semibold truncate">
                    {item.title}
                  </span>
                  {item.type === 'Video' && (
                    <span className="badge rounded-pill bg-[#E5B53B] text-[#3D050F] text-[10px] inline-flex items-center gap-1">
                      <Play className="w-2.5 h-2.5" />
                      {item.duration}
                    </span>
                  )}
                </div>
              </div>
              <div className="p-3">
                <span className="text-[11px] font-semibold text-[#8C6108]">
                  {item.tag}
                </span>
                <p className="text-xs text-[#6E6259] mb-0 mt-0.5 truncate">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Lightbox Modal */}
        {lightboxItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80">
            <div className="w-full max-w-2xl rounded-3xl bg-[#24040A] border border-[#E5B53B]/45 text-white overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
                <span className="text-xs font-semibold">
                  {lightboxIdx + 1} / {activeMedia.length} • {lightboxItem.title}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  className="btn btn-sm p-1 text-white border-0"
                  aria-label="Close viewer"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>
              <div className="relative h-72 sm:h-96 w-full">
                <img
                  src={churchHeroImg}
                  alt={lightboxItem.title}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx(
                      (lightboxIdx - 1 + activeMedia.length) % activeMedia.length
                    )
                  }
                  aria-label="Previous photo"
                  className="btn position-absolute top-50 start-0 translate-middle-y ms-2 rounded-circle bg-black/60 text-white border-0 p-2"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((lightboxIdx + 1) % activeMedia.length)
                  }
                  aria-label="Next photo"
                  className="btn position-absolute top-50 end-0 translate-middle-y me-2 rounded-circle bg-black/60 text-white border-0 p-2"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
              <div className="p-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-white/85 mb-0">
                  {lightboxItem.caption}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setFavorites((prev) =>
                        prev.includes(lightboxItem.id)
                          ? prev.filter((x) => x !== lightboxItem.id)
                          : [...prev, lightboxItem.id]
                      )
                    }
                    className="btn btn-sm rounded-xl border border-white/25 text-white text-xs inline-flex items-center gap-1"
                  >
                    <Heart
                      className={`w-3.5 h-3.5 ${
                        favorites.includes(lightboxItem.id)
                          ? 'text-[#E5B53B] fill-[#E5B53B]'
                          : ''
                      }`}
                    />
                    Favorite
                  </button>
                  <button
                    type="button"
                    onClick={() => showToast('Photo saved!')}
                    className={`btn btn-sm rounded-xl text-xs ${styles.goldBtn}`}
                  >
                    Download
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <p className="text-[11px] font-medium text-[#7B6B5C] mb-0">
          Photo & Video Gallery / Albums
        </p>
        <h1 className="font-serif text-2xl xl:text-3xl font-bold text-[#580917] mb-0">
          Gallery Albums
        </h1>
        <p className="text-xs text-[#6E6259] mb-0">
          Explore our spiritual celebrations, Sunday School activities, and historical milestones • 18 Albums
        </p>
      </div>

      {/* Filter & Grid/List Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {galleryData.categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`btn btn-sm rounded-pill px-3 py-1.5 text-xs ${
                selectedCategory === cat ? styles.pillTabActive : styles.pillTab
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="btn-group btn-group-sm">
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            className={`btn ${
              viewMode === 'grid' ? styles.maroonBtn : styles.maroonOutlineBtn
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setViewMode('list')}
            className={`btn ${
              viewMode === 'list' ? styles.maroonBtn : styles.maroonOutlineBtn
            }`}
          >
            <List className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Albums Grid / List */}
      <div
        className={
          viewMode === 'grid'
            ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5'
            : 'space-y-2.5'
        }
      >
        {filteredAlbums.map((album) => (
          <div
            key={album.id}
            onClick={() => setSelectedAlbum(album)}
            className={`overflow-hidden cursor-pointer ${
              viewMode === 'list'
                ? `p-3 flex items-center justify-between gap-3 ${styles.interactiveCard}`
                : `${styles.interactiveCard}`
            }`}
          >
            <div
              className={
                viewMode === 'list'
                  ? 'w-24 h-16 rounded-xl overflow-hidden shrink-0'
                  : 'relative h-40 w-full overflow-hidden'
              }
            >
              <img
                src={churchHeroImg}
                alt={album.title}
                className="w-full h-full object-cover"
              />
              {viewMode === 'grid' && (
                <span className="position-absolute bottom-0 start-0 m-2.5 badge rounded-pill bg-[#4B0D18]/90 text-[#F6D57A] text-[10px] px-2.5 py-1 inline-flex items-center gap-1">
                  <ImageIcon className="w-3 h-3" />
                  {album.photosCount} Photos • {album.videosCount} Videos
                </span>
              )}
            </div>

            <div className={viewMode === 'list' ? 'flex-1 min-w-0' : 'p-3.5'}>
              <h3 className="font-serif text-base font-bold text-[#4B0D18] mb-0.5 truncate">
                {album.title}
              </h3>
              <p className="text-xs text-[#7A6C5E] mb-2 truncate">
                {album.date} • {album.location}
              </p>
              <span className="text-xs font-semibold text-[#8C6108]">
                Explore Album →
              </span>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  setFeaturedAlbumId(album.id);
                  setFeaturedAlbumIdState(album.id);
                  showToast(`${album.title} selected for the home image button`);
                }}
                className={`btn btn-sm rounded-pill px-2.5 py-1 text-[10px] ms-2 ${
                  featuredAlbumId === album.id
                    ? styles.maroonBtn
                    : styles.maroonOutlineBtn
                }`}
              >
                {featuredAlbumId === album.id ? 'Shown on Home' : 'Use on Home'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
