import Link from "next/link";
import AudioPlayer from "./AudioPlayer";
import styles from "./page.module.css";

// Interface definitions from API v2
interface Ayat {
    nomorAyat: number;
    teksArab: string;
    teksLatin: string;
    teksIndonesia: string;
    audio: {
        "01": string;
        "02": string;
        "03": string;
        "04": string;
        "05": string;
    };
}

interface SurahDetail {
    nomor: number;
    nama: string;
    namaLatin: string;
    jumlahAyat: number;
    tempatTurun: string;
    arti: string;
    deskripsi: string;
    audioFull: {
        "01": string;
        "02": string;
        "03": string;
        "04": string;
        "05": string;
    };
    ayat: Ayat[];
}

export async function generateStaticParams() {
    // We can pre-render some of the popular surahs or just let them render on demand
    // Fetching all 114 might take a bit during build, but returning [] lets Next build them at runtime.
    return [];
}

async function getSurahDetail(id: string): Promise<SurahDetail> {
    const res = await fetch(`https://equran.id/api/v2/surat/${id}`, {
        next: { revalidate: 86400 } // Cache for a day
    });

    if (!res.ok) {
        throw new Error(`Failed to fetch surah ${id}`);
    }

    const data = await res.json();
    return data.data;
}

export default async function SurahPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const surah = await getSurahDetail(id);

    // We'll use Mishary Rashid Alafasy (05) as the default high quality audio
    const AUDIO_KEY = "05";

    return (
        <div className="container" style={{ padding: "2rem 1.5rem" }}>
            <Link href="/" className={styles.backButton}>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
                Kembali
            </Link>

            <div className={styles.header}>
                <h1 className={styles.title}>{surah.namaLatin}</h1>
                <div className={styles.subtitle}>
                    {surah.arti} • {surah.jumlahAyat} Ayat • {surah.tempatTurun}
                </div>

                {/* Do not show bismillah for Surah At-Tawbah (9) */}
                {surah.nomor !== 9 && (
                    <div className={styles.bismillah}>
                        بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                    </div>
                )}
            </div>

            <div className={styles.ayahList}>
                {surah.ayat.map((ayah) => (
                    <div key={ayah.nomorAyat} id={`ayah-${ayah.nomorAyat}`} className={`glass-panel ${styles.ayahCard}`}>
                        <div className={styles.ayahHeader}>
                            <div className={styles.ayahNumber}>{ayah.nomorAyat}</div>
                            <div className={styles.ayahActions}>
                                <AudioPlayer audioUrl={ayah.audio[AUDIO_KEY]} ayahNumber={ayah.nomorAyat} />
                            </div>
                        </div>

                        <div className={`arabic-text ${styles.ayahText}`}>
                            {ayah.teksArab}
                        </div>

                        <div className={styles.ayahLatin}>
                            {ayah.teksLatin}
                        </div>

                        <div className={styles.ayahTranslation}>
                            {ayah.teksIndonesia}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
