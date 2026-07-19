"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ALL_BOOKS,
  SPLIT,
  allKeysForBook,
  bookChapterCount,
  chapterKey,
  loadLearned,
  persistLearned,
  toHeb,
  totalChapterCount,
  type Book,
} from "@/lib/rambam";

function PrinterIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <polyline points="6 9 6 2 18 2 18 9" />
      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
      <rect x="6" y="14" width="12" height="8" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function CheckBadge() {
  return (
    <span className="box-check" aria-hidden>
      <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="10" cy="10" r="9" fill="#0f5132" />
        <path stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" d="M 4.5 10.5 L 8.5 14.5 L 15.5 5.5" />
      </svg>
    </span>
  );
}

function BookSection({
  book,
  bookIdx,
  learned,
  open,
  onToggleOpen,
  onToggleChapter,
  onSetBook,
}: {
  book: Book;
  bookIdx: number;
  learned: Set<string>;
  open: boolean;
  onToggleOpen: () => void;
  onToggleChapter: (key: string) => void;
  onSetBook: (keys: string[], setOn: boolean) => void;
}) {
  const total = bookChapterCount(book);
  const done = useMemo(
    () => allKeysForBook(bookIdx, book).filter((k) => learned.has(k)).length,
    [book, bookIdx, learned],
  );
  const pct = total ? (done / total) * 100 : 0;
  const bookKeys = useMemo(() => allKeysForBook(bookIdx, book), [book, bookIdx]);

  return (
    <div className={`book${open ? " is-open" : ""}`}>
      <button
        type="button"
        className="book-summary"
        aria-expanded={open}
        onClick={onToggleOpen}
      >
        <div className="book-title">{book.title}</div>
        <div className="book-meta">
          {done} / {total} פרקים
        </div>
        <span className="book-chevron">
          <ChevronIcon />
        </span>
        <div className="book-progress">
          <div className="book-progress-fill" style={{ width: `${pct}%` }} />
        </div>
      </button>

      <div className="book-body">
        <div className="book-title-row">
          <div className="book-title">{book.title}</div>
          <div className="book-actions">
            <button
              type="button"
              className="book-act-btn"
              aria-label={`סמן את כל פרקי ${book.title}`}
              onClick={() => onSetBook(bookKeys, true)}
            >
              סמן הכל
            </button>
            <button
              type="button"
              className="book-act-btn"
              aria-label={`בטל סימון לכל פרקי ${book.title}`}
              onClick={() => onSetBook(bookKeys, false)}
            >
              בטל סימון
            </button>
          </div>
        </div>

        {book.topics.map(([name, count], topicIdx) => (
          <div className="topic" key={`${bookIdx}-${topicIdx}`}>
            <div className="topic-name">
              {name} <span className="cnt">({count})</span>
            </div>
            <div className="boxes">
              {Array.from({ length: count }, (_, i) => {
                const ch = i + 1;
                const heb = toHeb(ch);
                const key = chapterKey(bookIdx, topicIdx, ch);
                const on = learned.has(key);
                return (
                  <span key={key} style={{ display: "contents" }}>
                    <button
                      type="button"
                      className={`box${on ? " learned" : ""}`}
                      aria-pressed={on}
                      aria-label={`${name} · פרק ${heb}${on ? " — נלמד" : " — לא נלמד"}`}
                      onClick={() => onToggleChapter(key)}
                    >
                      <CheckBadge />
                      <span className="box-label">{heb}</span>
                    </button>
                    {ch % 10 === 0 && ch !== count ? <span className="gap" /> : null}
                  </span>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TrackerApp() {
  const [learned, setLearned] = useState<Set<string>>(new Set());
  const [hydrated, setHydrated] = useState(false);
  const [openBooks, setOpenBooks] = useState<Set<number>>(() => new Set([0]));

  useEffect(() => {
    setLearned(loadLearned());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    persistLearned(learned);
  }, [learned, hydrated]);

  const total = totalChapterCount();
  const done = learned.size;
  const pct = total ? Math.round((done / total) * 100) : 0;

  const toggleChapter = useCallback((key: string) => {
    setLearned((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }, []);

  const setBook = useCallback((keys: string[], setOn: boolean) => {
    setLearned((prev) => {
      const next = new Set(prev);
      keys.forEach((k) => {
        if (setOn) next.add(k);
        else next.delete(k);
      });
      return next;
    });
  }, []);

  const toggleOpen = useCallback((bookIdx: number) => {
    setOpenBooks((prev) => {
      const next = new Set(prev);
      if (next.has(bookIdx)) next.delete(bookIdx);
      else next.add(bookIdx);
      return next;
    });
  }, []);

  const page1 = ALL_BOOKS.slice(0, SPLIT);
  const page2 = ALL_BOOKS.slice(SPLIT);

  return (
    <>
      <div className="app-toolbar">
        <div className="app-toolbar-text">
          <div className="app-toolbar-kicker">מעקב לימוד</div>
          <div className="app-toolbar-title">משנה תורה · היד החזקה</div>
        </div>
        <div className="app-toolbar-actions">
          <div className="app-progress-pill" aria-live="polite">
            <strong>{pct}%</strong>
            <span>
              {done} / {total} פרקים
            </span>
          </div>
          <button type="button" className="app-print-btn" onClick={() => window.print()} title="הדפסה">
            <PrinterIcon />
            הדפסה
          </button>
        </div>
      </div>

      <header>
        <h1>לוח מעקב לימוד הרמב&quot;ם — היד החזקה</h1>
        <div className="page1-header">
          <div className="sub2">עמוד א׳ · המדע – עבודה (א)</div>
        </div>
      </header>

      <button type="button" className="print-btn" onClick={() => window.print()}>
        <PrinterIcon />
        הדפסה
      </button>

      <div className="app-main">
        <p className="app-intro">
          בחרו ספר, סמנו פרקים שלמדתם — ההתקדמות נשמרת במחשב. ההדפסה זמינה מהכפתור למעלה.
        </p>

        <div className="grid" id="app1">
          {page1.map((book, i) => (
            <BookSection
              key={book.title}
              book={book}
              bookIdx={i}
              learned={learned}
              open={openBooks.has(i)}
              onToggleOpen={() => toggleOpen(i)}
              onToggleChapter={toggleChapter}
              onSetBook={setBook}
            />
          ))}
        </div>

        <div className="page-footer page1-footer">
          <div className="footer-quote">
            <p>
              ויש מעלה מיוחדת בספר ״משנה תורה״ (״יד החזקה״) להרמב״ם – ספר ״הלכות הלכות״, ה״מקבץ לתורה שבעל
              פה כולה״, וכל זה – ״בלשון ברורה ודרך קצרה״
            </p>
            <p className="footer-source">
              לשון צח וקצר כלשון המשנה, כידוע גודל הדיוק בלשונו של הרמב״ם בספרו ״יד החזקה״ – וכתבו בלשון
              הקודש (דלא כשאר חיבוריו) – עד לדיוק באופן חלוקת ההלכות כו׳.
            </p>
          </div>
          <Image
            src="/ktav_yad.png"
            alt="כתב יד הרבי"
            className="footer-img footer-img-ktav"
            width={420}
            height={280}
          />
        </div>

        <div className="grid2-wrapper">
          <div className="page2-header">
            <h2>לוח מעקב לימוד הרמב&quot;ם — היד החזקה</h2>
            <div className="sub2">עמוד ב׳ · עבודה (ב) – שופטים</div>
          </div>
          <div className="grid" id="app2">
            {page2.map((book, i) => {
              const bookIdx = SPLIT + i;
              return (
                <BookSection
                  key={book.title}
                  book={book}
                  bookIdx={bookIdx}
                  learned={learned}
                  open={openBooks.has(bookIdx)}
                  onToggleOpen={() => toggleOpen(bookIdx)}
                  onToggleChapter={toggleChapter}
                  onSetBook={setBook}
                />
              );
            })}
          </div>

          <div className="page-footer page2-footer">
            <Image
              src="/rebbe.png"
              alt="הרבי"
              className="footer-img-rebbe"
              width={900}
              height={500}
            />
          </div>
        </div>
      </div>
    </>
  );
}
