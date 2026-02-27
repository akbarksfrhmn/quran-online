import type { Metadata } from "next";
import { Inter, Amiri } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const amiri = Amiri({
  weight: ["400", "700"],
  variable: "--font-amiri",
  subsets: ["arabic"],
});

export const metadata: Metadata = {
  title: "Al-Qur'an Digital",
  description: "Terjemahan dan Audio Al-Qur'an 30 Juz",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${inter.variable} ${amiri.variable}`}>
        <header className="glass-header">
          <div className="container" style={{ padding: "1.25rem 1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h1 style={{ fontSize: "1.5rem", fontWeight: 700 }}>
              <span className="gradient-text">Al-Qur'an</span> Digital
            </h1>
          </div>
        </header>
        <main>
          {children}
        </main>
      </body>
    </html>
  );
}
