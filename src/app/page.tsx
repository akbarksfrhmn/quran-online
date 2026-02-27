import Link from "next/link";
import styles from "./page.module.css";

// TypeScript interface based on equran.id API v2
interface Surah {
  nomor: number;
  nama: string;
  namaLatin: string;
  jumlahAyat: number;
  tempatTurun: string;
  arti: string;
}

async function getSurahs(): Promise<Surah[]> {
  const res = await fetch("https://equran.id/api/v2/surat", {
    // Next.js will cache this request by default, which is good for static data like Surah list
    next: { revalidate: 86400 } // Revalidate every day just in case
  });

  if (!res.ok) {
    throw new Error("Failed to fetch surahs");
  }

  const data = await res.json();
  return data.data;
}

export default async function Home() {
  const surahs = await getSurahs();

  return (
    <div className={`container ${styles.main}`}>
      <section className={styles.hero}>
        <h1 className={styles.heroTitle}>Bismillah.</h1>
        <p className={styles.heroDesc}>
          Membaca, mendengarkan, dan memahami Al-Qur'an secara digital dengan antarmuka yang nyaman dan elegan.
        </p>
      </section>

      <section className={styles.grid}>
        {surahs.map((surah) => (
          <Link href={`/surah/${surah.nomor}`} key={surah.nomor}>
            <div className={`glass-panel ${styles.surahCard}`}>
              <div className={styles.surahInfo}>
                <div className={styles.surahNumber}>{surah.nomor}</div>
                <div className={styles.surahDetails}>
                  <h2>{surah.namaLatin}</h2>
                  <div className={styles.surahMeta}>
                    {surah.tempatTurun} • {surah.jumlahAyat} Ayat
                  </div>
                </div>
              </div>
              <div className={`arabic-text ${styles.surahArabic}`}>
                {surah.nama}
              </div>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}
