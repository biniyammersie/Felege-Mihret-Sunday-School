import { galleryData } from '../data/pagesData';

const STORAGE_KEY = 'felege-featured-album-id';
export const FEATURED_ALBUM_EVENT = 'felege-featured-album-changed';

export const getFeaturedAlbumId = () => {
  if (typeof window !== 'undefined') {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && galleryData.albums.some((a) => a.id === saved)) {
      return saved;
    }
  }
  return galleryData.albums[0].id;
};

export const setFeaturedAlbumId = (albumId) => {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, albumId);
    window.dispatchEvent(
      new CustomEvent(FEATURED_ALBUM_EVENT, { detail: albumId })
    );
  }
};

export const getFeaturedAlbum = (albumId) => {
  const id = albumId || getFeaturedAlbumId();
  return (
    galleryData.albums.find((a) => a.id === id) || galleryData.albums[0]
  );
};
