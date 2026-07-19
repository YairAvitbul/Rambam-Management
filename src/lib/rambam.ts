export type Topic = [name: string, count: number];

export type Book = {
  title: string;
  topics: Topic[];
};

export const ALL_BOOKS: Book[] = [
  { title: "א. ספר המדע", topics: [["הקדמה", 1], ["מניין המצוות", 1], ["יסודי התורה", 10], ["דעות", 7], ["תלמוד תורה", 7], ["עבודה זרה", 12], ["תשובה", 10]] },
  { title: "ב. ספר אהבה", topics: [["קריאת שמע", 4], ["תפילה", 15], ["תפילין ומזוזה", 10], ["ציצית", 3], ["ברכות", 11], ["מילה", 3]] },
  { title: "ג. ספר זמנים (א)", topics: [["שבת", 30], ["עירובין", 8], ["שביתת עשור", 3], ["שביתת יום טוב", 8], ["חמץ ומצה", 8]] },
  { title: "ג. ספר זמנים (ב)", topics: [["שופר וסוכה", 8], ["שקלים", 4], ["קידוש החודש", 19], ["תעניות", 5], ["מגילה וחנוכה", 4]] },
  { title: "ד. ספר נשים", topics: [["אישות", 25], ["גירושין", 13], ["יבום וחליצה", 8], ["נערה בתולה", 3], ["סוטה", 4]] },
  { title: "ה. ספר קדושה", topics: [["איסורי ביאה", 22], ["מאכלות אסורות", 17], ["שחיטה", 14]] },
  { title: "ו. ספר הפלאה", topics: [["שבועות", 12], ["נדרים", 13], ["נזירות", 10], ["ערכים וחרמים", 8]] },
  { title: "ז. ספר זרעים (א)", topics: [["כלאים", 10], ["מתנות עניים", 10], ["תרומות", 15], ["מעשרות", 14]] },
  { title: "ז. ספר זרעים (ב)", topics: [["מעשר שני", 11], ["ביכורים", 12], ["שמיטה ויובל", 13]] },
  { title: "ח. ספר עבודה (א)", topics: [["בית הבחירה", 8], ["כלי המקדש", 10], ["ביאת המקדש", 9], ["איסורי מזבח", 7], ["מעשה הקרבנות", 19]] },
  { title: "ח. ספר עבודה (ב)", topics: [["תמידין ומוספין", 10], ["פסולי המוקדשין", 19], ["עבודת יוה״כ", 5], ["מעילה", 8]] },
  { title: "ט. ספר קרבנות", topics: [["קרבן פסח", 10], ["חגיגה", 3], ["בכורות", 8], ["שגגות", 15], ["מחוסרי כפרה", 5], ["תמורה", 4]] },
  { title: "י. ספר טהרה (א)", topics: [["טומאת מת", 25], ["פרה אדומה", 15], ["טומאת צרעת", 16], ["מטמאי משכב", 13]] },
  { title: "י. ספר טהרה (ב)", topics: [["שאר אבות הטומאות", 20], ["טומאת אוכלים", 16], ["כלים", 28], ["מקוואות", 11]] },
  { title: "יא. ספר נזיקין", topics: [["נזקי ממון", 14], ["גניבה", 9], ["גזילה ואבידה", 18], ["חובל ומזיק", 8], ["רוצח", 13]] },
  { title: "יב. ספר קנין", topics: [["מכירה", 30], ["זכיה ומתנה", 12], ["שכנים", 14], ["שלוחין ושותפין", 10], ["עבדים", 9]] },
  { title: "יג. ספר משפטים", topics: [["שכירות", 13], ["שאלה ופקדון", 8], ["מלווה ולווה", 27], ["טוען ונטען", 16], ["נחלות", 11]] },
  { title: "יד. ספר שופטים", topics: [["סנהדרין", 26], ["עדות", 22], ["ממרים", 7], ["אבל", 14], ["מלכים ומלחמות", 12]] },
];

export const SPLIT = 10;
export const STORAGE_KEY = "rambamYadLearned";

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
  book.topics.forEach(([, count], topicIdx) => {
    for (let i = 1; i <= count; i++) keys.push(chapterKey(bookIdx, topicIdx, i));
  });
  return keys;
}

export function bookChapterCount(book: Book): number {
  return book.topics.reduce((sum, [, count]) => sum + count, 0);
}

export function totalChapterCount(): number {
  return ALL_BOOKS.reduce((sum, book) => sum + bookChapterCount(book), 0);
}

export function loadLearned(): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(arr) ? arr : []);
  } catch {
    return new Set();
  }
}

export function persistLearned(learned: Set<string>): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...learned]));
}
