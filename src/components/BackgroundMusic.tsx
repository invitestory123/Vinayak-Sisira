import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2 } from "lucide-react";
import { invite } from "@/config";

/**
 * Plays the wedding soundtrack directly on the page.
 * Attempts autoplay on mount and unlocks on the visitor's first tap/click
 * (including `click` and `touchend` required by mobile browsers).
 */
export default function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const userPausedRef = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.7;

    const cleanupListeners = () => {
      window.removeEventListener("click", onFirstInteraction);
      window.removeEventListener("touchend", onFirstInteraction);
      window.removeEventListener("pointerdown", onFirstInteraction);
      window.removeEventListener("keydown", onFirstInteraction);
    };

    const tryPlay = () => {
      if (userPausedRef.current) return;
      audio
        .play()
        .then(() => {
          setPlaying(true);
          cleanupListeners();
        })
        .catch(() => {
          setPlaying(false);
        });
    };

    const onFirstInteraction = () => {
      tryPlay();
    };

    tryPlay();

    window.addEventListener("click", onFirstInteraction, { passive: true });
    window.addEventListener("touchend", onFirstInteraction, { passive: true });
    window.addEventListener("pointerdown", onFirstInteraction, { passive: true });
    window.addEventListener("keydown", onFirstInteraction);

    return () => {
      cleanupListeners();
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      userPausedRef.current = true;
      audio.pause();
      setPlaying(false);
    } else {
      userPausedRef.current = false;
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    }
  };

  return (
    <>
      <audio ref={audioRef} src={invite.songUrl} loop preload="auto" playsInline />
      <button
        type="button"
        onClick={togglePlay}
        onPointerDown={(e) => e.stopPropagation()}
        onTouchEnd={(e) => e.stopPropagation()}
        aria-label={playing ? `Pause ${invite.songTitle}` : `Play ${invite.songTitle}`}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8f1d3a] to-[#c62b4f] px-4 py-2.5 font-caps text-[10px] text-white shadow-[0_10px_25px_-5px_rgba(143,29,58,0.55)] ring-1 ring-[#e8a93c]/60 transition-transform hover:scale-105 active:scale-95"
      >
        {playing ? (
          <>
            <Volume2 size={14} className="text-[#f7d784] animate-pulse" />
            <span>{invite.songTitle}</span>
            <Pause size={12} className="text-white/90" />
          </>
        ) : (
          <>
            <Play size={13} className="text-[#f7d784]" fill="currentColor" />
            <span>{invite.songTitle}</span>
          </>
        )}
      </button>
    </>
  );
}
