import type { Metadata } from "next";
import { Frank_Ruhl_Libre } from "next/font/google";
import "./globals.css";
import "./tracker.css";

const frankRuhl = Frank_Ruhl_Libre({
  subsets: ["hebrew", "latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: 'לוח מעקב לימוד הרמב"ם',
  description: "מעקב לימוד משנה תורה (היד החזקה) — סימון פרקים, שמירה והדפסה",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl">
      <body className={frankRuhl.className}>{children}</body>
    </html>
  );
}
