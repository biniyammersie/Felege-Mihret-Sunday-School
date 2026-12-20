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

    // Avoid repeating recently shown verses until pool cycles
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

  const fetchQuote = useCallback(async (index, signal) => {
    setLoading(true);
    setError('');
    const selected = bibleReferences[index];
    try {
      const data = await getBilingualVerse(selected, signal);
      if (signal?.aborted) return;
      setQuote(data);
    } catch (err) {
      if (err?.name === 'AbortError' || signal?.aborted) return;
      setError('Unable to load Bible verses. Please try again.');
      setQuote(null);
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  // Load current verse and reset 10-second timer whenever index changes
  useEffect(() => {
    const controller = new AbortController();
    fetchQuote(currentIndex, controller.signal);

    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => pickNextIndex(prev));
    }, 10000);

    return () => {
      controller.abort();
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
        compact ? 'p-3.5' : 'p-4'
      } ${styles.bibleCard} ${isDark ? styles.bibleCardDark : ''}`}
    >
      {/* Top Header Row */}
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <div className="flex items-center gap-1.5">
          <span
            className="text-sm text-[#E5B53B] leading-none"
            aria-hidden="true"
          >
            ✝
          </span>
          <span className="text-[10px] font-bold tracking-[0.16em] text-[#E5B53B] uppercase">
            VERSE OF THE MOMENT
          </span>
        </div>

        {quote?.topic && (
          <span
            className={`badge rounded-pill px-2.5 py-1 text-[10px] font-semibold ${styles.topicBadge}`}
          >
            {quote.topic}
          </span>
        )}
      </div>

      {/* Verse Body */}
      <div className="my-auto py-1">
        {loading && (
          <div className="flex items-center gap-2 py-3 text-xs text-[#F6DDA0]">
            <span
              className="spinner-border spinner-border-sm text-warning"
              role="status"
              aria-hidden="true"
            />
            <span>Loading Bible verses...</span>
          </div>
        )}

        {!loading && error && (
          <div className="rounded-xl bg-black/25 border border-red-400/35 p-2.5 flex items-center justify-between gap-2">
            <span className="text-xs text-red-200">{error}</span>
            <button
              type="button"
              onClick={() => fetchQuote(indexRef.current)}
              className="btn btn-sm rounded-pill bg-[#E5B53B] text-[#3D050F] font-semibold text-[11px] px-3 py-1 border-0 inline-flex items-center gap-1 shrink-0"
            >
              <RefreshCw className="w-3 h-3" />
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && quote && (
          <div>
            <p
              className={`mb-1.5 ${
                compact ? 'text-[13px]' : 'text-[14px] xl:text-[15px]'
              } ${styles.englishVerse}`}
            >
              &ldquo;{quote.english}&rdquo;
            </p>

            <div className={`my-1.5 ${styles.verseDivider}`} />

            <p
              className={`mb-1.5 ${
                compact ? 'text-[12.5px]' : 'text-[13.5px] xl:text-[14.5px]'
              } ${styles.amharicVerse}`}
            >
              &ldquo;{quote.amharic}&rdquo;
            </p>

            <p className="text-xs font-bold text-[#E5B53B] mb-0">
              {quote.reference}{' '}
              <span className="font-normal text-white/70">
                • Holy Bible (EN &amp; አማ)
              </span>
            </p>
          </div>
        )}
      </div>

      {/* Footer: Manual Next Verse Button + 10s Auto Status */}
      <div className="mt-2.5 pt-2 border-t border-white/12 flex items-center justify-between gap-2 flex-wrap">
        <button
          type="button"
          onClick={handleNext}
          disabled={loading}
          className={`btn btn-sm px-3.5 py-1 text-xs ${styles.nextVerseBtn}`}
        >
          Next Verse →
        </button>

        <span className="inline-flex items-center gap-1.5 text-[11px] text-white/75">
          <span className={styles.statusDot} />
          <span>Auto · 10s</span>
        </span>
      </div>
    </section>
  );
};

export default BibleQuote;
