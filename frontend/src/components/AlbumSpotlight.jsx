import React, { useEffect, useState } from 'react';
import { galleryData } from '../data/pagesData';
import {
  FEATURED_ALBUM_EVENT,
  getFeaturedAlbum,
  getFeaturedAlbumId,
} from '../services/featuredAlbumService';
import styles from './AlbumSpotlight.module.css';

export const AlbumSpotlight = ({ onOpenAlbum, compact = false }) => {
  const [albumId, setAlbumId] = useState(getFeaturedAlbumId);
  const [photoIndex, setPhotoIndex] = useState(0);

  useEffect(() => {
    const handleAlbumChanged = (event) => {
      setAlbumId(event?.detail || getFeaturedAlbumId());
      setPhotoIndex(0);
    };
    const handleStorage = () => {
      setAlbumId(getFeaturedAlbumId());
      setPhotoIndex(0);
    };
    window.addEventListener(FEATURED_ALBUM_EVENT, handleAlbumChanged);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(FEATURED_ALBUM_EVENT, handleAlbumChanged);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const album = getFeaturedAlbum(albumId);
  const mediaList =
    album.media?.filter((item) => item.image) || galleryData.albums[0].media;

  useEffect(() => {
    if (mediaList.length <= 1) return undefined;
    const timer = window.setInterval(() => {
      setPhotoIndex((index) => (index + 1) % mediaList.length);
    }, 10000);
    return () => window.clearInterval(timer);
  }, [album.id, mediaList.length]);

  const currentItem = mediaList[photoIndex % mediaList.length];

  return (
    <button
      type="button"
      onClick={() => onOpenAlbum(album.id)}
      aria-label={`Open ${album.title} gallery album`}
      className={`${styles.spotlightBtn} ${
        compact ? 'min-h-[108px]' : 'h-full min-h-[112px]'
      } block p-0`}
    >
      <img
        key={`${album.id}-${currentItem.id}`}
        src={currentItem.image || album.coverImage}
        alt={currentItem.title || album.title}
        className={`position-absolute top-0 start-0 w-100 h-100 object-contain object-center ${styles.spotlightPhoto}`}
      />
    </button>
  );
};

export default AlbumSpotlight;
