export type TopicUnit = {
  short: string;
  full: string;
};

export type Topic = {
  name: string;
  count: number;
  /** Named study units (e.g. preface) instead of numbered chapters */
  units?: TopicUnit[];
};

export type Book = {
  title: string;
  topics: Topic[];
};

const t = (name: string, count: number): Topic => ({ name, count });

export const ALL_BOOKS: Book[] = [
  {
    title: "א. ספר המדע",
    topics: [
      {
        name: "הקדמות",
        count: 4,
        units: [
          { short: "א", full: "הקדמה" },
          { short: "ב", full: "מצוות עשה" },
          { short: "ג", full: "מצוות לא תעשה" },
          { short: "ד", full: "מניין המצוות לפי ההלכות" },
        ],
      },
      t("יסודי התורה", 10),
      t("דעות", 7),
      t("תלמוד תורה", 7),
      t("עבודה זרה", 12),
      t("תשובה", 10),
    ],
  },
  {
    title: "ב. ספר אהבה",
    topics: [
      t("קריאת שמע", 4),
      t("תפילה", 15),
      t("תפילין ומזוזה", 10),
      t("ציצית", 3),
      t("ברכות", 11),
      t("מילה", 3),
    ],
  },
  {
    title: "ג. ספר זמנים (א)",
    topics: [
      t("שבת", 30),
      t("עירובין", 8),
      t("שביתת עשור", 3),
      t("שביתת יום טוב", 8),
      t("חמץ ומצה", 8),
    ],
  },
  {
    title: "ג. ספר זמנים (ב)",
    topics: [
      t("שופר וסוכה", 8),
      t("שקלים", 4),
      t("קידוש החודש", 19),
      t("תעניות", 5),
      t("מגילה וחנוכה", 4),
    ],
  },
  {
    title: "ד. ספר נשים",
    topics: [
      t("אישות", 25),
      t("גירושין", 13),
      t("יבום וחליצה", 8),
      t("נערה בתולה", 3),
      t("סוטה", 4),
    ],
  },
  {
    title: "ה. ספר קדושה",
    topics: [t("איסורי ביאה", 22), t("מאכלות אסורות", 17), t("שחיטה", 14)],
  },
  {
    title: "ו. ספר הפלאה",
    topics: [t("שבועות", 12), t("נדרים", 13), t("נזירות", 10), t("ערכים וחרמים", 8)],
  },
  {
    title: "ז. ספר זרעים (א)",
    topics: [t("כלאים", 10), t("מתנות עניים", 10), t("תרומות", 15), t("מעשרות", 14)],
  },
  {
    title: "ז. ספר זרעים (ב)",
    topics: [t("מעשר שני", 11), t("ביכורים", 12), t("שמיטה ויובל", 13)],
  },
  {
    title: "ח. ספר עבודה (א)",
    topics: [
      t("בית הבחירה", 8),
      t("כלי המקדש", 10),
      t("ביאת המקדש", 9),
      t("איסורי מזבח", 7),
      t("מעשה הקרבנות", 19),
    ],
  },
  {
    title: "ח. ספר עבודה (ב)",
    topics: [
      t("תמידין ומוספין", 10),
      t("פסולי המוקדשין", 19),
      t("עבודת יוה״כ", 5),
      t("מעילה", 8),
    ],
  },
  {
    title: "ט. ספר קרבנות",
    topics: [
      t("קרבן פסח", 10),
      t("חגיגה", 3),
      t("בכורות", 8),
      t("שגגות", 15),
      t("מחוסרי כפרה", 5),
      t("תמורה", 4),
    ],
  },
  {
    title: "י. ספר טהרה (א)",
    topics: [
      t("טומאת מת", 25),
      t("פרה אדומה", 15),
      t("טומאת צרעת", 16),
      t("מטמאי משכב", 13),
    ],
  },
  {
    title: "י. ספר טהרה (ב)",
    topics: [
      t("שאר אבות הטומאות", 20),
      t("טומאת אוכלים", 16),
      t("כלים", 28),
      t("מקוואות", 11),
    ],
  },
  {
    title: "יא. ספר נזיקין",
    topics: [
      t("נזקי ממון", 14),
      t("גניבה", 9),
      t("גזילה ואבידה", 18),
      t("חובל ומזיק", 8),
      t("רוצח", 13),
    ],
  },
  {
    title: "יב. ספר קנין",
    topics: [
      t("מכירה", 30),
      t("זכיה ומתנה", 12),
      t("שכנים", 14),
      t("שלוחין ושותפין", 10),
      t("עבדים", 9),
    ],
  },
  {
    title: "יג. ספר משפטים",
    topics: [
      t("שכירות", 13),
      t("שאלה ופקדון", 8),
      t("מלווה ולווה", 27),
      t("טוען ונטען", 16),
      t("נחלות", 11),
    ],
  },
  {
    title: "יד. ספר שופטים",
    topics: [
      t("סנהדרין", 26),
      t("עדות", 22),
      t("ממרים", 7),
      t("אבל", 14),
      t("מלכים ומלחמות", 12),
    ],
  },
];

export const SPLIT = 10;
export const STORAGE_KEY = "rambamYadLearned";
const PREFACE_MIGRATION_KEY = "rambamYadMigratedPreface";

export function toHeb(n: number): string {
  if (n === 15) return "טו";
  if (n === 16) return "טז";
  return (
    (["", "י", "כ", "ל"][Math.floor(n / 10)] ?? "") +
    (["", "א", "ב", "ג", "ד", "ה", "ו", "ז", "ח", "ט"][n % 10] ?? "")
  );
}

export function chapterKey(bookIdx: number, topicIdx: number, ch: number): string {
  return `${bookIdx}:${topicIdx}:${ch}`;
}

export function allKeysForBook(bookIdx: number, book: Book): string[] {
  const keys: string[] = [];
  book.topics.forEach((topic, topicIdx) => {
    for (let i = 1; i <= topic.count; i++) keys.push(chapterKey(bookIdx, topicIdx, i));
  });
  return keys;
}

export function bookChapterCount(book: Book): number {
  return book.topics.reduce((sum, topic) => sum + topic.count, 0);
}

export function totalChapterCount(): number {
  return ALL_BOOKS.reduce((sum, book) => sum + bookChapterCount(book), 0);
}

/** Old ספר המדע: הקדמה(1), מניין(1), יסודי… → new: הקדמות(4), יסודי… */
function migratePrefaceKeys(keys: Set<string>): Set<string> {
  if (typeof window === "undefined") return keys;
  try {
    if (localStorage.getItem(PREFACE_MIGRATION_KEY) === "1") return keys;
  } catch {
    return keys;
  }

  const next = new Set<string>();
  for (const key of keys) {
    const m = /^(\d+):(\d+):(\d+)$/.exec(key);
    if (!m || m[1] !== "0") {
      next.add(key);
      continue;
    }
    const topic = Number(m[2]);
    const ch = Number(m[3]);
    if (topic === 0) next.add(chapterKey(0, 0, 1));
    else if (topic === 1) next.add(chapterKey(0, 0, 4));
    else next.add(chapterKey(0, topic - 1, ch));
  }

  try {
    localStorage.setItem(PREFACE_MIGRATION_KEY, "1");
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]));
  } catch {
    /* ignore */
  }
  return next;
}

export function loadLearned(): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    const set = new Set<string>(Array.isArray(arr) ? arr : []);
    return migratePrefaceKeys(set);
  } catch {
    return new Set();
  }
}

export function persistLearned(learned: Set<string>): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...learned]));
}
