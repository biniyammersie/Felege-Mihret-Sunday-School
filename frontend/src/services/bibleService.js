const ENGLISH_API = 'https://bible-api.com';
const AMHARIC_PROXY = '/api/amharic-bible';
const AMHARIC_BACKEND = 'http://localhost:5000/api/bible/amharic';

// Cache resolved verses and dedupe concurrent requests across mobile/desktop mounts
const verseCache = new Map();
const inFlightCache = new Map();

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
  const path = `/books/${encodeURIComponent(book)}/chapters/${chapter}/${verse}`;
  const endpoints = [`${AMHARIC_PROXY}${path}`, `${AMHARIC_BACKEND}${path}`];

  let lastError = null;
  for (const url of endpoints) {
    try {
      const response = await fetch(url, { signal });
      if (!response.ok) {
        lastError = new Error(`Amharic Bible endpoint returned ${response.status}`);
        continue;
      }
      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        lastError = new Error('Unexpected non-JSON response from Amharic proxy');
        continue;
      }
      return await response.json();
    } catch (err) {
      if (err?.name === 'AbortError' || signal?.aborted) throw err;
      lastError = err;
    }
  }

  throw lastError || new Error('Failed to fetch Amharic Bible verse');
}

export async function getBilingualVerse(entry) {
  const cacheKey = entry.english;
  if (verseCache.has(cacheKey)) {
    return verseCache.get(cacheKey);
  }

  if (inFlightCache.has(cacheKey)) {
    return inFlightCache.get(cacheKey);
  }

  const amharicVerseNum = entry.amharicVerse ?? entry.verse;

  const requestPromise = (async () => {
    const [english, amharicRaw] = await Promise.all([
      getEnglishVerse(entry.english),
      getAmharicVerse(entry.amharicBook, entry.chapter, amharicVerseNum),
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
  })();

  inFlightCache.set(cacheKey, requestPromise);

  try {
    return await requestPromise;
  } finally {
    inFlightCache.delete(cacheKey);
  }
}
