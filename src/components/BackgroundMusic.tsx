import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2 } from "lucide-react";
import { invite } from "@/config";

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  unMute: () => void;
  setVolume: (vol: number) => void;
  getPlayerState: () => number;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    el: HTMLElement | string,
    opts: {
      videoId: string;
      width?: number;
      height?: number;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (e: { target: YTPlayer }) => void;
        onStateChange?: (e: { data: number; target: YTPlayer }) => void;
        onError?: () => void;
      };
    }
  ) => YTPlayer;
  PlayerState?: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

/**
 * Plays the wedding soundtrack from YouTube (full track) in the background,
 * with automatic fallback to the local MP3 preview if YouTube is blocked/offline.
 */
export default function BackgroundMusic() {
  const ytContainerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const ytReadyRef = useRef(false);
  const modeRef = useRef<"youtube" | "audio">("youtube");
  const userPausedRef = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    let destroyed = false;

    const cleanupListeners = () => {
      window.removeEventListener("click", onFirstInteraction);
      window.removeEventListener("touchend", onFirstInteraction);
      window.removeEventListener("pointerdown", onFirstInteraction);
      window.removeEventListener("keydown", onFirstInteraction);
    };

    const playFallbackAudio = () => {
      modeRef.current = "audio";
      const audio = audioRef.current;
      if (!audio || userPausedRef.current) return;
      audio.volume = 0.7;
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

    const startPlayback = () => {
      if (userPausedRef.current) return;
      if (modeRef.current === "youtube" && playerRef.current && ytReadyRef.current) {
        try {
          playerRef.current.unMute();
          playerRef.current.setVolume(75);
          playerRef.current.playVideo();
        } catch {
          playFallbackAudio();
        }
      } else if (modeRef.current === "audio") {
        playFallbackAudio();
      }
    };

    const onFirstInteraction = () => {
      startPlayback();
    };

    window.addEventListener("click", onFirstInteraction, { passive: true });
    window.addEventListener("touchend", onFirstInteraction, { passive: true });
    window.addEventListener("pointerdown", onFirstInteraction, { passive: true });
    window.addEventListener("keydown", onFirstInteraction);

    const initYouTubePlayer = () => {
      if (destroyed || !ytContainerRef.current || !window.YT?.Player) return;

      const playerVars: Record<string, string | number> = {
        autoplay: 1,
        controls: 0,
        disablekb: 1,
        fs: 0,
        loop: 1,
        modestbranding: 1,
        playsinline: 1,
        playlist: invite.youtubeVideoId,
        rel: 0,
      };
      if (window.location.protocol.startsWith("http")) {
        playerVars.origin = window.location.origin;
      }

      playerRef.current = new window.YT.Player(ytContainerRef.current, {
        width: 200,
        height: 200,
        videoId: invite.youtubeVideoId,
        playerVars,
        events: {
          onReady: (e) => {
            if (destroyed) return;
            ytReadyRef.current = true;
            e.target.setVolume(75);
            if (!userPausedRef.current) {
              e.target.playVideo();
            }
          },
          onStateChange: (e) => {
            if (destroyed) return;
            const playingState = window.YT?.PlayerState?.PLAYING ?? 1;
            const pausedState = window.YT?.PlayerState?.PAUSED ?? 2;
            const endedState = window.YT?.PlayerState?.ENDED ?? 0;

            if (e.data === playingState) {
              setPlaying(true);
              cleanupListeners();
            } else if (e.data === pausedState) {
              setPlaying(false);
            } else if (e.data === endedState && !userPausedRef.current) {
              e.target.playVideo();
            }
          },
          onError: () => {
            if (destroyed) return;
            playFallbackAudio();
          },
        },
      });
    };

    if (window.YT?.Player) {
      initYouTubePlayer();
    } else {
      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevReady?.();
        initYouTubePlayer();
      };

      const existingScript = document.querySelector<HTMLScriptElement>(
        'script[src="https://www.youtube.com/iframe_api"]'
      );
      if (!existingScript) {
        const tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        tag.async = true;
        tag.onerror = () => {
          if (!destroyed) playFallbackAudio();
        };
        document.head.appendChild(tag);
      }
    }

    return () => {
      destroyed = true;
      cleanupListeners();
      try {
        playerRef.current?.destroy();
      } catch {
        // ignore cleanup errors
      }
    };
  }, []);

  const togglePlay = () => {
    if (modeRef.current === "youtube" && playerRef.current && ytReadyRef.current) {
      const playingState = window.YT?.PlayerState?.PLAYING ?? 1;
      const isCurrentlyPlaying = playerRef.current.getPlayerState() === playingState;
      if (isCurrentlyPlaying) {
        userPausedRef.current = true;
        playerRef.current.pauseVideo();
        setPlaying(false);
      } else {
        userPausedRef.current = false;
        playerRef.current.unMute();
        playerRef.current.setVolume(75);
        playerRef.current.playVideo();
        setPlaying(true);
      }
      return;
    }

    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      userPausedRef.current = true;
      audio.pause();
      setPlaying(false);
    } else {
      userPausedRef.current = false;
      audio.volume = 0.7;
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    }
  };

  return (
    <>
      {/* Hidden YouTube player (kept >=200x200 offscreen per YouTube API rules) */}
      <div
        aria-hidden
        className="pointer-events-none fixed -left-[9999px] -top-[9999px] h-[200px] w-[200px] opacity-0"
      >
        <div ref={ytContainerRef} />
      </div>

      {/* Local audio fallback */}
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
