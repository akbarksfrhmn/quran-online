"use client";

import { useState, useRef, useEffect } from "react";
import styles from "./page.module.css";

export default function AudioPlayer({ audioUrl, ayahNumber }: { audioUrl: string; ayahNumber: number }) {
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        const handleAudioPlay = (e: any) => {
            if (e.detail.id !== ayahNumber && isPlaying) {
                setIsPlaying(false);
                if (audioRef.current) {
                    audioRef.current.pause();
                }
            }
        };

        window.addEventListener('audio-play', handleAudioPlay);
        return () => window.removeEventListener('audio-play', handleAudioPlay);
    }, [ayahNumber, isPlaying]);

    const togglePlay = async () => {
        if (!audioRef.current) return;

        if (isPlaying) {
            audioRef.current.pause();
            setIsPlaying(false);
        } else {
            // Pause all other audios before playing this one
            const allAudios = document.querySelectorAll("audio");
            allAudios.forEach((audio) => {
                if (audio !== audioRef.current && !audio.paused) {
                    audio.pause();
                }
            });
            // Also dispatch a custom event to notify other instances to update their state
            window.dispatchEvent(new CustomEvent('audio-play', { detail: { id: ayahNumber } }));

            try {
                await audioRef.current.play();
                setIsPlaying(true);
            } catch (err) {
                console.error("Audio playback failed:", err);
                setIsPlaying(false);
            }
        }
    };

    return (
        <>
            <audio
                ref={audioRef}
                src={audioUrl}
                onEnded={() => setIsPlaying(false)}
                onPause={() => setIsPlaying(false)}
                onPlay={() => setIsPlaying(true)}
            />
            <button
                className={`${styles.playBtn} ${isPlaying ? styles.playing : ''}`}
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause audio" : "Play audio"}
            >
                {isPlaying ? (
                    // Pause Icon
                    <svg viewBox="0 0 24 24">
                        <rect x="6" y="4" width="4" height="16" rx="1" />
                        <rect x="14" y="4" width="4" height="16" rx="1" />
                    </svg>
                ) : (
                    // Play Icon
                    <svg viewBox="0 0 24 24" style={{ marginLeft: "2px" }}>
                        <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                )}
            </button>
        </>
    );
}
