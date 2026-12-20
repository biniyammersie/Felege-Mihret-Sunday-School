import React, { useCallback, useEffect, useRef, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import bibleReferences from '../data/bibleReferences';
import { getBilingualVerse } from '../services/bibleService';
import styles from './BibleQuote.module.css';

export const BibleQuote = ({ compact = false, theme = 'light' }) => {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentIndex, setCurrentIndex] = useState(() =>
    Math.floor(Math.random() * bibleReferences.length)
  );

  const recentIndicesRef = useRef([]);
  const indexRef = useRef(currentIndex);
  indexRef.current = currentIndex;

  const pickNextIndex = useCallback((excludeIdx) => {
    if (bibleReferences.length <= 1) return 0;

    const recent = recentIndicesRef.current;
    let candidates = bibleReferences
      .map((_, i) => i)
      .filter((i) => i !== excludeIdx && !recent.includes(i));

    if (candidates.length === 0) {
      recentIndicesRef.current = [excludeIdx];
      candidates = bibleReferences
        .map((_, i) => i)
        .filter((i) => i !== excludeIdx);
    }

    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    recentIndicesRef.current = [...recentIndicesRef.current, chosen].slice(-5);
    return chosen;
  }, []);

  const fetchQuote = useCallback(async (index, isCancelledRef) => {
    setLoading(true);
    setError('');
    const selected = bibleReferences[index];
    try {
      const data = await getBilingualVerse(selected);
      if (isCancelledRef?.cancelled) return;
      setQuote(data);
    } catch (err) {
      if (isCancelledRef?.cancelled) return;
      setError('Unable to load Bible verses. Please try again.');
      setQuote(null);
    } finally {
      if (!isCancelledRef?.cancelled) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const state = { cancelled: false };
    fetchQuote(currentIndex, state);

    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => pickNextIndex(prev));
    }, 10000);

    return () => {
      state.cancelled = true;
      window.clearInterval(timer);
    };
  }, [currentIndex, fetchQuote, pickNextIndex]);

  const handleNext = () => {
    setCurrentIndex((prev) => pickNextIndex(prev));
  };

  const isDark = theme === 'dark';

  return (
    <section
      aria-label="Bible Quote of the Moment"
      className={`w-full rounded-2xl flex flex-col justify-between ${
        compact ? 'px-3 py-2' : 'px-4 py-2.5'
      } ${styles.bibleCard} ${isDark ? styles.bibleCardDark : ''}`}
    >
      {/* Slim Header Row */}
      <div className="flex items-center justify-between gap-2 mb-1">
        <div className="flex items-center gap-1.5 min-w-0">
          <span
            className="text-xs text-[#E5B53B] leading-none shrink-0"
            aria-hidden="true"
          >
            ✝
          </span>
          <span className="text-[10px] font-bold tracking-[0.14em] text-[#E5B53B] uppercase truncate">
            VERSE OF THE MOMENT
          </span>
          {quote?.reference && (
            <span className={`text-[11px] shrink-0 ${styles.refBadge}`}>
              · {quote.reference}
            </span>
          )}
        </div>

        {quote?.topic && (
          <span
            className={`badge rounded-pill px-2 py-0.5 text-[9.5px] font-semibold shrink-0 ${styles.topicBadge}`}
          >
            {quote.topic}
          </span>
        )}
      </div>

      {/* Slim Verse Body (Side-by-Side on Desktop/Tablet for lower height) */}
      <div className="my-auto py-0.5">
        {loading && (
          <div className="flex items-center gap-2 py-1.5 text-xs text-[#F6DDA0]">
            <span
              className="spinner-border spinner-border-sm text-warning"
              role="status"
              aria-hidden="true"
            />
            <span>Loading Bible verses...</span>
          </div>
        )}

        {!loading && error && (
          <div className="rounded-xl bg-black/25 border border-red-400/35 px-2.5 py-1.5 flex items-center justify-between gap-2">
            <span className="text-[11px] text-red-200">{error}</span>
            <button
              type="button"
              onClick={() => fetchQuote(indexRef.current)}
              className="btn btn-sm rounded-pill bg-[#E5B53B] text-[#3D050F] font-semibold text-[11px] px-2.5 py-0.5 border-0 inline-flex items-center gap-1 shrink-0"
            >
              <RefreshCw className="w-3 h-3" />
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && quote && (
          <div
            title={`${quote.english}\n${quote.amharic}`}
            className={
              compact
                ? 'space-y-1'
                : 'grid grid-cols-1 sm:grid-cols-2 gap-2.5 items-center'
            }
          >
            <p
              className={`mb-0 line-clamp-2 ${
                compact ? 'text-[11px]' : 'text-[12px]'
              } ${styles.englishVerse}`}
            >
              &ldquo;{quote.english}&rdquo;
            </p>

            <p
              className={`mb-0 line-clamp-2 ${
                compact
                  ? 'text-[10.5px] pt-1 border-t border-white/12'
                  : 'text-[11.5px] sm:border-l sm:border-[#E5B53B]/35 sm:pl-2.5'
              } ${styles.amharicVerse}`}
            >
              &ldquo;{quote.amharic}&rdquo;
            </p>
          </div>
        )}
      </div>

      {/* Slim Footer */}
      <div className="mt-1.5 pt-1 border-t border-white/12 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={handleNext}
          disabled={loading}
          className={`btn btn-sm px-3 py-0.5 text-[11px] ${styles.nextVerseBtn}`}
        >
          Next Verse →
        </button>

        <span className="inline-flex items-center gap-1.5 text-[10px] text-white/75">
          <span className={styles.statusDot} />
          <span>Auto · 10s</span>
        </span>
      </div>
    </section>
  );
};

export default BibleQuote;
