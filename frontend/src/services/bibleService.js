const ENGLISH_API = 'https://bible-api.com';
const AMHARIC_API = 'https://openamharicbible.vercel.app/api/am';

// In-memory cache to avoid redundant network requests on repeated verses
const verseCache = new Map();

export const extractAmharicText = (data) => {
  if (!data) return '';
  if (typeof data === 'string') return data.trim();
  if (typeof data.text === 'string' && data.text.trim()) return data.text.trim();
  if (typeof data.verse === 'string' && data.verse.trim()) return data.verse.trim();
  if (Array.isArray(data.verses) && data.verses.length > 0) {
    const first = data.verses[0];
    return typeof first === 'string' ? first.trim() : (first?.text || '').trim();
  }
  return '';
};

export async function getEnglishVerse(reference, signal) {
  const url = `${ENGLISH_API}/${encodeURIComponent(reference)}?translation=web`;
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error('Failed to fetch English Bible verse');
  }
  const data = await response.json();
  return {
    text: (data.text || '').trim(),
    reference: data.reference || reference,
  };
}

export async function getAmharicVerse(book, chapter, verse, signal) {
  const url =
    `${AMHARIC_API}/books/${encodeURIComponent(book)}` +
    `/chapters/${chapter}/${verse}`;
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error('Failed to fetch Amharic Bible verse');
  }
  return response.json();
}

export async function getBilingualVerse(entry, signal) {
  const cacheKey = entry.english;
  if (verseCache.has(cacheKey)) {
    return verseCache.get(cacheKey);
  }

  const amharicVerseNum = entry.amharicVerse ?? entry.verse;

  const [english, amharicRaw] = await Promise.all([
    getEnglishVerse(entry.english, signal),
    getAmharicVerse(entry.amharicBook, entry.chapter, amharicVerseNum, signal),
  ]);

  const amharicText = extractAmharicText(amharicRaw);
  if (!english.text || !amharicText) {
    throw new Error('Incomplete Bible verse translation received');
  }

  const result = {
    english: english.text,
    amharic: amharicText,
    amharicBookName: amharicRaw?.book || '',
    reference: english.reference || entry.english,
    topic: entry.topic,
  };

  verseCache.set(cacheKey, result);
  return result;
}
